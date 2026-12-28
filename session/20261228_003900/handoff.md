# Handoff

## Next Actions
- 사용자가 휴대폰에서 작업 중심 카드(`?view=agents`, `?view=demo`)를 보고 줄바꿈과 배치를 확인한다. 실제 데이터에서 서브에이전트가 붙은 카드는 화면 확인을 하지 않았다(시연 화면만 확인).
- 휴대폰 실기에서 `?view=agents`의 작업 폴더·파일 diff·"변경 전 확인" 허용/거부를 확인한다. 실행 중 확인 켜고 끄기의 화면 조작과 서브에이전트 수정 흐름의 화면 확인은 하지 않았다.
- 다음 확인은 원격 기기에서 시연과 실제 관제를 열고 세로 배치와 중간 지시 대상을 확인한다. 재부팅 뒤에는 관제 앱과 `scripts/canvas-tailnet.mjs`를 함께 켠다. README의 전용 포트만 사용한다.
- 다음 실화면 확인 때 중간 지시의 대상 전환·한글 입력·전송을 점검한다. 실제 모델 대상 전송과 직접 브라우저 검증은 하지 않았다.
- 다음 실화면 확인 때 `/?view=agents`에서 실제 동시 실행 2건의 상세 패널 전환, `/?view=demo`에서 시연 재생과 종료를 확인한다. 이번에는 모델 호출 없이 화면 상태와 카드 렌더링을 검증했다.
- 다음 실화면 확인은 템플릿 선택, 현황 검색과 질문 이동, 패널과 로그 동시 열기, 축소 이름표 클릭 순서로 한다. 이번 UI 변경 후 브라우저 시작은 Windows 보안에서 차단됐다.
- 사용자 확인 대기: 아래 "구현하면서 정한 기본값"이 맞는지. 작업 기록만 커밋·푸시했다. 구현 코드는 미커밋이다.
- 후보(사용자 결정 필요): 셸 명령이 바꾼 파일 추적, OMP·Codex 세션도 실행·관제, 워크플로우별 git worktree 격리, 세션 분기.

## Resume From Here
브랜치 `feat/control-canvas`(`redesign/from-scratch`에서 분기, 별도 worktree). 관제 캔버스가 실제 `claude` CLI로 동작한다.
켜기 `pnpm canvas`(7900), 끄기 `pnpm canvas:stop`. 구조와 API는 `README.md`, CLI 실측은 `docs/session-lifecycle.md`의 "추가 실측".

## 구현하면서 정한 기본값 (사용자 확인 전)
- 엔진은 Claude Code만. 권한 기본 `bypassPermissions`(하네스 결정 D2), 개인 설정 사용이 기본(하네스에서 끌 수 있음).
- 에이전트 질문은 별도 표 없이 `tool_permission`에 저장하고 `response`에 답을 둔다.
- Task·산출물은 앱이 주는 MCP 도구 `set_tasks`, `submit_artifact`로 받는다. 사용자가 중단한 Task는 `stopped`로 두고 완료를 막지 않는다.
- 추가한 열: `work.key/instruction/verify_command/max_attempts`, `workflow.cwd/goal`, `workflow_execution.goal`, `work_state.note`, `tool_permission.response`, `event_log.level`.
- 레인 위치는 브라우저 localStorage에만 둔다.
- "변경 전 확인"은 워크플로우별이고 기본은 꺼짐(`workflow.confirm_edits`, 마이그레이션 3). 켜면 세션이 `manual` 권한 모드로 바뀐다. plan·manual 역할은 그대로 둔다.
- 변경 파일 목록은 Edit·MultiEdit·Write·NotebookEdit만 센다(`apps/api/src/claude/file-log.ts`).

## Watch Outs
- `claude`의 `result` 하나로 Work 완료를 판단하지 말 것. 백그라운드가 끝나면 CLI가 새 턴을 연다.
- 재개한 세션의 `total_cost_usd`는 세션 누적값이다.
- 서버를 에이전트 세션 안에서 띄우면 `CLAUDE_CODE_*` 환경 변수가 넘어온다. `claude-launcher.ts`가 걸러 낸다.
- Git Bash `curl -d`의 한글은 깨진다. UTF-8 파일로 보낼 것.
- 테스트는 두 묶음으로 나눠 돌린다(전부 동시에 돌리면 이 PC에서 1분을 넘는다).
- 서버 코드를 고치면 껐다 켠다. 웹만 빌드하면 새 화면이 옛 API를 부른다.
- 실제 모델 시험은 `PORT`·`DATABASE_PATH`를 따로 준 임시 서버에서 한다. 사용자 DB를 건드리지 않는다.
- 전역 `.add`는 Work 추가 버튼 스타일이다. 다른 요소에 같은 class 이름을 쓰지 않는다.
- 확인 모드라도 Claude 설정에서 이미 허용한 명령은 묻지 않는다. 서브에이전트 변경 내역은 서버 재시작 뒤 복원되지 않는다.
