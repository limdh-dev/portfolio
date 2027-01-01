// GitHub Pages 하위 경로(/<저장소명>)에서도 정적 페이지 링크가 맞도록 basePath를 붙입니다.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type Project = {
  title: string;
  period: string;
  client: string;
  company: string;
  type: "개발" | "운영";
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  github?: string;
  demo?: string;
  /** 메인 페이지 대표 프로젝트 슬라이드용 미리보기 이미지 (public/<프로젝트>/showcase, scripts/make-showcase.mjs로 생성한 합성 이미지) */
  preview?: string[];
};

export const profile = {
  name: "임도현",
  role: "Java / Spring 백엔드 개발자",
  intro:
    "보험, 커머스, 공공 도메인의 웹과 앱 서비스를 개발하고 운영해 왔습니다. 결제, 인증, 보장분석 같은 핵심 비즈니스 로직 설계와 레거시 고도화를 주로 담당했습니다.",
  // 이력서의 강점 문장을 다듬은 것 (메인 상단 소개)
  strengths: [
    "요구사항 분석과 설계 단계부터 참여해 현업과 소통하며 요구사항을 정확하게 반영합니다.",
    "동료 개발자를 위한 개발 가이드를 제시하고, 일정 관리와 이슈 대응으로 개발 일정을 지키며 안정적인 서비스를 제공합니다.",
    "공통 설정, 공통 함수, 공통 팝업 등 재사용 가능한 공통 모듈을 다수 개발했습니다.",
    "Secure Coding 기준을 준수해 보안 취약점을 예방하고, 성능을 고려한 SQL을 작성합니다.",
  ],
  email: "limdh7122@daum.net",
  phone: "010-7122-3048",
};

export const education = [
  { school: "경상국립대학교", status: "졸업", date: "2016.02" },
];

export const skills: Record<string, string[]> = {
  "Back-end": ["Java", "Spring Boot", "eGovFramework", "MyBatis", "Redis"],
  "Front-end": ["React.js", "Vue.js", "Polymer.js", "JSP", "Thymeleaf", "JavaScript", "jQuery", "NEXACRO", "WebSquare"],
  Database: ["Oracle", "PostgreSQL", "MSSQL", "DB2", "MariaDB", "MySQL"],
  "협업 / 환경": ["Git", "SVN", "Jira", "AWS", "Azure", "GitHub Actions", "Docker", "emro Framework", "IntelliJ", "Eclipse", "Claude Code"],
};

export const careers = [
  { company: "광화문데이터", period: "2026.11 ~ 진행중", role: "과장", work: "랜딩과 어드민 개발" },
  { company: "엠로", period: "2026.07 ~ 2026.10", role: "과장", work: "전자계약 시스템 신규 개발, 프로세스 개선" },
  { company: "다온링크", period: "2026.03 ~ 2026.07", role: "과장", work: "WEB/APP 통신 함수, API 개발" },
  { company: "티원아이텍", period: "2025.03 ~ 2026.03", role: "프로", work: "삼성화재 디지털플랫폼 운영" },
  { company: "아이지넷", period: "2023.06 ~ 2024.12", role: "과장", work: "공통모듈, front-end, back-end 개발" },
  { company: "투비소프트", period: "2022.10 ~ 2023.05", role: "책임", work: "로그인, 회원, 본인인증, 앱과 제휴사 연동" },
  { company: "써클엠", period: "2021.08 ~ 2022.10", role: "대리", work: "스타벅스 코리아 / LG에너지솔루션" },
  { company: "우리씨엔씨", period: "2021.05 ~ 2021.07", role: "대리", work: "모바일컨텐츠, 사이트, 제휴사 관리" },
  { company: "아이티센", period: "2021.01 ~ 2021.04", role: "대리", work: "행정안전부 콘텐츠 관리" },
  { company: "아토이커머스", period: "2020.04 ~ 2020.12", role: "대리", work: "웰릭스렌탈 유지보수" },
  { company: "나누고", period: "2019.12 ~ 2020.03", role: "대리", work: "이지웰페어 전표와 정산마감" },
  { company: "지승", period: "2019.08 ~ 2019.11", role: "대리", work: "GS칼텍스 마케팅 및 가맹점 관리" },
  { company: "에이티이정보", period: "2019.04 ~ 2019.06", role: "대리", work: "법무부 수사송치" },
  { company: "아이엠씨클라우드", period: "2018.04 ~ 2019.03", role: "대리", work: "현대렌탈케어 A/S, 교환, 반환" },
];

