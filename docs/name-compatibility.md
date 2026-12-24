# Hyokeisan（表計算）の名前の互換

2026-11-02 の owner 決定で `kazu` から `hyokeisan` に改名した。変えたのは repo と画面の名前だけ。
保存データと通信の識別子は、既存のデータを読めなくしないために旧名を残している。

| 対象 | いまの値 | 確認した場所 |
|---|---|---|
| repo | `app-itonami-kazu` → `app-itonami-hyokeisan` | GitHub が旧名を転送する |
| 画面の名前 | `itonami Hyokeisan` | `browser/index.html` |
| app の状態 schema | `itonami.kazu.state.v1`（旧名のまま） | `appview/sheets-mcp-component/cljs/public/client-runtime.json` |
| ブラウザ版の候補データ | `itonami.hyokeisan.candidate.hs1` | `browser/app.js` |
| XRPC と graph | `app.itonami.kazu.*`、`sheets-v1`（旧名のまま） | `lg/src/sheets/server.cljk` |
| spreadsheet の DID | `did:web:kazu.itonami.app:spreadsheet:{slug}`（旧名のまま） | `lg/src/sheets/ids.cljk` |
| appview の DID | `did:web:hyokeisan.itonami.app` | `appview/README.md` |
| protobuf の go_package | `github.com/cloud-itonami/app-itonami-kazu/gen/sheets`（旧名のまま） | `proto/v1/sheets.proto` |

- `kazu.itonami.app` と `hyokeisan.itonami.app` はどちらも配信していない（2026-12-25 に確認、HTTP 404）。
- 旧名の識別子を変えるときは、旧い key を読んで新しい key へ移す処理とテストを同じ変更に入れる。
