// 대문에 나오는 프로젝트 목록. 새 프로젝트는 made 맨 위에 더하고 `node build.mjs`를 실행한다.
// 이 저장소는 공개되므로 전화번호 같은 개인 정보는 적지 않는다.

/** 직접 만든 프로젝트. color는 배경, ink는 글자색으로 프로젝트마다 다르게 준다.
 * 글은 무엇이 좋은지부터 밝게 쓴다. 불편했다는 이야기로 시작하지 않는다. */
export const made = [
  {
    name: "OFFice",
    kind: "온라인 사무실",
    year: "2026",
    lead: "궁금할 때 옆자리에 묻듯, 바로 물어볼 수 있는 온라인 사무실입니다.",
    detail: "걸어가서 말을 걸고, 화면을 함께 보고, 내 자리도 마음껏 꾸밀 수 있습니다.",
    image: "images/office.jpg",
    alt: "도트 그림으로 그린 사무실에서 두 사람이 만나 이야기하는 화면",
    color: "#4a3326",
    ink: "#fff4de",
    links: [
      ["프로젝트 이야기 보기", "https://jennnyheo.github.io/commu-town/"],
      ["GitHub", "https://github.com/jennnyheo/commu-town"],
    ],
  },
  {
    name: "Design System Generator",
    kind: "Figma 플러그인",
    year: "2026",
    lead: "한 번 실행하면 디자인 시스템이 완성되는 Figma 플러그인입니다.",
    detail: "색과 글자부터 버튼, 카드, 대시보드 화면까지 한꺼번에 만들어 줍니다.",
    image: "images/design-system.svg",
    alt: "플러그인에 정해진 색과 글자, 버튼, 대시보드를 그린 그림",
    color: "#c3d4df",
    ink: "#13222b",
    links: [["GitHub에서 보기", "https://github.com/jennnyheo/design-system"]],
  },
];

/** 회사에서 함께한 프로젝트. [기간, 이름, 한 일, 쓴 기술] */
export const work = [
  ["2026.03 ~ 현재", "ServiceNow 자산관리 시스템", "자산 수집부터 분류, 운영 관리까지 하나의 흐름으로 표준화", "ServiceNow, ITOM, CMDB"],
  ["2025.07 ~ 현재", "ServiceNow AI 도입 PoC", "업무에 쓸 만한 AI 시나리오를 찾고 도입 방향을 검증", "ServiceNow, AI Agent"],
  ["2026.01 ~ 2026.03", "MSP 멀티클라우드 ITSM 지원", "AWS와 GCP의 운영 표준과 ITSM 프로세스 정비", "AWS, GCP, ITSM"],
  ["2025.06 ~ 2025.07", "LG CNS Singlex AI 도구 활용 지원", "SAP BTP 환경에서 AI 활용 방안 제안과 개발 지원", "SAP BTP"],
  ["2025.02 ~ 2025.05", "GDC 매니징", "GDC 운영 관리 웹 시스템을 풀스택으로 개발", "React.js, Nest.js, MongoDB"],
  ["2024.09 ~ 2024.12", "LG CNS NMS 구축", "모니터링 화면과 데이터 처리 구조 개발", "React.js, Nest.js, MongoDB"],
  ["2023.07 ~ 2023.08", "KB 챗봇 구축", "백엔드 로직과 화면 연계 기능 개발", "Spring, JSP, jQuery"],
  ["2023.01 ~ 2023.06", "대한항공 ITSM 구축", "요구사항 분석부터 관리자와 사용자 화면까지", "ServiceNow, ITSM"],
  ["2022.10 ~ 2022.12", "LG CNS SPM 구축", "프로젝트와 포트폴리오 관리 흐름을 시스템에 반영", "ServiceNow, SPM"],
  ["2022.07 ~ 2022.10", "스마일게이트 ITSM 구축", "조직의 운영 방식에 맞춘 프로세스와 화면 개발", "ServiceNow, ITSM"],
  ["2022.03 ~ 2022.06", "LG CNS ITSM 운영", "요청 접수부터 처리 이력 관리까지 운영 지원", "ServiceNow, SLA"],
  ["2022.02 ~ 2022.03", "태극제약 OZ 리포트", "데이터 조회와 리포트 출력 화면 개발", "Java, JSP, jQuery"],
];

/** 공부하며 만든 것. [연도, 이름, 설명, 주소] */
export const study = [
  ["2021", "Higher", "개발자를 위한 커리어 플랫폼", "https://github.com/jennnyheo/higher"],
  ["2021", "Green", "로그인과 상품 조회가 되는 작은 쇼핑몰", "https://github.com/jennnyheo/e-commerce-app"],
  ["2021", "Calendar", "React로 만든 달력", "https://github.com/jennnyheo/Calendar"],
];
