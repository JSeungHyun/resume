// 이력서 내용은 이 파일 하나에만 둔다. 화면은 assets/js/main.js가 이 데이터를 읽어 그린다.
// 전화번호는 공개 페이지에 넣지 않는다 (PDF 제출용에만).
window.RESUME = {
  name: "정승현",
  role: "백엔드 개발자",
  headline: "실행계획으로 성능을 바꾸는 3년차 자바 백엔드 개발자",
  intro: [
    "좋아졌다는 감이 아니라 측정으로 확인하며 일합니다.",
    "실행계획을 분석해 12.5초 조회를 0.04초로 줄였고, 개선 근거를 문서로 만들어 운영 반영까지 이끌었습니다.",
    "기술 도입 역시 혼자 결정하지 않고 사전 검증한 결과를 팀과 논의해 채택합니다."
  ],
  // 공개 페이지에는 전화번호를 빼 두었다 (스팸·크롤링 위험). PDF에만 넣는 걸 권장.
  contacts: [
    { label: "Email", value: "net1645@gmail.com", href: "mailto:net1645@gmail.com" },
    { label: "GitHub", value: "github.com/JSeungHyun", href: "https://github.com/JSeungHyun" },
    { label: "Blog", value: "velog.io/@seung0_o", href: "https://velog.io/@seung0_o/" }
  ],

  metrics: [
    { value: "300×", from: "12.5s", to: "0.04s", label: "약 100만 건 조회 응답시간", where: "내부통제시스템" },
    { value: "1/1000", from: "1,500,000", to: "1,500", label: "Logical Reads", where: "내부통제시스템" },
    { value: "3×", from: "OR 14컬럼", to: "EXISTS", label: "예산 상세 검색 응답속도", where: "예산관리시스템" },
    { value: "30 → 10", from: "if-else 30", to: "전략 객체 10", label: "공통 팝업 분기 리팩토링", where: "예산관리시스템" },
    { value: "30 → 6", from: "입력 요소 30", to: "기능 영역 6", label: "화면 권한 체크 일원화", where: "예산관리시스템" },
    { value: "10만 건", from: "공공 데이터", to: "서비스 스키마", label: "병·의원/약국 데이터 정제·적재", where: "아이아파" }
  ],

  competencies: [
    {
      title: "실행계획 기반의 데이터베이스 튜닝",
      desc: "인덱스 컬럼 함수로 인한 Full Scan을 조건식 우변 가공으로 재작성(약 100만 건 조회 12.5s → 0.04s, 약 300배 / Logical Reads 1,500,000 → 1,500), 다중 OR 조건을 EXISTS로 전환(약 3배). 서로 다른 운영 시스템 2곳에 반영"
    },
    {
      title: "변경 비용을 줄이는 리팩토링",
      desc: "팝업 처리의 if-else 약 30개를 Factory + Strategy 패턴으로 재설계해 신규 타입을 클래스 1개 추가로 확장 가능하게 개선, Controller·JSP에 산재하던 권한 체크(입력 요소 30개)를 6개 기능 영역으로 일원화"
    },
    {
      title: "LLM 애플리케이션 개발",
      desc: "사내 AI 제품에 LLM을 연동해 상품 페이지를 크롤링·추출하는 기능을 개발, 추론 전용 서버를 MSA로 분리하고 LangChain 추상화 레이어로 모델 교체에 대비 (AI HUB)"
    }
  ],

  stack: [
    { cat: "언어·프레임워크", items: ["Java 11/17/21", "Spring Boot", "Spring MVC", "MyBatis", "JPA/Hibernate", "QueryDSL"] },
    { cat: "DB·인프라", items: ["Oracle", "PostgreSQL", "Redis", "Docker", "Nginx", "Jenkins", "Git", "AWS(EC2/S3)"] },
    { cat: "AI·기타", items: ["Python/FastAPI", "LangChain", "Azure OpenAI", "Node.js", "React/Next.js", "Claude Code (AI 보조 개발)"] }
  ],

  company: {
    name: "위버로프트(주)",
    title: "백엔드 개발자 (대리)",
    period: "2023.09 ~ 재직 중",
    desc: "아모레퍼시픽 사내 시스템을 중심으로 여러 백엔드 시스템을 병행 개발·운영했습니다(고객사 상주). 한 고객사의 다수 시스템을 깊게 맡아 도메인 이해를 쌓아 왔습니다."
  },

  featured: [
    {
      id: "icfr",
      name: "아모레퍼시픽 내부통제시스템",
      period: "2025.09 ~ 진행 중",
      start: 2025.67, end: null,
      summary: "해외법인 포함 전 임직원 대상 내부통제·소명 관리",
      role: "Java 백엔드 담당 및 다국어 고도화",
      stack: ["Java", "Spring", "MyBatis", "Oracle"],
      items: [
        {
          title: "쿼리 튜닝 12.5초 → 0.04초 (약 300배), 운영 반영",
          problem: "약 100만 건 규모의 SAP 연동 데이터를 조회하는 현황 페이지 지연",
          details: [
            "약 100만 건 규모의 SAP 연동 데이터를 조회하는 현황 페이지의 지연을 실행계획으로 추적 → 인덱스 컬럼에 함수가 걸려 Full Scan이 발생하던 것을 확인 → 함수 기반 인덱스를 새로 만드는 대신 조건식을 우변 가공으로 재작성해 Index Range Scan으로 전환",
            "반복 참조되는 서브쿼리를 /*+ MATERIALIZE */ 힌트로 임시 테이블화해 Logical Reads 1,500,000 → 1,500. 개선 근거를 실행계획과 함께 문서로 정리해 팀에 공유·운영 반영"
          ],
          link: { label: "정리 글: Oracle CTE와 MATERIALIZE 힌트로 쿼리 성능 개선하기", href: "https://velog.io/@seung0_o/Oracle-CTE와-MATERIALIZE-힌트로-쿼리-성능-개선하기" },
          result: "12.5s → 0.04s · Logical Reads 1,500,000 → 1,500"
        },
        {
          title: "소명 프로세스 및 글로벌 다국어 체계 정상화",
          problem: "정책과 다르게 동작하던 소명 상태 관리 로직",
          details: [
            "정책과 다르게 동작하던 소명 상태 관리 로직의 결함을 바로잡아 소명 데이터가 후속 결재 단계로 제대로 넘어가도록 수정",
            "사용자 언어 설정에 따른 UI 메시지와 국가별(KR/EN/JP/CN) 메일 템플릿 연동 모듈 개선"
          ],
          result: "소명 → 결재 흐름 정상화, KR/EN/JP/CN 메일 템플릿"
        }
      ]
    },
    {
      id: "budget",
      name: "아모레퍼시픽 예산관리시스템",
      period: "2024.12 ~ 2026.07",
      start: 2024.92, end: 2026.5,
      summary: "전사 예산 배정·계약·결재 통합 관리 서비스",
      role: "Java 백엔드 개발 및 운영",
      stack: ["Java 17", "Spring Boot", "MyBatis", "PostgreSQL", "Jenkins", "JSP"],
      items: [
        {
          title: "예산 상세 검색 쿼리 튜닝 (응답속도 약 3배)",
          problem: "단일 키워드를 14개 컬럼과 OR로 비교 → 매번 Full Table Scan",
          details: [
            "단일 키워드를 14개 컬럼과 OR로 비교하느라 매번 Full Table Scan이 걸리던 병목을, 조건이 맞으면 바로 빠져나오는 EXISTS 서브쿼리로 재작성해 실행계획을 Index Range Scan으로 전환"
          ],
          result: "응답속도 약 3배"
        },
        {
          title: "공통 팝업 리팩토링 — if-else 약 30개를 전략 객체 10개로 분리",
          problem: "팝업 타입 추가마다 요청 구성·서비스 호출·View 반환 세 곳 수정",
          details: [
            "팝업 타입을 추가할 때마다 요청 구성·서비스 호출·View 반환 세 곳을 모두 고쳐야 하던 구조를 Factory 분기 + 전략 객체 10개로 분리 → 신규 타입은 전략 클래스 1개 추가로 확장, 컨트롤러 단순화"
          ],
          result: "신규 타입 = 전략 클래스 1개 추가"
        },
        {
          title: "화면 권한 체크 일원화 (입력 요소 30개 → 6개 기능 영역)",
          problem: "Controller와 JSP 양쪽에 산재한 권한 체크",
          details: [
            "Controller와 JSP 양쪽에 산재한 권한 체크 로직을 6개 기능 영역으로 공통화, 서버에서 Boolean으로 내려 프론트는 값만 확인하도록 단순화"
          ],
          result: "입력 요소 30개 → 기능 영역 6개"
        },
        {
          title: "예산 마감 데이터 정합성 관리",
          problem: "결재 마감 데이터 누락 위험",
          details: [
            "원천 데이터 보존을 위해 인터페이스(IF) 레이어를 분리하고 매핑 로직을 정비해 결재 마감 데이터 누락 방지"
          ],
          result: "IF 레이어 분리로 원천 데이터 보존"
        }
      ]
    },
    {
      id: "aihub",
      name: "아모레퍼시픽 AI HUB",
      period: "2025.07 ~ 2026.08",
      start: 2025.5, end: 2026.58,
      summary: "사내 AI 프롬프트 허브 & 콘텐츠 생성 시스템",
      role: "Java 백엔드 개발 및 운영, LLM 연동",
      stack: ["Java 21", "Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "Python/FastAPI", "LangChain", "Azure OpenAI", "Redis", "React"],
      items: [
        {
          title: "화면 구성 DB화 및 컴포넌트 관리 API 개발",
          problem: "배너·키비주얼·프롬프트 영역이 하드코딩",
          details: [
            "하드코딩돼 있던 배너·키비주얼·프롬프트 영역을 DB 기반 설정으로 구현해, 코드 수정·배포 없이 관리자 페이지에서 레이아웃을 바꿀 수 있게 전환 + 노출 제어 CRUD API 개발"
          ],
          result: "배포 없이 관리자 페이지에서 레이아웃 변경"
        },
        {
          title: "LLM 추론 서버를 MSA로 분리 + 비동기 오케스트레이션",
          problem: "크롤링·LLM 추론 부하가 메인 시스템에 영향",
          details: [
            "크롤링·LLM 추론 부하를 메인 시스템과 분리하려 전담 Python(FastAPI) 추론 서버를 분리, 추론 서버 내부에서 필요한 여러 LLM 호출을 비동기로 동시 실행(gather)해 전체 호출 지연을 단축 (상품 페이지를 크롤링해 schema.org JSON-LD를 생성하는 \"Maker\"의 추론 백엔드)"
          ],
          result: "추론 부하 분리 · LLM 호출 동시 실행"
        },
        {
          title: "LLM 출력 검증 설계",
          problem: "검증되지 않은 LLM 출력이 그대로 반영될 위험",
          details: [
            "LLM 응답을 바로 확정하지 않고 사용자 검수 단계를 둬 검증되지 않은 출력이 반영되지 않도록 설계. 채택 모델이 미확정인 상황이라 기본 GPT SDK 대신 LangChain 추상화 레이어 도입을 제안"
          ],
          result: "사용자 검수 단계 · 모델 교체 대비"
        }
      ]
    }
  ],

  others: [
    {
      name: "아모레퍼시픽 조직평가시스템(APMS) 운영",
      period: "2026.03 ~ 진행 중",
      start: 2026.17, end: null,
      summary: "조직 평가·목표 수립 시스템",
      stack: ["Spring", "PostgreSQL", "MyBatis", "SAP 연동"],
      details: [
        "전임자 퇴사로 인수인계와 문서가 충분치 않아 시스템 파악이 어려운 상태에서, 직접 만든 harness-kit의 Graph로 Git 이력과 업무 맥락을 요구사항–코드에 연결해 배경지식을 빠르게 복원하고 공백 없이 운영 인수",
        "목표 수립 검증 단계 분리·반려 플로우 설계·구현, 반복 데이터 업로드 자동화(Python + Selenium)"
      ]
    },
    {
      name: "서울대학교병원 아이아파 개발·운영",
      period: "2023.09 ~ 2024.09 · 2026.06 ~ 진행 중",
      start: 2023.67, end: 2024.67, start2: 2026.42,
      summary: "소아 응급 선별 서비스 (재합류 후 운영 담당)",
      link: { label: "i-apa.net", href: "https://www.i-apa.net" },
      stack: ["Java 11", "Spring", "Oracle", "전자정부프레임워크", "Jeus8", "Docker", "Nginx"],
      details: [
        "위경도 좌표 기반 반경 3km 의료기관 검색 쿼리 작성(카카오 API로 시/군구 동적 반영), 병·의원/약국 공공 데이터 약 10만 건을 서비스 스키마에 맞게 정제·적재, 다국어 처리 표준화",
        "재합류 후 Docker + Nginx 기반 서버 이관을 팀과 함께 수행, 수도권에 한정돼 있던 병원·약국 데이터를 전국으로 넓힐 때 DB 적재 담당"
      ]
    },
    {
      name: "영풍문고 네이버페이 연동",
      period: "2024.08 ~ 2024.12",
      start: 2024.58, end: 2024.92,
      summary: "주문·정산 통합 배치 파이프라인",
      stack: ["Java 17", "Spring Boot", "Oracle", "Jenkins"],
      details: [
        "담당자 공백의 미구현 배치를 인수인계받아 주문 수집 → 결제 검증 → 배송 업데이트 → 클레임 처리로 이어지는 Jenkins Chaining 구조로 완성, 네이버페이 취소/교환/반품 정보를 주기적으로 동기화해 취소 건의 오출고 방지",
        "개발 후반에 추가된 개인정보 암복호화를 Function<T, R> 기반 제네릭 공통 메서드로 통합해 DTO 타입 구분 없이 호출 가능하도록 추상화"
      ]
    },
    {
      name: "크래프톤 견적 사이트",
      period: "2026.04 ~ 2026.05",
      start: 2026.25, end: 2026.42,
      summary: "견적 의뢰·요금 산정 웹",
      stack: ["Next.js"],
      details: [
        "견적 의뢰·요금 산정·관리자 상태 관리·이메일 회신 기능을 설계부터 CRUD까지 단독 구현"
      ]
    }
  ],

  side: [
    {
      name: "harness-kit",
      tagline: "LLM 보조 개발을 위한 검증·추적 하네스",
      href: "https://github.com/JSeungHyun/harness-kit",
      stack: ["Node.js (외부 의존성 0)", "Claude Code 플러그인·룰 레이어"],
      details: [
        "LLM이 '테스트를 돌리지 않고 완료를 보고'하거나 '검증 없이 넘어간 가정이 쌓이는' 문제를 줄이려 직접 설계·구축한 도구 — 실무(APMS 운영 인수)에서 실제 사용",
        "Evidence: 실행 결과 XML의 testcase를 직접 카운트하는 결정적(deterministic) 테스트 검증 — LLM 판단에 기대지 않고 완료 보고 전 검증 게이트 통과를 강제",
        "Graph: 요구사항 용어와 코드 식별자를 양방향으로 연결해 변경 근거·이력을 추적하고 중복 조사를 제거"
      ]
    },
    {
      name: "ChatOps",
      tagline: "다중 서버 환경 실시간 채팅 (동시성·분산)",
      href: "https://github.com/JSeungHyun/Chatops",
      stack: ["Java 17", "Spring Boot", "Redis", "RabbitMQ", "Docker", "Nginx"],
      details: [
        "서버를 2대 이상 띄웠을 때 웹소켓 세션이 인스턴스 간 공유되지 않는 문제를 Redis Pub/Sub 브로드캐스트로 해결",
        "실시간 메시지 전송과 부가 작업(알림 발송·파일 저장 등)을 RabbitMQ로 분리해 비동기 처리"
      ]
    }
  ],

  education: [
    { name: "수원대학교", detail: "소프트웨어학과 학사 · 학점 4.22 / 4.5", period: "2017.03 ~ 2023.08" },
    { name: "코드스테이츠", detail: "Back-end 부트캠프 수료", period: "2022.12 ~ 2023.06" }
  ],
  certs: [
    { name: "SQLD (SQL 개발자)", org: "한국데이터산업진흥원", period: "2024.06" },
    { name: "정보처리기사", org: "한국산업인력공단", period: "2022.06" }
  ]
};

// 시안 공용 헬퍼
window.h = function (s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
};
// 백틱 없이 코드 조각(/*+ MATERIALIZE */, OR, EXISTS, Function<T, R>)을 <code>로 감싼다
window.codeify = function (s) {
  return h(s).replace(/(\/\*\+ MATERIALIZE \*\/|Function&lt;T, R&gt;|\bEXISTS\b|\bOR\b(?=로))/g, "<code>$1</code>");
};
