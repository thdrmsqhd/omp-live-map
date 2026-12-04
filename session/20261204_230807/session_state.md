# Session State

- Session: 20261204_230807
- Repo: 저장소 루트 (worktree, 경로는 상대경로만 기록)
- Branch: redesign/from-scratch
- Started: 2026-12-04
- Updated: 2026-12-04 23:37

## Goal
전면 재개발로 개발 제어권 확보. 스택: TypeScript, NestJS, SQLite(경량, WAL), React. 관제 화면은 ComfyUI/Figma식 노드 그래프.

## Current Subtask
관제 UI 목업 반복. 최신 요구: 워크플로 현재 단계에 세션이 걸리고, 세션 아래 서브에이전트와 백그라운드 잡이 병렬로 걸린 모습(단일 캔버스, 대화도 맵 위).

## Loaded Skills
- `nemo-rl-session-memory` - 체크포인트 형식. 경로는 상대경로만, 비밀값·로그 금지.

## Current Status
- 골격 5커밋 + 빈 시작 커밋 푸시 완료(`0c989a5`). typecheck/build/jest 4건 통과, `/health` 응답 확인.
- 목업 3개 미커밋: `docs/architecture-graph.html`, `docs/workflow-ui-mockup.html`(이전 v3), `docs/control-canvas-mockup.html`(최신).
- 최신 목업은 브라우저에서 검증 완료(콘솔 오류 없음).

## Plan
- [ ] 사용자 피드백 반영(목업 방향 확정)
- [ ] 목업 커밋 여부 확인
- [ ] 실제 구현 범위는 사용자 결정 대기

## Assumptions
- 단일 서버·단일 프로세스 전제(사용자 명시 확인은 없음, 경량 DB 요구만 확인).
- 이벤트 로그는 캔버스 위 객체가 기본, "로그 고정"으로 화면 고정 가능하게 둠(사용자 확인 필요).
- 워크플로우당 세션 1개, 병렬 작업은 서브에이전트라는 해석(사용자 확인 필요). 한 워크플로우에 세션 여러 개가 걸리는 경우는 미구현.

## Blockers
- None known.
