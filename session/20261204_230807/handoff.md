# Handoff

## Next Actions
- 미정 질문(한 번에 하나): Work 세션을 분기하면 분기 세션 소속(단독 / 같은 Work), 데이터 모델에 질문·답변 테이블 추가 여부, 턴 정의(입력 1건 → result 1개, 현재 이 정의로 반영) 확인.
- 확정 구조: Workflow(서로 독립) → Work(순서, Agent 프로필 1, 세션 1) → Task(Agent가 분해) → 서브에이전트. Work 완료 = Task 전부 완료 + 산출물(+게이트 승인). 다음 Work는 새 세션 + 산출물 주입. 실패·반려는 같은 세션 재개, 삭제된 세션이면 새 세션. 단독 세션 허용. session.work_state_id FK cascade.
- 미확인: Task·산출물 수집 방법, --resume 후 total_cost_usd 누적 범위, claude -p에서 에이전트 질문에 답하는 방법.
- 문서 3개(데이터 모델·도메인 그래프·캔버스 목업)는 커밋·푸시 완료(c4a0d50).

## Resume From Here
브랜치 `redesign/from-scratch`(전면 재개발, pnpm 모노레포 골격 `0c989a5`). 설계 문서 `docs/session-data-model.html`, `docs/domain-crud-graph.html`, 관제 UI 목업 `docs/control-canvas-mockup.html`. 목업은 세션 카드에서 에이전트 질문에 클릭으로 답한다.

## Watch Outs
- 응답은 한국어, 전보체, 10줄 이내. 질문은 한 번에 하나, 설계·범위 결정은 사용자 몫.
- `git clean`은 대상 목록 확인 후에만. 이전에 worktree의 `.claude/`를 지워 복구 불가였다.
- `better-sqlite3`는 Node 26에서 네이티브 빌드 실패 → `node:sqlite` 사용 중. Drizzle/Kysely는 미도입.
- `rollup`은 4.69.3으로 고정(4.70.0 tarball 404). 풀기 전 레지스트리 확인.
- 목업 시나리오 값(v0.4.0, Migration 2, docker, playwright 등)은 가상의 예시다. 실제 프로젝트 사실로 쓰지 말 것.
- 커밋·푸시는 사용자 요청 시에만(`session/` 체크포인트 제외).
