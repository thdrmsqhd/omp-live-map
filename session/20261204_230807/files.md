# Files

## Changed (커밋됨)
- `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `.gitignore`, `.nvmrc` - 모노레포 설정, `rollup` 고정
- `apps/api/` - NestJS, `src/database/`(연결·마이그레이션·쓰기 큐), `src/health/`, `test/`
- `apps/web/` - React + Vite + TanStack Query, `/api` 프록시
- `packages/shared/src/index.ts` - API 타입
- `README.md`, `.env.example`

## Generated (미커밋)
- `docs/control-canvas-mockup.html` - 최신 관제 캔버스 목업(단일 파일, 외부 의존 없음)
- `docs/workflow-ui-mockup.html` - 이전 목업 v3(탭 전환형, 비교용으로 보존)
- `docs/architecture-graph.html` - 구조·부트스트랩·콜 그래프
- `session/20261204_230807/` - 이 체크포인트
