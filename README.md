# 텍스트 블러 제너레이터

빌드 과정이 없는 정적 사이트입니다. 폴더를 그대로 배포하면 됩니다.

## Vercel에 올리기

### 방법 1. 터미널
Node.js가 설치되어 있어야 합니다.

```
cd text-blur-generator
npx vercel          # 처음 한 번: 로그인하고 질문에는 Enter. 미리보기 주소가 나옵니다
npx vercel --prod   # 정식 주소로 배포
```

### 방법 2. GitHub 연결
1. 이 폴더의 파일을 GitHub 저장소 맨 위에 올립니다.
2. vercel.com에서 Add New > Project를 누르고 저장소를 선택합니다.
3. 설정은 바꾸지 않고 Deploy를 누릅니다. 이후에는 저장소를 고칠 때마다 자동으로 다시 배포됩니다.

## 내 컴퓨터에서 보기

`index.html`을 더블클릭하면 영상과 HTML 내보내기가 작동하지 않습니다. 아래처럼 서버로 열어 주세요.

```
npx serve .
```

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 화면 구조와 스타일 |
| `engine.js` | 글자와 블러를 그리는 모션 엔진 (`BlurText`) |
| `app.js` | 컨트롤 패널, 재생, 내보내기 |
| `vendor/` | 영상 만들기 라이브러리 Mediabunny 1.25.0 (MPL-2.0) |
| `vercel.json` | 배포 설정 |

처음 화면의 기본값은 `engine.js`의 `DEFAULTS`에서 바꿉니다.

## 참고

- `vercel.json`의 `X-Robots-Tag: noindex`는 검색 결과에 나오지 않게 합니다. 검색에 노출하려면 그 줄을 지우세요. 주소를 아는 사람은 누구나 열 수 있습니다.
- 화면 글꼴은 Google Fonts와 jsDelivr에서 불러옵니다.
- 영상 내보내기는 최신 Chrome이나 Edge를 권장합니다.
- 바꾼 설정은 각자의 브라우저에만 저장됩니다. 사람끼리 공유하려면 설정 파일을 저장해 주고받으세요.
- 기본 문구의 레터링은 Acumin 자형입니다. 공개하기 전에 글꼴 라이선스를 확인하세요.
