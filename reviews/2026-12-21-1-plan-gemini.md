# 계획 검토 — 제미나이(Antigravity)
- 날짜: 2026-12-21
- 검토 대상: docs/plan.md
- 아래는 제미나이 답변 원문입니다. 수정하지 않았습니다.
---

[plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md)는 수정하지 않고 읽기만 하여 검토했습니다. 먼저 전제상 이 문서는 유아가 쓰는 앱이 아니라 **교사 1명이 PC에서 쓰는 사진 배치 보조 도구**의 버그 수정 계획서입니다.

### 1) 유아 사용성
- **직접 사용 대상이 아님**: 계획서 자체가 유아 조작을 상정하지 않습니다.
  - 근거: “사용자: 교사 1명(유아는 직접 쓰지 않음).” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L6))
- **만약 유아가 직접 만지게 될 경우 막히는 지점**: PC 파일 선택, `슬라이드-순서` 숫자 파일명 규칙, 체크박스와 텍스트 안내 문구에 의존하므로 한글·숫자·파일 개념이 없는 만 3~5세 유아는 혼자 쓸 수 없습니다.
  - 근거: “PC 브라우저에서 여는 HTML 파일 하나.” / “`2-1.jpg`처럼 번호를 붙여도” / “‘이미 들어 있는 사진도 바꿀 자리로 보기’” / “안내 문구로 이미 알림” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L4-L5), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L12), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L15), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L23))
- **결과물(수업용 PPT)을 통한 간접 영향**: 번호가 안 맞을 때 사진이 엉뚱한 카드를 통째로 덮어 버리면, 교실에서 화면을 볼 때 의도와 다른 사진이 보이거나 레이아웃이 깨집니다.
  - 근거: “카드 전체를 덮음” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L16))

### 2) 교사 운영
- **체크박스 UI와 실제 동작 불일치 가능성**: 기본은 꺼짐으로 두면서 자동 찾기에서는 내부적으로 함께 켜는 구조라, 교사 눈에는 옵션이 꺼진 것처럼 보이는데 기존 그림이 잡혀 혼란스러울 수 있습니다.
  - 근거: “기본 꺼짐” / “바꾸지 않는 것: … 체크박스 자체” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L12), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L23))
- **혼합형 PPT에서 수동 조작 필요**: 이름표가 1곳만 있고 나머지가 카드 위 그림인 자료에서는 자동 찾기가 아예 꺼져, 교사가 원인을 찾아 옵션을 직접 켜야 합니다.
  - 근거: “자동 찾기는 자리가 0곳일 때만 켜짐” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L28))
- **오탐 시 번호 밀림·재작업**: 기존 그림을 모두 자리로 보고 기준도 1.2%로 낮추면, 원 로고·장식 스티커·일러스트(1인치² 이상)까지 번호가 붙어 교사가 일일이 걸러야 할 수 있습니다.
  - 근거: “‘이미 들어 있는 사진도 자리로 보기’도 함께 켠다.” / “3% → 1.2%로 낮춘다” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L21-L22))
- **실수 방지 장치 부족**: 바쁜 준비 중 파일명 번호에 오타가 나도 경고나 중단 없이 빈 자리에 들어가므로, 매번 저장 후 PPT를 다시 열어 확인해야 합니다.
  - 근거: “‘없는 번호는 빈 자리에 순서대로’ 규칙(안내 문구로 이미 알림).” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L23))

### 3) 빠진 기능이나 예외 상황
- **계획서 내 숫자·슬라이드 불일치(검증 기준 오류)**: 나열한 수를 더하면 `1+2+2+3+4+7+3 = 22곳`인데 본문·확인 방법에는 `21곳`으로 적혀 있습니다(6번 7장을 빼고 빈 카드 3장을 더하면 `15+3 = 18곳`이므로 `22`가 맞을 가능성이 높습니다). 또 “시험 PPT: 8장”인데 8번 슬라이드가 목록에 없습니다.
  - 근거: “시험 PPT: 8장” / “실제 사진 자리 21곳 (1번 1, 2번 2, 3번 2, 4번 3, 5번 4, 6번 7(작은 썸네일), 7번 3).” / “켜도 18곳” / “기본 열기에서 21곳(+3번 빈 카드 3곳) 찾는지” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L9-L10), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L14), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L26))
- **슬라이드 비율별 크기 기준 충돌**: 16:9(100in²)에서는 `1.2% = 1.2in²`이지만, 4:3(75in²)에서는 `1.2% = 0.9in²`라 “1인치² 미만 제외”와 기준이 겹치고 역전됩니다.
  - 근거: “슬라이드 넓이 3% → 1.2%로 낮춘다 … 진짜 아이콘(1인치² 미만)은 계속 뺌.” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L22))
- **사진 교체 시 예외 처리 누락**: 가로·세로 비율이 다른 사진의 찌그러짐/자르기, 스마트폰 EXIF 회전값, 그룹(`p:grpSp`) 안의 사진, 도형 그림 채우기, 겹친 이미지 처리 기준이 없습니다.
  - 근거: “저장한 PPT에서 새 그림 위치·크기가 원래 그림과 같은지 본다.” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L27))
- **빈 카드 3곳의 번호 영향**: 3번 슬라이드의 빈 카드 3장이 함께 잡힐 때 의도한 번호(`3-1`, `3-2`…)가 유지되는지 검증 항목이 없습니다.
  - 근거: “기본 열기에서 21곳(+3번 빈 카드 3곳) 찾는지” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L26))
