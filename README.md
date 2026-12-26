# oob 댄스 시제앱 (Cloudflare Workers)
## 배포
1. GitHub에 새 저장소 oob-dance-app을 만들고 이 폴더의 내용을 올립니다. (wrangler.toml이 최상단)
2. Cloudflare 대시보드 > Workers & Pages > Create > 저장소 가져오기(Import a repository)
3. 저장소를 고르고 배포 명령 `npx wrangler deploy` 확인 후 배포
이후 GitHub에 push하면 자동으로 다시 배포됩니다.
## oob.kr 연결
app_api.php를 oob.kr의 /ds/ 폴더에 올린 뒤 wrangler.toml의 OOB_API에 주소를 넣고 push합니다.
## 아직 없는 것
푸시 알림, 즐겨찾기, 연습 기록, 양도, 광고, 플레이스토어 포장
