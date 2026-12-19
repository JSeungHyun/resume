// 이력서 내용은 이 파일 하나에만 둔다. 문구는 PDF 이력서 원문 그대로 — 화면용으로 새 문장을 만들지 않는다.
// 화면은 assets/js/main.js가 이 데이터를 읽어 그린다.
// 전화번호는 공개 페이지에 넣지 않았다.
window.RESUME = {
  name: "정승현",
  role: "백엔드 개발자",
  headline: "실행계획으로 성능을 바꾸는 3년차 자바 백엔드 개발자",
  intro: [
    "좋아졌다는 감이 아니라 측정으로 확인하며 일합니다.",
    "실행계획을 분석해 12.5초 조회를 0.04초로 줄였고, 개선 근거를 문서로 만들어 운영 반영까지 이끌었습니다.",
    "기술 도입 역시 혼자 결정하지 않고 사전 검증한 결과를 팀과 논의해 채택합니다."
  ],
  // 이름 아래 한 줄 요약 (경력·자격). 자격증은 취득한 것만 적는다.
  profile: [
    { label: "경력", value: "위버로프트(주) · 2023.09 ~ 재직 중" },
    { label: "자격", value: "정보처리기사 · 빅데이터분석기사" }
  ],

  contacts: [
    { label: "Email", value: "net1645@gmail.com", href: "mailto:net1645@gmail.com" },
    { label: "GitHub", value: "https://github.com/JSeungHyun", href: "https://github.com/JSeungHyun" },
    { label: "Blog", value: "https://velog.io/@seung0_o/", href: "https://velog.io/@seung0_o/" }
  ],

  // Core Competencies
  competencies: [
    {
      title: "실행계획 기반의 데이터베이스 튜닝",
      desc: "인덱스 컬럼 함수로 인한 Full Scan을 조건식 우변 가공으로 재작성하고, 반복 참조되는 서브쿼리를 CTE로 분리하면서 MATERIALIZE 힌트로 한 번만 읽게 개선(약 100만 건 조회 12.5s → 0.04s, 약 300배 / Logical Reads 1,500,000 → 1,500), 다중 OR 조건을 EXISTS로 전환(약 3배). 서로 다른 운영 시스템 2곳에 반영"
    },
    {
      title: "변경 비용을 줄이는 리팩토링",
      desc: "팝업 처리의 if-else 약 30개를 Factory + Strategy 패턴으로 재설계해 신규 타입을 클래스 1개 추가로 확장 가능하게 개선, Controller·JSP에 산재하던 권한 체크(입력 요소 30개)를 6개 기능 영역으로 일원화"
    },
    {
      title: "LLM 애플리케이션 개발",
      desc: "사내 AI 제품에 LLM을 연동해 상품 페이지를 크롤링·추출하는 기능을 개발, 추론 전용 서버를 MSA로 분리하고 LangChain 추상화 레이어로 모델 교체에 대비 (GEO 스튜디오)"
    }
  ],

  // Tech Stack
  stack: [
    { cat: "언어·프레임워크", items: ["Java 11/17/21", "Spring Boot", "Spring MVC", "MyBatis", "JPA/Hibernate", "QueryDSL"] },
    { cat: "DB·인프라", items: ["Oracle", "PostgreSQL", "Redis", "Docker", "Nginx", "Jenkins", "Git", "AWS(EC2/S3)"] },
    { cat: "AI·기타", items: ["Python/FastAPI", "LangChain", "Azure OpenAI", "Node.js", "React/Next.js", "Claude Code (AI 보조 개발)"] }
  ],

  // 메인 화면 맨 위 강조 수치 (화면 전용, 인쇄에는 안 나옴). 숫자는 이력서 본문에 있는 값만 쓴다.
  highlight: {
    caption: "아모레퍼시픽 내부통제시스템 · 쿼리 튜닝",
    detail: "rms",
    rows: [
      { label: "수행 시간", bars: [{ k: "전", v: "12.5s", w: 100 }, { k: "후", v: "0.04s", w: 0.32, hi: true }] },
      { label: "Logical Reads", bars: [{ k: "전", v: "1,500,000", w: 100 }, { k: "후", v: "1,500", w: 0.1, hi: true }] }
    ]
  },

  // Work Experience
  company: {
    name: "위버로프트(주)",
    title: "백엔드 개발자 (대리)",
    period: "2023.09 ~ 재직 중",
    desc: "아모레퍼시픽 사내 시스템을 중심으로 여러 백엔드 시스템을 병행 개발·운영했습니다. 한 고객사의 다수 시스템을 깊게 맡아 도메인 이해를 쌓아 왔습니다."
  },

  // ★ 대표 프로젝트 — items 한 항목이 번호 붙은 성과 하나
  featured: [
    {
      name: "아모레퍼시픽 내부통제시스템",
      detail: "rms",
      period: "2025.09 ~ 진행 중",
      summary: "해외법인 포함 전 임직원 대상 내부통제·소명 관리",
      role: "Java 백엔드 담당 및 다국어 고도화",
      stack: ["Java", "Spring", "MyBatis", "Oracle"],
      items: [
        {
          title: "쿼리 튜닝 12.5초 → 0.04초 (약 300배), 운영 반영",
          details: [
            "약 100만 건 규모의 SAP 연동 데이터를 조회하는 현황 페이지의 지연을 실행계획으로 추적 → 인덱스 컬럼에 함수가 걸려 Full Scan이 발생하던 것을 확인 → 함수 기반 인덱스를 새로 만드는 대신 조건식을 우변 가공으로 재작성해 Index Range Scan으로 전환",
            "반복 참조되는 서브쿼리를 /*+ MATERIALIZE */ 힌트로 임시 테이블화해 Logical Reads 1,500,000 → 1,500. 개선 근거를 실행계획과 함께 문서로 정리해 팀에 공유·운영 반영"
          ],
          link: { label: "정리 글", href: "https://velog.io/@seung0_o/Oracle-CTE와-MATERIALIZE-힌트로-쿼리-성능-개선하기" }
        },
        {
          title: "소명 프로세스 및 글로벌 다국어 체계 정상화",
          details: [
            "정책과 다르게 동작하던 소명 상태 관리 로직의 결함을 바로잡아 소명 데이터가 후속 결재 단계로 제대로 넘어가도록 수정",
            "사용자 언어 설정에 따른 UI 메시지와 국가별(KR/EN/JP/CN) 메일 템플릿 연동 모듈 개선"
          ]
        }
      ]
    },
    {
      name: "아모레퍼시픽 예산관리시스템",
      period: "2024.12 ~ 2026.07",
      summary: "전사 예산 배정·계약·결재 통합 관리 서비스",
      role: "Java 백엔드 개발 및 운영",
      stack: ["Java 17", "Spring Boot", "MyBatis", "PostgreSQL", "Jenkins", "JSP"],
      items: [
        {
          title: "예산 상세 검색 쿼리 튜닝 (응답속도 약 3배)",
          details: [
            "단일 키워드를 14개 컬럼과 OR로 비교하느라 매번 Full Table Scan이 걸리던 병목을, 조건이 맞으면 바로 빠져나오는 EXISTS 서브쿼리로 재작성해 실행계획을 Index Range Scan으로 전환"
          ]
        },
        {
          title: "공통 팝업 리팩토링: if-else 약 30개를 전략 객체 10개로 분리",
          details: [
            "팝업 타입을 추가할 때마다 요청 구성·서비스 호출·View 반환 세 곳을 모두 고쳐야 하던 구조를 Factory 분기 + 전략 객체 10개로 분리 → 신규 타입은 전략 클래스 1개 추가로 확장, 컨트롤러 단순화"
          ]
        },
        {
          title: "화면 권한 체크 일원화 (입력 요소 30개 → 6개 기능 영역)",
          details: [
            "Controller와 JSP 양쪽에 산재한 권한 체크 로직을 6개 기능 영역으로 공통화, 서버에서 Boolean으로 내려 프론트는 값만 확인하도록 단순화"
          ]
        },
        {
          title: "예산 마감 데이터 정합성 관리",
          details: [
            "원천 데이터 보존을 위해 인터페이스(IF) 레이어를 분리하고 매핑 로직을 정비해 결재 마감 데이터 누락 방지"
          ]
        }
      ]
    },
    {
      name: "아모레퍼시픽 GEO 스튜디오",
      detail: "geo",
      period: "2026.01 ~ 2026.06",
      summary: "AI 검색 최적화용 상품 구조화 데이터·FAQ 생성",
      role: "Maker 백엔드·AI 로직 개발",
      stack: ["Python/FastAPI", "LangChain", "Azure OpenAI", "Java 21", "Spring Boot", "React"],
      items: [
        {
          title: "LLM 추론 서버를 MSA로 분리 + 비동기 오케스트레이션",
          details: [
            "크롤링·LLM 추론 부하를 메인 시스템과 분리하려 전담 Python(FastAPI) 추론 서버를 분리, 추론 서버 내부에서 필요한 여러 LLM 호출을 비동기로 동시 실행(gather)해 전체 호출 지연을 단축 (상품 페이지를 크롤링해 schema.org JSON-LD를 생성하는 \"Maker\"의 추론 백엔드)"
          ]
        },
        {
          title: "LLM 출력 검증 설계",
          details: [
            "LLM 응답을 바로 확정하지 않고 사용자 검수 단계를 둬 검증되지 않은 출력이 반영되지 않도록 설계. 채택 모델이 미확정인 상황이라 기본 GPT SDK 대신 LangChain 추상화 레이어 도입을 제안"
          ]
        }
      ]
    },
    {
      name: "아모레퍼시픽 AI HUB",
      period: "2025.07 ~ 2026.08",
      summary: "사내 AI 프롬프트 허브 & 콘텐츠 생성 시스템",
      role: "Java 백엔드 개발 및 운영",
      stack: ["Java 21", "Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "Redis", "React"],
      items: [
        {
          title: "화면 구성 DB화 및 컴포넌트 관리 API 개발",
          details: [
            "하드코딩돼 있던 배너·키비주얼·프롬프트 영역을 DB 기반 설정으로 구현해, 코드 수정·배포 없이 관리자 페이지에서 레이아웃을 바꿀 수 있게 전환 + 노출 제어 CRUD API 개발"
          ]
        }
      ]
    }
  ],

  // 그 외 수행 프로젝트
  others: [
    {
      name: "아모레퍼시픽 조직평가시스템(APMS) 운영",
      period: "2026.03 ~ 진행 중",
      summary: "조직 평가·목표 수립 시스템",
      stack: ["Spring", "PostgreSQL", "MyBatis", "SAP 연동"],
      details: [
        "전임자 퇴사로 인수인계와 문서가 충분치 않아 시스템 파악이 어려운 상태에서, 직접 만든 harness-kit의 Graph로 Git 이력과 업무 맥락을 요구사항과 코드에 연결해 배경지식을 빠르게 복원하고 공백 없이 운영 인수",
        "목표 수립 검증 단계 분리·반려 플로우 설계·구현, 반복 데이터 업로드 자동화(Python + Selenium)"
      ]
    },
    {
      name: "서울대학교병원 아이아파 개발·운영",
      detail: "pdem",
      period: "2023.09 ~ 2024.09 · 2026.06 ~ 진행 중 (재합류 후 운영 담당)",
      summary: "소아 응급 선별 서비스",
      link: "https://www.i-apa.net",
      stack: ["Java 17", "Spring Boot", "전자정부프레임워크", "Oracle", "Docker", "Nginx"],
      details: [
        "위경도 좌표 기반 반경 3km 의료기관 검색 쿼리 작성(카카오 API로 시/군구 동적 반영), 병·의원/약국 공공 데이터 약 10만 건을 서비스 스키마에 맞게 정제·적재, 다국어 처리 표준화",
        "재합류 후 Docker + Nginx 기반 서버 이관을 팀과 함께 수행, 수도권에 한정돼 있던 병원·약국 데이터를 전국으로 넓힐 때 DB 적재 담당"
      ]
    },
    {
      name: "영풍문고 네이버페이 연동",
      period: "2024.08 ~ 2024.12",
      summary: "주문·정산 통합 배치 파이프라인",
      stack: ["Java 17", "Spring Boot", "Oracle", "Jenkins"],
      details: [
        "담당자 공백의 미구현 배치를 인수인계받아 주문 수집 → 결제 검증 → 배송 업데이트 → 클레임 처리로 이어지는 Jenkins Chaining 구조로 완성, 네이버페이 취소/교환/반품 정보를 주기적으로 동기화해 취소 건의 오출고 방지",
        "개발 후반에 추가된 개인정보 암복호화를 Function<T, R> 기반 제네릭 공통 메서드로 통합해 DTO 타입 구분 없이 호출 가능하도록 추상화"
      ]
    },
    {
      name: "크래프톤 견적 사이트",
      period: "2026.02 ~ 2026.04",
      stack: ["Next.js"],
      details: [
        "견적 의뢰·요금 산정·관리자 상태 관리·이메일 회신 기능을 설계부터 CRUD까지 단독 구현"
      ]
    }
  ],

  // Side Projects: 제목은 name 옆에 tagline이 작은 글씨로 붙는다
  side: [
    {
      name: "concurrency-lab",
      tagline: "선착순 쿠폰 발급의 동시성 제어 방식 비교 실험",
      href: "https://github.com/JSeungHyun/concurrency-lab",
      stack: ["Java 21", "Spring Boot", "MySQL", "Redis", "RabbitMQ", "k6", "Docker"],
      details: [
        "같은 발급 API에 비관적·낙관적 락, 조건부 UPDATE, Redis Lua, 재고 분할, 메시지 큐 등 11가지 방식을 바꿔 가며 k6로 부하를 걸어 정합성과 처리량을 비교 (조건마다 3회 측정한 중앙값)",
        "재고가 충분할 때 락 방식을 바꿔도 초당 약 80건을 넘지 못하는 원인이 COMMIT의 디스크 기록 대기(트랜잭션 시간의 약 89%)임을 확인. 재고를 여러 행으로 나누면 초당 약 280건, DB 기록을 메시지 큐로 넘기면 약 3,100건",
        "응답은 성공인데 DB에 기록이 없는 경우를 컨테이너 강제 종료 실험으로 재현(성공 응답의 최대 약 7%). DB에 기록한 뒤 처리 완료를 알리도록 바꿔 12회 실험 모두 누락 0건"
      ],
      link: { label: "정리 글", href: "https://velog.io/@seung0_o/동시성-테스트-레디스-비관적-낙관적-LOCK-등-방법별-비교" }
    },
    {
      name: "harness-kit",
      detail: "harness",
      tagline: "AI 코딩 도구의 작업을 검증하고 기록하는 도구",
      href: "https://github.com/JSeungHyun/harness-kit",
      stack: ["Node.js (외부 의존성 0)", "Claude Code 훅·스킬"],
      details: [
        "AI 코딩 도구가 \"테스트 통과\"라고 보고해도 그대로 믿지 않고, 이번 실행이 만든 테스트 결과 파일을 도구가 직접 세어 완료를 판정 (실행된 테스트가 0개면 실패)",
        "업무 용어와 코드 위치를 이어서 기록해 두고 관련 질문에만 꺼내 쓰게 함. 질문 20건으로 켰을 때와 껐을 때를 비교해 도구 호출 7.5회 → 4.5회, 걸린 시간 81.4초 → 60.8초 (정확도는 비슷, 비용은 줄지 않음)",
        "구현 뒤 검증과 코드 리뷰, 과설계 리뷰를 마쳐야 작업이 끝나도록 훅으로 강제. 효과가 확인되지 않은 규칙은 측정 후 걷어 냄(규칙 문서 68% 축소). 실무(APMS 운영 인수)에 사용"
      ]
    }
  ],

  // Education & Certifications — 한 줄씩, name은 굵게
  education: [
    { name: "수원대학교", text: "소프트웨어학과 학사 (2017.03 ~ 2023.08, 학점 4.22 / 4.5)" },
    { name: "코드스테이츠", text: "Back-end 부트캠프 수료 (2022.12 ~ 2023.06)" },
    { name: "빅데이터분석기사", text: "- 한국데이터산업진흥원 (2026.12)" },
    { name: "SQLD (SQL 개발자)", text: "- 한국데이터산업진흥원 (2024.06)" },
    { name: "정보처리기사", text: "- 한국산업인력공단 (2022.06)" }
  ]
};

// 공용 헬퍼
window.h = function (s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
};
// PDF에서 코드 서식이던 부분(/*+ MATERIALIZE */, OR, EXISTS, Function<T, R>)을 <code>로, **굵게**를 <b>로
window.codeify = function (s) {
  return h(s)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(\/\*\+ MATERIALIZE \*\/|Function&lt;T, R&gt;|\bEXISTS\b(?= 서브쿼리)|\bOR\b(?=로))/g, "<code>$1</code>");
};