- **시험 범위 부족**: 8장짜리 PPT 1종과 헤드리스 크롬만 있어, 혼합형 PPT·실제 교사 브라우저(Edge/Chrome)·로고가 포함된 PPT 검증이 빠져 있습니다.
  - 근거: “헤드리스 크롬으로 앱을 실제로 돌려” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L26))

### 4) 개인정보 위험
- 로컬 전용 처리·CSP 외부 연결 차단·`.gitignore`는 좋은 설계입니다.
  - 근거: “모든 처리는 이 컴퓨터 안에서만 하고 밖으로 보내지 않는다(CSP로 외부 연결 차단).” / “시험 PPT는 git에 넣지 않음(.gitignore), 외부 AI에는 이 계획서만 보냄.” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L5), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L32))
- **남는 위험 요소**:
  - **클라우드 동기화·공용 PC 노출**: 저장된 “새 PPT”나 시험 PPT가 OneDrive 등 자동 동기화 폴더(예: 바탕화면)에 놓이면 의도와 달리 외부 클라우드로 업로드될 수 있으며, `.gitignore`는 이를 막지 못합니다. (근거: “새 PPT로 저장한다” / “시험 PPT는 git에 넣지 않음(.gitignore)”, [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L5), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L32))
  - **사진 메타데이터·브라우저 잔존**: 원본 사진의 EXIF(GPS 위치, 촬영 시각, 기기 정보)가 새 PPT에 그대로 실리는지, `file://` 환경에서 CSP가 실제 브라우저별로 차단 동작하는지, 다운로드 기록 관리 주의가 빠져 있습니다. (근거: “CSP로 외부 연결 차단”, [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L5))
  - **추후 제보 시 유아 식별정보 유입 주의**: 현재 계획서에는 개인정보가 없으나, 재현 과정에서 유아 이름이 담긴 파일명·스크린샷이 외부 AI로 전달되지 않도록 하는 원칙은 없습니다. (근거: “문제 (교사 제보 + 재현)” / “외부 AI에는 이 계획서만 보냄.”, [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L8), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L32))

### 5) 지나치게 복잡하거나 줄여도 되는 부분
- **두 가지 아이콘 제외 기준 중복**: 슬라이드 넓이 `%` 기준과 절대 면적(`1인치²`) 기준을 동시에 쓰면 슬라이드 크기에 따라 동작이 달라지고 유지보수가 어려워집니다. 하나로 통일하는 편이 단순합니다.
  - 근거: “슬라이드 넓이 3% → 1.2%로 낮춘다 … 진짜 아이콘(1인치² 미만)은 계속 뺌.” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L22))
- **조건부 자동 켜기와 고정 체크박스의 이중 상태**: 자동 찾기가 따로 내부 옵션을 켜는 대신, 해당 상황에서 실제 체크박스 상태도 함께 반영해 숨은 상태를 줄이는 편이 명확합니다.
  - 근거: “이름표 붙은 자리가 하나도 없을 때의 자동 찾기 … 함께 켠다.” / “바꾸지 않는 것: … 체크박스 자체” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L20-L21), [plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L23))
- **오류를 키우는 폴백 규칙과 안내 문구**: 문제 2번을 만든 규칙을 그대로 두고 “안내 문구로 이미 알림”으로 덮기보다, 규칙 자체를 보수적으로 바꾸는 것이 더 단순하고 안전합니다.
  - 근거: “‘없는 번호는 빈 자리에 순서대로’ 규칙(안내 문구로 이미 알림).” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L23))

### 6) 가장 먼저 고칠 것 3가지
1. **사진 자리 개수 및 확인 기준 정정**: `21곳` vs 합계 `22곳` 오차와 누락된 8번 슬라이드, 3번 슬라이드 빈 카드 3곳의 번호 영향부터 바로잡아야 수정 성공 여부를 정확히 검증할 수 있습니다.
   - 근거: “실제 사진 자리 21곳 (1번 1, 2번 2, 3번 2, 4번 3, 5번 4, 6번 7(작은 썸네일), 7번 3).” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L10)), “21곳(+3번 빈 카드 3곳)” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L26))
2. **“없는 번호 → 빈 자리에 순서대로” 동작의 안전화**: 안내 문구에만 의존하지 말고, 번호가 없을 때 경고 후 건너뛰거나 교사가 확인하도록 바꿔 엉뚱한 카드 덮어쓰기를 원천 차단해야 합니다.
   - 근거: “2-1 자리가 없으니 ‘없는 번호 → 빈 자리에 순서대로’ 규칙으로 … 카드 전체를 덮음.” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L15-L16))
3. **크기 기준 단순화·UI 동기화 및 혼합형/로고 오탐 테스트 추가**: `%`와 `1인치²` 이중 기준을 정리하고, 자동 찾기가 켜질 때 체크박스 표시도 일치시키며, 이름표+기존 그림 혼합 PPT와 로고·비율 다른 사진 예외를 확인 항목에 포함하세요.
   - 근거: “자동 찾기 … ‘이미 들어 있는 사진도 자리로 보기’도 함께 켠다.” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L20-L21)), “3% → 1.2% … 1인치² 미만” ([plan.md](file:///C:/Users/ljmlo/OneDrive/Desktop/pptphotohelper/reviews/.tmp/plan.md#L22))
