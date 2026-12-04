# 세션 생명주기 (`claude -p` 기준)

- 조사일: 2026-12-05, Claude Code 2.1.310, Windows 11
- 표기: **[실측]** 이 PC에서 실행해 확인 · **[문서]** 공식 문서 · **[미확인]** 둘 다 아님

## 핵심: 세션과 프로세스는 별개

- **세션** = `session_id` + 기록 파일. 프로세스가 끝나도 남는다.
- **실행(process_run)** = `claude -p` 프로세스 하나. 세션 하나에 실행이 여러 번 붙는다.

```mermaid
stateDiagram-v2
    [*] --> 실행중: claude -p --session-id (생성)
    실행중 --> 유휴: result success / 종료 코드 0
    실행중 --> 오류: result error_* / 종료 코드 1
    실행중 --> 중단: SIGINT, SIGTERM, 강제 종료
    유휴 --> 실행중: --resume
    오류 --> 실행중: --resume
    중단 --> 실행중: --resume
    유휴 --> 실행중2: --resume --fork-session (새 ID)
    실행중2: 분기 세션 실행중
    유휴 --> 삭제: 보존 기간 만료 / 수동 삭제
    삭제 --> [*]
```

`유휴·오류·중단`은 이 문서에서 붙인 이름이다. CLI가 주는 상태값이 아니다.

## 단계별 동작

| 단계 | 동작 | 근거 |
|---|---|---|
| 생성 | `--session-id <uuid>`로 ID 지정, 생략하면 CLI가 부여 | [실측][문서] |
| 생성 | 이미 있는 ID를 다시 `--session-id`로 주면 `already in use`, 종료 코드 1 | [실측] |
| 이벤트 | hook 이벤트 → `system/init` → `assistant`/`user` → `result` | [실측][문서] |
| 이벤트 | `result` 뒤에도 이벤트가 올 수 있으므로 스트림 끝까지 읽는다 | [문서] |
| 다중 턴 | `--input-format stream-json`: 프로세스 하나에서 메시지 2개 → `init`·`result` 2쌍, 같은 ID | [실측] |
| 실행 중 지시 | 도구 호출 중에 보낸 메시지는 현재 턴에 합류 | [문서] |
| 재개 | `--resume <id>`는 같은 ID 유지 | [실측] |
| 분기 | `--fork-session`은 새 ID 발급 | [실측] |
| 재개 | `--tools`, `--allowedTools`, `--mcp-config`, `--add-dir`, `--settings` 등은 다시 넘겨야 함 | [문서] |
| 동시 재개 | 두 프로세스가 같은 세션을 재개하면 메시지 유실 가능 → 각각 fork | [문서] |
| 저장 | `~/.claude/projects/<project>/<session-id>.jsonl`, 형식은 내부용(버전마다 바뀔 수 있음) | [실측: 경로][문서] |
| 비저장 | `--no-session-persistence`: 기록 없음, 재개 시 `No conversation found`, 종료 코드 1 | [실측][문서] |
| 상한 | `--max-budget-usd` 초과 → `error_max_budget_usd`, 종료 코드 1 | [실측] |
| 상한 | `--max-turns` → `error_max_turns` (CLI 종료 코드는 문서에 없음) | [문서][미확인] |
| 중단 | SIGTERM: 종료 코드 143, 진행 중 턴 미완, `result` 없음, `SessionEnd` hook 실행 | [문서] |
| 중단 | `init` 직후 `taskkill /F /T` → 기록 남음, `--resume` 성공 | [실측: 텍스트 턴 1건] |
| 백그라운드 | 서브에이전트·백그라운드 작업이 있으면 프로세스 유지, 유휴 대기 상한 기본 10분(`CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS`) | [문서] |
| 권한 | 터미널 프롬프트 없음. 허용 규칙·hook·`--permission-prompt-tool` 등이 승인하지 않으면 거부. 호스트가 있으면 응답을 기다림 | [문서] |
| 삭제 | 기본 30일(`cleanupPeriodDays`) 후 정리, 수동은 `claude purge` | [문서] |

## 컨텍스트 압축 (compact)

