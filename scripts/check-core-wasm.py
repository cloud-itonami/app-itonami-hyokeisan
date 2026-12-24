#!/usr/bin/env python3
"""Run the judgment core tests and the parity fixture in selfhost Wasm, including a mutant.

Usage: python3 scripts/check-core-wasm.py AMU_DIR OUTPUT_DIR CHROME
The output directory must not already exist. macOS ARM64 full-root only.
The application source is never edited; the compiler and browser do the work.
"""
import hashlib
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

if len(sys.argv) != 4:
    raise SystemExit(__doc__)
amu, out, chrome = map(Path, sys.argv[1:])
amu, out, chrome = amu.resolve(), out.resolve(), chrome.resolve()
out.mkdir(parents=True, exist_ok=False)
compiler = amu / 'seed/bootstrap/aarch64-macos/amu-full-root.macho'
native = amu / 'scripts/seed/check-aiueos-user-macos-native.py'
browser = amu / 'scripts/seed/check-wasm32-browser.py'
source = Path(__file__).resolve().parents[1] / 'aiueos/sheets_a1.kotoba'
s = source.read_text(encoding='utf-8')
s, n = re.subn(r'\A\(ns\s+sheets\.a1\-judgment[\s\S]*?\(:export \[[^\]]*\]\)\)',
               '(ns sheets.a1-judgment (:export [main]))', s, count=1)
if n != 1:
    raise SystemExit('unexpected source namespace')
# Values of lg/src/sheets/a1.cljk pinned by lg/test/sheets/a1_parity_test.cljk:
# (packed column, 0-based index), then (blank, start-is-cell, parts, end-is-cell, class).
COLUMNS = [(1, 0), (26, 25), (101, 26), (102, 27), (10101, 702)]
RANGES = [(0, 1, 1, 0, 0), (0, 1, 2, 1, 1), (0, 1, 2, 0, 2), (0, 0, 1, 0, 3), (1, 0, 0, 0, 4)]
checks = [f'(= (col->idx {p}) {i})' for p, i in COLUMNS] + [f'(= (idx->col {i}) {p})' for p, i in COLUMNS]
checks += [f'(= (range-class {b} {s0} {p} {e}) {r})' for b, s0, p, e, r in RANGES]
checks += [f'(= {t} 1)' for t in ['(test-col)', '(test-col-2)', '(test-col-3)', '(test-idx)', '(test-range-class)', '(test-fail-closed)']]
total = ' '.join(f'(if {x} 1 0)' for x in checks)
s, n = re.subn(r'\(defn main \[\] :i64\s+0\)',
               lambda _: f'(defn main [] :i64 (if (= (+ {total}) {len(checks)}) 0 1))', s, count=1)
if n != 1:
    raise SystemExit('unexpected source entry')
old, new = '(- (+ (* 26 b) c) 1)', '(- (+ (* 25 b) c) 1)'
if s.count(old) != 1:
    raise SystemExit('negative control does not match source')
spec = importlib.util.spec_from_file_location('amu_mac_native', native)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
for name, text, expected in [('core', s, 0), ('mutant', s.replace(old, new), 1)]:
    (out / f'{name}.kotoba').write_text(text, encoding='utf-8')
    mod.native_run(compiler, out, 'compile', f'{name}.kotoba', '--target', 'wasm32-browser', '--output', f'{name}.wasm')
    run = out / f'{name}-browser'
    subprocess.run([sys.executable, str(browser), '--browser', str(chrome), '--app', str(out / f'{name}.wasm'), '--output', str(run)], check=True)
    result = json.loads((run / 'app.json').read_text(encoding='utf-8'))
    if not re.search(rf'\{{:status :ok :result {expected}(?:\s|\}})', result.get('report', '')):
        raise SystemExit(f'{name}: unexpected guest result: {result.get("report")}')
    print(f'{name}: expected result {expected}; wasm sha256 {hashlib.sha256((out / f"{name}.wasm").read_bytes()).hexdigest()}')
