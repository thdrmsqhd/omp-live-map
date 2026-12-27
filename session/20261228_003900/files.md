# Files

- `apps/web/src/App.tsx`, `state.ts`, `Side.tsx`, `styles.css` — 실행 집계 및 첫 화면 점검

- `apps/api/src/claude/` — 프로세스 실행, 이벤트 해석, 세션·턴 저장
- `apps/api/src/workflow/orchestrator.ts` — Work 상태 전이의 유일한 자리
- `apps/api/src/canvas/` — 레인 조회, REST·SSE, 에이전트용 MCP, 로컬 요청 검사
- `apps/api/test/orchestrator.spec.ts` — 가짜 claude로 흐름 전체를 시험
- `apps/web/src/` — `Canvas.tsx` 카메라, `layout.ts` 배치, `cards.tsx` 카드, `Side.tsx` 패널, `markdown.ts`(main에서 옮김)
- `scripts/canvas.mjs` — 창 없이 켜고 끄기
