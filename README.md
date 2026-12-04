# omp-live-map

TypeScript 모노레포: NestJS API + React 웹 + SQLite(내장 `node:sqlite`).

## 구조

- `apps/api` — NestJS API, SQLite 연결(WAL, busy_timeout), 마이그레이션, 쓰기 큐
- `apps/web` — React + Vite + TanStack Query
- `packages/shared` — API 계약 타입 (런타임 코드 없음)

## 요구 사항

- Node.js 22.13+ (`.nvmrc` 참고)
- pnpm 9

## 실행

```powershell
pnpm install
pnpm --filter @omp/api migrate   # DB 마이그레이션 (data/app.db 생성)
pnpm dev                          # API(3000) + 웹(5173) 동시 실행
```

환경 변수는 `.env.example` 참고 (`PORT`, `DATABASE_PATH`).

## 검증

```powershell
pnpm typecheck
pnpm build
pnpm test
```

## DB 설계 메모

- WAL 모드: 읽기가 쓰기를 막지 않음. `busy_timeout=5000`: 잠금 대기.
- 모든 쓰기는 `WriteQueue.write()`를 거쳐 `BEGIN IMMEDIATE` 트랜잭션으로 실행.
- 마이그레이션은 `migrations.ts`에 추가만 함 (배포된 항목 수정 금지). 버전은 `PRAGMA user_version`으로 추적.
- 단일 서버 전제. 여러 서버가 같은 DB에 쓰게 되면 PostgreSQL로 이전 검토.