export const projects: Project[] = [
  {
    title: "보험 보장분석 및 법률비용보험 상담 랜딩 사이트 / 어드민",
    period: "2026.11 ~ 진행중",
    client: "메가데이터, 밀리패스, 더캠프, 아파트아이",
    company: "광화문데이터",
    type: "개발",
    role: "랜딩 8개 사이트와 어드민 신규 구축",
    summary: "보험 상담 랜딩 웹사이트 8개와 이를 운영하는 어드민을 신규 구축했습니다.",
    highlights: [
      "보험 분석 엔진 API 연동, 휴대폰 본인인증, 보장분석 결과 조회까지의 고객 흐름 개발",
      "미신청 고객 개인정보를 AES-256-GCM으로 암호화해 24시간 보관 후 Spring @Scheduled로 전송하는 예약 작업 설계, DB 상태 전이로 배포 중 중복 전송 방지, 단계별 재시도 적용",
      "상담원용 읽기 전용 열람 주소(암호화 토큰 → 10자리 짧은 코드) 설계 및 개발",
      "퍼널 이벤트 적재, 어드민 통계, 로그인(자동로그인, 계정 잠금), 사이트별 권한 개발",
      "Flyway 마이그레이션, GitHub Actions 기반 dev와 운영 환경 배포",
    ],
    stack: ["Java 17", "Spring Boot 4.1", "Thymeleaf", "MariaDB 11.4", "Flyway", "GitHub Actions", "Docker", "NCloud", "Git"],
    demo: `${base}/landing/`,
    preview: [
      `${base}/landing/showcase/01.webp`,
      `${base}/landing/showcase/02.webp`,
      `${base}/landing/showcase/03.webp`,
      `${base}/landing/showcase/04.webp`,
    ],
  },
  {
    title: "농심엔지니어링 전자계약시스템 고도화",
    period: "2026.07 ~ 2026.10",
    client: "농심엔지니어링",
    company: "엠로",
    type: "개발",
    role: "기술자료관리 모듈 신규 구현, 전자계약 프로세스 개선",
    summary: "구매와 조달 통합시스템의 기술자료관리 모듈을 화면 설계부터 결재, 전자서명, 폐기까지 구현했습니다.",
    highlights: [
      "여러 건의 요청을 한 번의 결재로 묶어 상신하도록 공용 결재 프레임워크 확장",
      "전자서명 합본 처리 시 데이터 정합성 로직 설계 및 적용",
      "계약일자 자동 확정, 만료 건 서명 차단, 계약종료일 재지정 로직 개선",
    ],
    stack: ["Java 6", "Spring 3.2", "emro Framework", "MyBatis", "Polymer 1.x", "Oracle", "AWS EC2"],
  },
  {
    title: "K2 공식몰 K·VILLAGE APP 구축",
    period: "2026.03 ~ 2026.07",
    client: "K2코리아",
    company: "다온링크",
    type: "개발",
    role: "AppBridge 인터페이스, REST API 개발",
    summary: "PC/모바일 웹 쇼핑몰을 WKWebView 기반 하이브리드 앱으로 신규 구축했습니다.",
    highlights: [
      "WebView(JavaScript)에서 위치정보, 푸시 등 Native 기능을 호출하는 AppBridge 공통 인터페이스 설계 및 모듈화",
      "App에서 호출하는 Spring Boot 기반 RESTful API 개발, JSON 스펙, 인증, 공통 예외 응답 포맷 표준화",
    ],
    stack: ["Java 11", "Spring Boot 2.5", "FreeMarker", "Oracle", "AWS", "Redis", "Git"],
    demo: `${base}/kvillage/`,
    preview: [
      `${base}/kvillage/showcase/01.webp`,
      `${base}/kvillage/showcase/02.webp`,
      `${base}/kvillage/showcase/03.webp`,
      `${base}/kvillage/showcase/04.webp`,
    ],
  },
  {
    title: "삼성화재 디지털 플랫폼 세일즈 운영",
    period: "2025.03 ~ 2026.03",
    client: "삼성화재",
    company: "티원아이텍",
    type: "운영",
    role: "SR 수정, 테스트, 배포, 서버 이전, 방화벽 설정",
    summary: "카카오페이, 네이버, 뱅크샐러드 등 제휴사에서 이동하는 자동차, 해외여행, 펫 보험 페이지를 운영했습니다.",
    highlights: ["현업 SR 처리 후 테스트, 운영 배포", "운영서버 이전 및 신규 방화벽 설정"],
    stack: ["Java", "JSP", "Nexus Framework", "Oracle"],
  },
  {
    title: "NH농협손해보험 셀프 보장분석 고도화",
    period: "2024.10 ~ 2024.12",
    client: "NH농협손해보험",
    company: "아이지넷",
    type: "개발",
    role: "백엔드 API, PC/모바일 프론트, ADMIN 단독 개발",
    summary: "상담원용 보장분석을 고객이 직접 쓰는 셀프 보장분석 서비스로 고도화했습니다.",
    highlights: [
      "종합점수, 부족보장 3순위 산출 API, 당사와 타사 가입현황 통합 조회 API",
      "질병별(10종) 보장금액 등 분석 데이터 화면 구현",
      "표준금액, 보장그룹, 담보코드, 추천상품을 운영자가 관리하는 ADMIN 구축",
    ],
    stack: ["Java", "JSP", "eGovFramework 3.9", "Oracle", "SVN"],
    demo: `${base}/nhfire/`,
    preview: [
      `${base}/nhfire/showcase/01.webp`,
      `${base}/nhfire/showcase/02.webp`,
      `${base}/nhfire/showcase/03.webp`,
      `${base}/nhfire/showcase/04.webp`,
    ],
  },
  {
    title: "NH농협손해보험 보장분석 고도화 (프론트)",
    period: "2024.01 ~ 2024.09",
    client: "NH농협손해보험",
    company: "아이지넷",
    type: "개발",
    role: "프론트엔드, 추천상품 백엔드",
    summary: "영업지원시스템(SFA)의 보장분석 프로그램을 고도화했습니다.",
    highlights: [
      "한국신용정보원 데이터 기반 당사와 타사 가입금액 비교 및 REPORT 출력",
      "권장금액 대비 가입금액 rMateChart 시각화, 리모델링(추가가입, 증액) 산출 로직",
    ],
    stack: ["Java", "NEXACRO", "eGovFramework 3.9", "Oracle"],
  },
  {
    title: "ICAS 보장분석 프로그램",
    period: "2023.06 ~ 2023.12",
    client: "AIA생명",
    company: "아이지넷",
    type: "개발",
    role: "프론트엔드, 공통 모듈",
    summary: "한국신용정보원 데이터 기반 보장 분석 결과를 제공하는 상담용 프로그램입니다.",
    highlights: [
      "신용정보원 Engine API 통신, 통신 로그 적재, httpClient 로직을 공통 모듈로 표준화",
      "JWT 기반 인증으로 고객정보 조회와 세션 유지",
      "IE 환경 대응을 위한 Windows 연동 프로그램과 결합한 구조",
    ],
    stack: ["Java", "Spring Boot", "Thymeleaf", "MSSQL", "Azure"],
  },
  {
    title: "공영쇼핑 리뉴얼",
    period: "2022.10 ~ 2023.05",
    client: "공영쇼핑",
    company: "투비소프트",
    type: "개발",
    role: "회원, 로그인, 본인인증 도메인",
    summary: "PC, 모바일 쇼핑몰과 하이브리드 앱의 UI/UX 및 프레임워크를 개편한 리뉴얼 프로젝트입니다.",
    highlights: [
      "Redis 기반 토큰 처리로 로그인 세션 조회 시 DB 부하 감소, 응답속도 개선",
      "페이스북, 애플 소셜 로그인/간편가입 신규 구축",
      "Controller의 인증 비즈니스 로직을 Service 계층으로 분리해 단위 테스트 가능한 구조로 전환",
    ],
    stack: ["Java 8", "JSP", "eGovFramework 4.0", "Redis", "Oracle", "SVN"],
    demo: `${base}/gongyoung/`,
    preview: [
      `${base}/gongyoung/showcase/01.webp`,
      `${base}/gongyoung/showcase/02.webp`,
      `${base}/gongyoung/showcase/03.webp`,
      `${base}/gongyoung/showcase/04.webp`,
    ],
  },
  {
    title: "스타벅스 온라인스토어 고도화",
    period: "2022.01 ~ 2022.10",
    client: "스타벅스 코리아",
    company: "써클엠",
    type: "개발",
    role: "결제와 취소 주담당, 결제/교환/환불 업무 리더",
    summary: "스타벅스 APP Shop 탭의 온라인 쇼핑몰을 고도화했습니다.",
    highlights: [
      "전체취소-재결제 방식을 부분취소 구조로 재설계해 환불 1건당 결제 트랜잭션 2회→1회, PG 수수료 재발생 해소",
      "결제 로직을 결제전/결제/결제후 3단계로 분리해 안정성 확보",
      "결제, 교환, 환불 전체 업무 리더로 전체 프로세스를 숙지하고, 백오피스 환불 담당자가 업무에 문제가 없도록 업무 플로우 가이드 제공",
      "복합결제, 취소, 교환, 반품 상태 관리, 재고 차감/원복, 카카오 알림톡 연동",
      "부분취소 도입 이전 주문건 하위호환 분기 처리",
    ],
    stack: ["Java", "Spring Boot", "Thymeleaf", "Oracle"],
    demo: `${base}/starbucks/`,
    preview: [
      `${base}/starbucks/showcase/01.webp`,
      `${base}/starbucks/showcase/02.webp`,
      `${base}/starbucks/showcase/03.webp`,
      `${base}/starbucks/showcase/04.webp`,
    ],
  },
  {
    title: "B-Lifecare 개발",
    period: "2021.08 ~ 2022.01",
    client: "LG에너지솔루션",
    company: "써클엠",
    type: "개발",
    role: "주행정보, 배터리케어, 고객지원 개발",
    summary: "신규 전기차 사업 런칭에 맞춘 0→1 프로젝트로, 회원의 주행 및 배터리 현황을 보여줍니다.",
    highlights: [
      "주행정보(최근 주행, 전비, 누적 기록)와 배터리케어(수명점수, 순위, 미래가치) 화면과 API 개발",
      "사용 기간이 비슷한 차량 간 상위 % 산출, 배터리 미래가치 그래프, 사회공헌지수 산출식을 고객사와 검증하고 확정",
      "주행가능거리 계산을 고객사 외부 API 호출로 전환, 공지, FAQ, 1:1문의 개발",
    ],
    stack: ["Java", "Spring Boot", "JSP", "PostgreSQL", "Git"],
    demo: `${base}/blifecare/`,
    preview: [
      `${base}/blifecare/showcase/01.webp`,
      `${base}/blifecare/showcase/02.webp`,
      `${base}/blifecare/showcase/03.webp`,
      `${base}/blifecare/showcase/04.webp`,
    ],
  },
  {
    title: "롯데홈쇼핑 고도화",
    period: "2021.05 ~ 2021.07",
    client: "롯데홈쇼핑",
    company: "우리씨엔씨",
    type: "개발",
    role: "JSP → Nexacro 마이그레이션",
    summary: "JSP 기반 화면을 Nexacro 컴포넌트와 Dataset 구조로 전면 마이그레이션했습니다.",
    highlights: ["모바일콘텐츠관리, 사이트관리, 제휴사관리 화면 담당"],
    stack: ["Java", "NEXACRO", "eGovFramework", "Oracle"],
  },
  {
    title: "차세대 주민등록시스템 구축 2차사업",
    period: "2021.01 ~ 2021.04",
    client: "행정안전부",
    company: "아이티센",
    type: "개발",
    role: "콘텐츠 관리와 통계 리포트",
    summary: "공지사항, 서비스항목, FAQ, 이용통계 등 콘텐츠 관리 기능을 개발했습니다.",
    highlights: ["서비스 현행화(변경 이력) 관리, 이용통계 집계", "OZ Report로 차트 포함 통계 리포트 개발"],
    stack: ["Java", "JSP", "NEXACRO", "jQuery", "Oracle"],
  },
  {
    title: "렌탈 시스템 운영",
    period: "2020.04 ~ 2020.12",
    client: "웰릭스렌탈",
    company: "아토이커머스",
    type: "운영",
    role: "조회 화면 개발과 유지보수",
    summary: "선납프로모션, 월별 재고처리현황, PL처리현황 기능을 Gauce Grid 기반으로 개발하고 유지보수했습니다.",
    highlights: [],
    stack: ["Java", "JSP", "EJB", "Oracle", "Gauce Grid"],
  },
  {
    title: "세금계산서 발행 및 채권관리 개발",
    period: "2019.12 ~ 2020.03",
    client: "이지웰페어",
    company: "나누고",
    type: "개발",
    role: "전표 처리와 정산마감",
    summary: "세금계산서 발행, 채권관리 업무를 고도화했습니다.",
    highlights: ["IBSheet 기반 수기전표, 매입매출전표, 고객사증빙전표, E쿠폰전표 화면 및 정산마감관리"],
    stack: ["Java", "JSP", "StructureFramework", "Oracle", "IBSheet"],
  },
  {
    title: "무장애 정보 시스템",
    period: "2019.08 ~ 2019.11",
    client: "GS칼텍스",
    company: "지승",
    type: "개발",
    role: "마케팅관리, 가맹점입금내역관리",
    summary: "마케팅관리와 가맹점 입금내역 관리 기능을 개발했습니다.",
    highlights: [],
    stack: ["Java", "JSP", "jQuery", "eGovFramework", "DB2"],
  },
  {
    title: "차세대 이민행정시스템 구축 2차사업",
    period: "2019.04 ~ 2019.06",
    client: "법무부",
    company: "에이티이정보",
    type: "개발",
    role: "수사송치 화면, DB 설계 참여",
    summary: "WebSquare 기반 수사송치 업무 화면을 개발했습니다.",
    highlights: ["MDD(Model Driven Development) 방법론 적용 프로젝트에서 DB 설계 참여"],
    stack: ["Java", "WebSquare", "eGovFramework", "Oracle"],
  },
  {
    title: "렌탈 시스템 개발",
    period: "2018.04 ~ 2019.03",
    client: "현대렌탈케어",
    company: "아이엠씨클라우드",
    type: "개발",
    role: "A/S, 교환, 반환, 모바일 공통",
    summary: "A/S, 교환, 반환 프로세스와 모바일 공통 기능을 개발했습니다.",
    highlights: ["다날 API 연동 등 외부 인터페이스 처리"],
    stack: ["Java", "NEXACRO", "eGovFramework", "Oracle"],
  },
];
