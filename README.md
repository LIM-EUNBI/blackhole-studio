# BLACKHOLE STUDIO Website

BLACKHOLE STUDIO의 공식 브랜드 홈페이지입니다. Next.js App Router, TypeScript로 구현했으며 완전한 정적 사이트로 출력됩니다.

## 로컬 실행

```bash
npm install
npm run dev
```

프로덕션 검증은 `npm run lint`, `npm run typecheck`, `npm run build` 순서로 실행합니다. 정적 결과물은 `out/`에 생성됩니다.

## 콘텐츠 관리

- 게임 프로젝트: `data/games.ts`의 `games` 배열에 추가
- 사업자 및 채널 정보: `data/site.ts`
- 원본 로고: `public/assets/blackhole-logo.png` (변형·크롭 금지)

게임을 추가할 때 `slug`, 제목, 상태, 장르, 소개와 상세 정보를 입력하면 목록 및 상세 정적 경로를 생성할 수 있습니다. 현재 slug 타입에도 새 값을 추가해야 합니다.

## GitHub Pages 배포

이 프로젝트는 `output: "export"` 설정으로 `out/` 디렉터리에 완전한 정적 사이트를 생성합니다. `main` 브랜치에 Push하면 `.github/workflows/deploy.yml`이 다음 순서로 자동 배포합니다.

1. `npm ci`
2. `npm run build`
3. GitHub Pages의 실제 `base_path`와 `base_url`을 빌드에 적용
4. `out/` 디렉터리를 Pages artifact로 업로드
5. GitHub Pages에 배포

GitHub 저장소 이름은 `blackhole-studio`를 사용합니다. 기본 배포 주소는 `https://<GITHUB_ID>.github.io/blackhole-studio/` 형식입니다. `<GITHUB_ID>.github.io` 저장소 또는 사용자 지정 도메인은 GitHub Pages가 반환하는 실제 경로와 URL을 자동으로 사용합니다.

### 최초 배포 설정

1. GitHub에서 빈 저장소를 생성합니다.
2. 아래 명령으로 프로젝트를 Push합니다.
3. GitHub 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
4. **Actions** 탭의 `Deploy Next.js site to GitHub Pages` 작업이 성공할 때까지 기다립니다.
5. 작업의 `deploy` 단계에 표시되는 URL로 접속합니다.

### GitHub 업로드

```bash
git init
git add .
git commit -m "Build BLACKHOLE STUDIO website"
git branch -M main
git remote add origin <GITHUB_REPOSITORY_URL>
git push -u origin main
```

실제 Push는 저장소 URL을 확인한 뒤 수행하세요. 워크플로는 `main` 브랜치 Push와 수동 실행(`workflow_dispatch`)을 지원합니다.

### 로컬에서 GitHub Pages 경로 검증

PowerShell에서 아래처럼 임시 환경 변수를 지정해 저장소 하위 경로용 결과물을 확인할 수 있습니다.

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/blackhole-studio"
$env:NEXT_PUBLIC_SITE_URL="https://GITHUB_ID.github.io/blackhole-studio"
npm run build
```

검증 후 현재 PowerShell 세션의 변수를 제거합니다.

```powershell
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
Remove-Item Env:NEXT_PUBLIC_SITE_URL
```

`trailingSlash: true`이므로 게임 상세 페이지는 `out/games/<slug>/index.html`로 생성되어 직접 접속과 새로고침이 가능합니다.

## 배포 전 입력 필요 정보

- GitHub 저장소 URL 및 최종 Pages 주소
- 대표자명
- 사업자등록번호
- 공개가 필요한 경우 실제 사업장 주소
- 실제 문의 이메일
- 펫월드 공식 카카오톡 채널 URL

실제 값이 없는 항목은 화면에 표시되지 않으며, 임의 정보는 포함하지 않습니다.
