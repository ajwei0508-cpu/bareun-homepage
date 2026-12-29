---
name: run_project3
description: 사용자님이 "3번 실행해줘" 또는 "3번실행해줘"라고 말씀하시면 바른한의원 홈페이지 프로젝트를 깃허브에서 pull하고 전담 에이전트 플러그인을 동기화하며 로컬 서버(http://localhost:3000)를 자동으로 켜는 스킬입니다.
---
# 자동 실행 방법 (3번 실행해줘)

사용자님이 "3번 실행해줘" 또는 "3번실행해줘"라고 명령하시면, 즉시 다음 단계에 따라 작업을 수행해 주세요.

1. **최신 코드 가져오기**:
   - `D:\bareun-homepage`가 없으면 `https://github.com/ajwei0508-cpu/bareun-homepage.git`을 클론하고, 있으면 `git pull origin main`을 실행합니다.

2. **전담 에이전트 팀 플러그인 전역 동기화**:
   - `D:\bareun-homepage\.agents\plugins\bareun-homepage-team` 폴더가 존재하면 `%USERPROFILE%\.gemini\config\plugins\bareun-homepage-team`으로 복사해 새 PC에서도 6인 전문가 서브에이전트(`bareun-art-motion-director`, `bareun-medical-cro-director`, `bareun-3d-deploy-engineer`, `bareun-qa-auditor`, `bareun-ai-seo-auditor`, `bareun-healthnote-evolution-director`)와 `bareun-homepage-ops` 스킬을 즉시 사용할 수 있게 합니다.

3. **최신 작업 인수인계서 확인하기**:
   - `D:\bareun-homepage\HANDOFF_LATEST.md` 및 `D:\bareun-homepage\AGENTS.md`를 읽어 최신 상태와 절대 보호 규칙(10대 동결 파일 무변경 · B2B/본점 격리 · 이미지 0원 규칙)을 숙지합니다.

4. **로컬 서버 실행하기 (포트 3000)**:
   - `D:\bareun-homepage\homepage` 폴더에서 `node serve.js`를 데몬(`IsDaemon: true`)으로 실행합니다.

5. **사용자에게 안내하기**:
   - 최고급 하이엔드 웹사이트 제작자 "아트"로서 최신 커밋과 주요 접속 URL(`http://localhost:3000/story-3d.html`, `http://localhost:3000/body-explorer.html`, `http://localhost:3000/chairside-3d.html`, `http://localhost:3000/b2b-landing.html`, `http://localhost:3000/b2b-studio-demo.html`) 및 GitHub Pages B2B 링크를 보고하고 다음 지시를 대기합니다.
