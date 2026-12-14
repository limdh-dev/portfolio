# Portfolio

임도현의 개발자 포트폴리오입니다. Next.js(App Router) + TypeScript + Tailwind CSS로 만들었고, 정적 사이트로 내보내 GitHub Pages에 배포합니다.

## 시작하기

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 내용 수정

`src/data/projects.ts`에서 프로필, 기술 스택, 경력, 프로젝트 목록을 수정하세요.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions(`Deploy to GitHub Pages`)가 빌드해 배포합니다.
저장소 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.