실측 조건: 2026-12-05, 2.1.310, haiku, `claude -p "/compact" --resume <id>` 수동 압축 1회.

| 항목 | 동작 | 근거 |
|---|---|---|
| 세션 ID | 압축 후에도 같은 ID | [실측] |
| `PreCompact` hook | 입력에 `trigger`(`manual`), `custom_instructions`(지시 없으면 null) | [실측][문서] |
| `PostCompact` hook | 입력 `compact_summary`에 요약문. `<analysis>`·`<summary>` 블록 포함 | [실측][문서] |
| stream-json | `system/status`(`compacting` → `compact_result: success`) → `system/compact_boundary`(`pre_tokens`, `post_tokens`, 보존 메시지 uuid) → 요약문이 `user` 메시지로 출력 | [실측] |
| 기록 파일 | 같은 jsonl에 `compact_boundary`와 `isCompactSummary` 항목 추가 | [실측] |
| 편집 | `PostCompact`는 결정 제어 없음. 요약에는 `/compact <지시>`나 `PreCompact` stdout으로 사전에만 개입 | [문서] |

- Git Bash에서는 `/compact`가 경로로 변환되어 일반 프롬프트로 처리된다 → `MSYS_NO_PATHCONV=1` [실측]
- 자동 압축, 압축 전 원문의 파일 잔존 여부는 실측하지 않음 [미확인] (잔존은 checkpointing 문서의 summarize 설명에 있음)

## 컨텍스트 조회·편집

| 항목 | 동작 | 근거 |
|---|---|---|
| 사용량 조회 | Python SDK `get_context_usage()`, statusline `context_window.*` — 토큰 수이며 본문 아님 | [문서] |
| 전문 조회 | 시스템 프롬프트 등 모델에 보내는 컨텍스트 전체를 읽는 방법 | [미확인] |
| 편집 | 과거 메시지 하나를 삭제·수정하는 방법 | [미확인] |
| 간접 변경 | `/compact`, `/clear`, `/rewind`, `resume_session_at` + `fork_session`, hook `additionalContext`·`updatedToolOutput` | [문서] |

## 확정 UI·CRUD에 주는 영향

| UI 동작 | `claude -p` 대응 |
|---|---|
| 세션 생성 (C) | 첫 실행. 비저장 옵션을 쓰면 재개 불가 |
| 세션 조회 (R) | 실시간은 stream-json. jsonl 직접 파싱은 형식 변경 위험 |
| 지시 (U) | 실행 중: stream-json 입력. 종료 후: `--resume` |
| 일시정지/재개 | 일시정지 기능은 찾지 못함 [미확인]. 중단 후 `--resume`으로 대체해야 함 |
| 승인/거부 | 도구 권한은 `--permission-prompt-tool`. 워크플로우 단계 게이트는 앱이 구현 |
| 지금 재시도 | `--resume` 새 실행 |
| 세션 삭제 (D) | 기록 삭제. 세션 하나만 지우는 방법은 [미확인] |

데이터 모델 제안: `session`(claude `session_id`, cwd, 분기 원본) 1 : N `process_run`(시작·종료, 종료 코드, result subtype, 비용).

## 미확인

- 강제 종료를 도구 실행 중에 했을 때의 재개 상태
- stream-json stdin 메시지 형식의 공식 명세 (실측에서 `{"type":"user","message":{"role":"user","content":"..."}}` 동작)
- 부모 프로세스 SIGTERM 시 서브에이전트 처리
- `-p`에서 `Stop` hook 실행 여부

## 출처

- https://code.claude.com/docs/en/headless.md
- https://code.claude.com/docs/en/sessions.md
- https://code.claude.com/docs/en/cli-reference.md
- https://code.claude.com/docs/en/permission-modes.md
- https://code.claude.com/docs/en/sub-agents.md
- https://code.claude.com/docs/en/hooks.md
- https://code.claude.com/docs/en/agent-sdk/agent-loop.md
- https://code.claude.com/docs/en/agent-sdk/python.md
- https://code.claude.com/docs/en/statusline.md
- https://code.claude.com/docs/en/checkpointing.md
