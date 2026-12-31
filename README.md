# Parametric Graphic Generator — Vercel 배포 패키지 (v0.7.1)

이 폴더를 그대로 Vercel에 올리면 누구나 브라우저에서 쓸 수 있는 공개 주소가 생깁니다.
빌드 과정은 없습니다. `index.html` 한 파일에 제너레이터 전체가 들어 있습니다.

| 파일 | 역할 |
|---|---|
| `index.html` | 제너레이터 본체 (약 1.3 MB, 외부 의존은 Pretendard 폰트 CDN 하나) |
| `vercel.json` | Vercel 설정 — 업데이트하면 방문자가 바로 새 버전을 받도록 캐시 끔 |
| `README.md` | 이 안내서 (사이트에는 영향 없음) |

---

## 방법 A. GitHub + Vercel (추천 · 웹 브라우저만으로 가능)

### 1) GitHub에 파일 올리기
1. https://github.com 로그인 (계정이 없으면 가입)
2. 오른쪽 위 **+ → New repository**
   - Repository name: 예) `parametric-graphic-generator`
   - Public / Private 아무거나 (Private여도 Vercel 배포 가능)
   - **Create repository**
3. 빈 저장소 화면의 **uploading an existing file** 링크 클릭
4. `index.html`, `vercel.json`, `README.md` 세 파일을 끌어다 놓기 → **Commit changes**

### 2) Vercel에서 가져오기
1. https://vercel.com → **Sign Up / Log In** → **Continue with GitHub**
2. 대시보드에서 **Add New… → Project**
3. 방금 만든 저장소 옆 **Import**
   - 목록에 안 보이면 **Adjust GitHub App Permissions**에서 그 저장소 접근을 허용
4. 설정 화면
   - Framework Preset: **Other**
   - Root Directory: `./` (그대로)
   - Build Command / Output Directory: **비워 둠** (빌드 없음)
5. **Deploy** → 1분 안에 완료
6. 완료 화면의 주소(예: `parametric-graphic-generator.vercel.app`)가 공유할 링크

### 3) 업데이트할 때
1. 새 `index.html`을 받으면 GitHub 저장소 → **Add file → Upload files**
2. 같은 이름으로 끌어다 놓기(덮어쓰기) → **Commit changes**
3. Vercel이 자동으로 다시 배포 (약 1분). 주소는 그대로

---

## 방법 B. Vercel CLI (터미널 사용 시)

Node.js가 설치되어 있어야 합니다.

```bash
npm i -g vercel          # 처음 한 번
cd pgg-vercel            # 이 폴더로 이동
vercel login             # 브라우저에서 로그인 승인
vercel                   # 첫 배포 (질문은 아래처럼)
#  Set up and deploy?            → Y
#  Which scope?                  → 내 계정/팀 선택
#  Link to existing project?     → N
#  Project name?                 → parametric-graphic-generator
#  In which directory is your code located? → ./
#  Want to modify these settings? → N
vercel --prod            # 정식 주소(Production)로 배포
```

업데이트: `index.html`을 새 파일로 바꾼 뒤 `vercel --prod`.

---

## 배포 후 확인할 것

- **공유 주소**: `프로젝트이름.vercel.app` (Production 도메인)을 공유하세요.
  배포마다 생기는 긴 주소(`…-git-main-….vercel.app` 등)는 로그인 화면이 뜰 수 있습니다.
- **로그인 화면이 뜬다면**: Project → Settings → **Deployment Protection**에서 Vercel Authentication이
  Production에 걸려 있지 않은지 확인.
- **요금제**: Vercel 무료(Hobby) 플랜은 개인·비상업용으로 안내되어 있습니다. 회사 업무용이라면
  Pro 플랜이나 팀 계정이 필요할 수 있으니 Vercel 요금 정책을 확인하세요.
- **도메인 연결(선택)**: Project → Settings → **Domains**에서 회사 도메인(예: `pgg.회사도메인.com`) 추가 후
  안내되는 DNS 레코드를 등록.
- **공개 범위**: 주소를 아는 사람은 누구나 접속할 수 있습니다. 제한이 필요하면 Vercel의 비밀번호 보호(유료)나
  Private 배포를 검토하세요.

## 사용자 저장 관련

- 이미지·영상·프로젝트(.json)·프리셋(JSON)은 일반 다운로드로 저장됩니다.
- 작업 중 장면과 직접 만든 프리셋은 **각자의 브라우저**에 자동 저장됩니다(다른 기기·다른 사람과 공유 안 됨).
- Claude 링크(아티팩트)에서 만든 프리셋·작업은 Vercel 주소로 자동으로 넘어오지 않습니다.
  Claude 쪽에서 **프리셋 Export / Save Project**로 받은 뒤 Vercel 쪽에서 **Import / 파일 불러오기** 하세요.
