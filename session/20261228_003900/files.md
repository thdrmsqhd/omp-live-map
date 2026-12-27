# Files
- `apps/web/src/Monitor.tsx`, `monitor.css` — 기존 고정 크기 SVG와 텍스트 잘림 점검
- `apps/web/src/Prompt.tsx`, `AgentBoard.tsx`, `status.ts` — 대상 선택, 초안, 현재 단계 재확인
- `apps/web/test/monitor.test.js`, `apps/api/test/orchestrator.spec.ts` — 대상 분리와 단계 전환 검사
- `apps/api/src/canvas/canvas.controller.ts`, `apps/api/src/workflow/orchestrator.ts` — 실행 중 지시의 상태 분기 점검
- `apps/web/src/AgentBoard.tsx`, `Monitor.tsx`, `monitor.css` — 동시 실행 관제, SVG 노드와 상태에 따른 움직임
- `apps/web/src/demo.ts`, `apps/web/test/monitor.test.js` — 실제 작업과 분리한 시연과 상태 검사
- `apps/api/src/claude/session-projector.ts` — 메인 대화와 하위 작업 활동의 출처 확인

- `apps/web/src/Overview.tsx`, `App.tsx`, `Side.tsx`, `styles.css` — 현황 목록, 첫 화면과 템플릿 연동
- `apps/web/src/status.ts`, `state.ts`, `apps/web/test/status.test.js` — 상태 판정을 데이터 수신부에서 분리하고 집계와 요약을 검사
- `README.md` — 현황 목록과 캔버스 조작 안내

- `apps/api/src/claude/` — 프로세스 실행, 이벤트 해석, 세션·턴 저장
- `apps/api/src/workflow/orchestrator.ts` — Work 상태 전이의 유일한 자리
- `apps/api/src/canvas/` — 레인 조회, REST·SSE, 에이전트용 MCP, 로컬 요청 검사
- `apps/api/test/orchestrator.spec.ts` — 가짜 claude로 흐름 전체를 시험
- `apps/web/src/` — `Canvas.tsx` 카메라, `layout.ts` 배치, `cards.tsx` 카드, `Side.tsx` 패널, `markdown.ts`(main에서 옮김)
- `scripts/canvas.mjs` — 창 없이 켜고 끄기
