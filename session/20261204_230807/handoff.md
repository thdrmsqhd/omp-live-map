# Handoff

## Next Actions
- 사용자에게 `docs/control-canvas-mockup.html` 방향 확인받기(단일 캔버스, 세션 대화 카드, 로그 위치).
- 확정되면 목업 3개 파일 커밋 여부를 사용자에게 묻기(현재 미커밋, 임의 커밋 금지).
- 다음 후보: 목업 → 실제 `apps/web` 화면으로 옮기기, 세션 데이터 모델과 API 설계. 범위는 사용자가 정함.

## Resume From Here
브랜치 `redesign/from-scratch`는 빈 orphan에서 시작한 전면 재개발 브랜치다. pnpm 모노레포 골격(`apps/api` NestJS + `node:sqlite`, `apps/web` React + Vite, `packages/shared`)은 커밋·푸시 완료(`0c989a5`). 이후 관제 UI 목업을 반복 중이며, 최신본은 ComfyUI/Figma식 단일 캔버스(`docs/control-canvas-mockup.html`)다. 브라우저에서 시나리오 전 단계(실패→재시도, 승인/거부, 추적, 드래그, 로그 고정, 배치 3종)를 확인했고 콘솔 오류는 없었다.

## Watch Outs
- 응답은 한국어, 전보체, 10줄 이내. 질문은 한 번에 하나, 설계·범위 결정은 사용자 몫.
- `git clean`은 대상 목록 확인 후에만. 이전에 worktree의 `.claude/`를 지워 복구 불가였다.
- `better-sqlite3`는 Node 26에서 네이티브 빌드 실패 → `node:sqlite` 사용 중. Drizzle/Kysely는 미도입.
- `rollup`은 4.69.3으로 고정(4.70.0 tarball 404). 풀기 전 레지스트리 확인.
- 목업 시나리오 값(v0.4.0, Migration 2, docker, playwright 등)은 가상의 예시다. 실제 프로젝트 사실로 쓰지 말 것.
- 커밋·푸시는 사용자 요청 시에만(`session/` 체크포인트 제외).
