// script.js - Interactive Engine for webizsmart Biography Platform

// ==========================================
// 1. Core Repositories Data (All 40 Projects)
// ==========================================
const reposData = [
    {
        name: "thecheat",
        displayName: "SafeDeal (thecheat)",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "중고거래 사기 예방 및 대처 통합 플랫폼. 사기 내역 실시간 조회, 대처 가이드, 안전거래 팁 및 피해 방지 체크리스트를 일목요연하게 제공합니다.",
        stars: 94,
        forks: 24,
        isFeatured: true,
        futureFeatures: [
            "실시간 AI 기반 중고 물품 이미지 사기 및 허위 매물 분석 기능 추가",
            "블록체인 분산 신원인증(DID) 기술을 연합하여 안심 거래 실명 인증제 탑재",
            "피해 신고 절차를 간소화하는 경찰청 사이버안전국 원클릭 연동 및 자동 서식 작성"
        ]
    },
    {
        name: "opendid",
        displayName: "OpenDID",
        category: "ai",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "오픈 소스 기반의 분산 신원인증(DID, Decentalized Identifier) 프로토타입 및 디지털 신분증 발급/검증 간이 시뮬레이션 시스템입니다.",
        stars: 76,
        forks: 15,
        isFeatured: true,
        futureFeatures: [
            "W3C DID 표준 명세에 맞춘 암호학적 디지털 키 페어 생성 기능 확장",
            "생체 인증(FIDO) API 연계를 통한 모바일 2차 간편 인증 기능 추가",
            "영지식 증명(Zero-Knowledge Proofs)을 응용한 선택적 신원 정보 노출 제어"
        ]
    },
    {
        name: "k-seodang",
        displayName: "K-Seodang (k-seodang)",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "온고지신의 지혜로 여는 AI 시대의 인성 르네상스 플랫폼. 전통 서당의 훈장님 역할과 인성 인문학 사상을 현대 에듀테크와 결합한 하이브리드 학습 솔루션입니다.",
        stars: 82,
        forks: 19,
        isFeatured: true,
        futureFeatures: [
            "AI 훈장님의 실시간 챗봇 기능 고도화 (인공지능 도덕 감정 교정 서비스)",
            "스마트 캘리그래피 기능 도입을 통한 서예 및 동양화 브라우저 캔버스 실전 체험",
            "학생 수준별 명심보감 및 논어 명언 일일 인성 퀴즈 및 오프라인 상장 출력 연계"
        ]
    },
    {
        name: "metome",
        displayName: "Metome (metome)",
        category: "lifestyle",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "나에게서 나를 보낸다. 바쁜 현대인들을 위해 아날로그 감성을 간직한 느린 힐링 편지 배달 서비스 및 성찰 일기 플랫폼입니다.",
        stars: 65,
        forks: 8,
        isFeatured: true,
        futureFeatures: [
            "감정 분석 자연어 처리(NLP)를 적용한 오늘의 일기 맞춤 힐링 일러스트 매칭",
            "지정한 미래의 나에게 이메일 및 모바일 알림으로 예약 배송하는 타임캡슐 편지 편제",
            "마음 안정을 돕는 바이노럴 비트(Binaural Beats) 자연음 ASMR 백그라운드 믹스 지원"
        ]
    },
    {
        name: "aiseniar",
        displayName: "AI Seniar (aiseniar)",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "시니어 실버 세대를 위한 맞춤형 AI 인지 능력 훈련 및 치매 자가 진단, 맞춤형 헬스케어 가이드 시스템입니다.",
        stars: 88,
        forks: 21,
        isFeatured: true,
        futureFeatures: [
            "치매 조기 예측을 위한 인공지능 기반 음성 인지 상태 발화 분석 모델 적용",
            "어르신들을 위한 100% 한글 및 돋보기 폰트 UI 설계 및 친화적 음성 낭독(TTS) 지원",
            "보호자와의 실시간 통화 연동 및 치매 위험 행동 탐지 시 비상 위치 SMS 전송 시스템"
        ]
    },
    {
        name: "aitutor",
        displayName: "AI Tutor (aitutor)",
        category: "ai",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "33333 포트폴리오의 일환으로 제작된 ChatGPT API 연계 1:1 개인 맞춤형 인공지능 과외 선생님이자 실시간 튜터 에디터입니다.",
        stars: 79,
        forks: 14,
        isFeatured: true,
        futureFeatures: [
            "수학 공식 및 복잡한 물리 그래프 실시간 대화형 드로잉 캔버스 공유",
            "외국어 발음 교정용 AI 발화 발음 정확도 실시간 피드백 및 음성 인식(STT) 결합",
            "초·중·고 교육과정 학년별 기출 문제 데이터베이스 연동 및 취약 파트 오답노트 자동화"
        ]
    },
    {
        name: "wooriai",
        displayName: "WooriAI (wooriai)",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "영유아 성장 발달 진단 및 행동 교정 조언을 제공하는 인공지능 놀이 추천 및 자녀 케어 상담 플랫폼입니다.",
        stars: 72,
        forks: 11,
        isFeatured: true,
        futureFeatures: [
            "아동 발달 가이드(K-DST) 기반 월령별 모바일 셀프 진단 및 시각화 리포트",
            "육아 고민 맞춤형 심리 치료 사운드 및 아이를 달래주는 테라피 사운드 뱅크",
            "인공지능 기반 식단 추천 및 유아 알레르기 물질 사진 자동 필터링 기능"
        ]
    },
    {
        name: "aipilot2",
        displayName: "AI Pilot v2",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "인공지능 기반의 자율 비행 파일럿 시뮬레이터 및 3D 경로 탐색 시각화 웹 플랫폼 두 번째 에디션입니다.",
        stars: 58,
        forks: 9,
        isFeatured: false,
        futureFeatures: [
            "WebGL/Three.js 기반의 실시간 3D 기류 변화 비행 물리 시뮬레이션 확장",
            "최단 연료 경로 설정을 위한 A* 알고리즘 및 유전 알고리즘 가중치 시각적 조율",
            "사용자 커스텀 장애물 및 풍속 벡터 실시간 가변 대시보드 추가"
        ]
    },
    {
        name: "vcoding",
        displayName: "V-Coding (vcoding)",
        category: "core",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "웹 브라우저에서 곧바로 실행할 수 있는 비주얼 코딩 교육 시스템 및 블록 조립 코딩 에뮬레이션 엔진입니다.",
        stars: 64,
        forks: 13,
        isFeatured: false,
        futureFeatures: [
            "조립된 블록을 Python/JavaScript 실시간 코드 텍스트로 상호 변환하는 양방향 컴파일러",
            "스마트 코딩 입문용 간이 게임 아케이드(캐릭터 이동, 미로 탈출) 그래픽 캔버스 연계",
            "교사 관리 모드 추가를 통한 실시간 학생 과제 검사 및 진도 확인 관리 대시보드"
        ]
    },
    {
        name: "homeauto",
        displayName: "HomeAuto (homeauto)",
        category: "core",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "IoT 홈 네트워크 스마트 가전 기기를 실시간 모니터링하고 가상으로 온습도 및 조명을 원격 제어하는 대시보드 인터페이스입니다.",
        stars: 56,
        forks: 10,
        isFeatured: false,
        futureFeatures: [
            "Zigbee 및 MQTT 통신 프로토콜을 모방한 가상 웹 소켓 센서 데이터 스트리밍 구현",
            "주변 날씨 API 및 실내 공기 상태 데이터를 분석한 최적 냉난방 에너지 절약 시나리오 자동 연동",
            "시각 장애인을 위한 음성 홈 컨트롤 비서 스피커 컴포넌트 목업 추가"
        ]
    },
    {
        name: "aicurriculum",
        displayName: "AI Curriculum",
        category: "ai",
        tech: ["TypeScript", "CSS", "HTML"],
        primaryLang: "TypeScript",
        desc: "인공지능 분야의 핵심 스킬 로드맵과 수준별 교육 커리큘럼을 실시간으로 커스터마이징하고 생성해주는 마스터 플래너 도구입니다.",
        stars: 68,
        forks: 12,
        isFeatured: false,
        futureFeatures: [
            "사용자의 이력서 텍스트를 읽어 취약점을 AI가 진단하고 즉시 보완 교과과정을 추천하는 로직",
            "오픈소스 강좌(Coursera, YouTube) 자동 크롤링 및 다이렉트 추천 링크 매칭",
            "학습 진행률에 따른 게이미피케이션(배지 획득, 주간 챌린지) 요소 추가"
        ]
    },
    {
        name: "syhcoach",
        displayName: "SYH Coach (syhcoach)",
        category: "business",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "프리미엄 1:1 라이프 코칭 및 커리어 멘토링 매칭 서비스를 제공하는 감각적이고 반응성이 높은 비즈니스 랜딩페이지입니다.",
        stars: 48,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "코칭 세션 실시간 캘린더 예약 연동 및 코치 프로필 상세 매칭 필터 엔진",
            "고객 성향 자가 진단 간이 MBTI 스타일 설문 조사지 컴포넌트 탑재",
            "코칭 완료 후 모바일 영수증 및 만족도 평가 평점 인터페이스 구현"
        ]
    },
    {
        name: "livewithesg",
        displayName: "LiveWithESG",
        category: "business",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "기업 및 개인의 일상 속 친환경, 사회적 책임, 투명 경영(ESG) 지수를 쉽게 체크하고 실천 방안을 제시하는 지표 공유 플랫폼입니다.",
        stars: 52,
        forks: 6,
        isFeatured: false,
        futureFeatures: [
            "개인 탄소 발자국 계산 시뮬레이터 및 전기/수도 고지서 OCR 자동 업로드 기능",
            "친환경 행동 실천 인증 사진을 업로드하고 에코 포인트를 획득하는 커뮤니티 SNS 피드",
            "중소기업 맞춤형 자가 간이 ESG 평가 진단 리포트 PDF 다운로드 모듈"
        ]
    },
    {
        name: "kdrama",
        displayName: "K-Drama Zone",
        category: "lifestyle",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "글로벌 K-컬처 팬들을 위한 인기 드라마 랭킹, 명대사 수집, 국내 실제 촬영지 여행 투어 동선 안내 가이드 사이트입니다.",
        stars: 49,
        forks: 5,
        isFeatured: false,
        futureFeatures: [
            "카카오맵/구글맵 Open API 연계를 통한 실시간 드라마 촬영지 로드뷰 및 맛집 경로 탐색",
            "드라마 명대사 음성 듣기 기능 및 한글 공부를 돕는 간이 자막 번역 컴포넌트",
            "글로벌 팬들과 소통할 수 있는 실시간 번역 다국어 자유 게시판 기능 연동"
        ]
    },
    {
        name: "sapeong",
        displayName: "Sapeong Fashion",
        category: "lifestyle",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "유니크하고 트렌디한 사푀르(Sapeur) 스타일의 패션 매거진이자 아방가르드 의류 트렌드 비주얼 기획 템플릿입니다.",
        stars: 43,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "AI 스타일리스트를 적용한 사용자 체형 및 취향별 코디네이트 자동 제안 카드",
            "3D 의류 가상 피팅 룸(Virtual Fitting Room) 프로토타입 구현",
            "인스타그램 패션 태그 실시간 연동 크롤링 그리드 뷰 탑재"
        ]
    },
    {
        name: "frs_co",
        displayName: "FRS Corporation",
        category: "business",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "글로벌 비즈니스 무역 및 친환경 물류 인프라를 소개하는 기업 공식 글로벌 지향 포털 서비스입니다.",
        stars: 45,
        forks: 5,
        isFeatured: false,
        futureFeatures: [
            "글로벌 바이어들을 위한 다국어(영어, 중국어, 일본어) 다이내믹 원클릭 로컬라이징",
            "실시간 환율 및 해상 물류 선박 배송 위치 가상 트래킹 대시보드 API 연동",
            "비즈니스 파트너사 전용 문의(RFQ) 실시간 이메일 발송 자동 폼 고도화"
        ]
    },
    {
        name: "portfolio",
        displayName: "Portfolio Space",
        category: "core",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "웹 개발자와 디자이너를 위해 현대적인 글래스모피즘 및 네온 디자인을 차용한 감각적인 포트폴리오 웹 레이아웃 저장소입니다.",
        stars: 55,
        forks: 8,
        isFeatured: false,
        futureFeatures: [
            "원클릭 테마 에디터 탑재로 다양한 색조 조합 실시간 생성 및 CSS 파일 익스포트",
            "Lottie 애니메이션 플러그인을 활용한 스크롤 연동 역동적 트랜지션 빌드",
            "방문자 통계를 시각화하는 간단한 웹 분석용 차트 위젯 포함"
        ]
    },
    {
        name: "snol",
        displayName: "SNOL Learning",
        category: "core",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "실시간 소셜 네트워크 기능과 개방형 지식 러닝(Social Network & Open Learning) 시스템을 결합한 커뮤니티 교육 엔진입니다.",
        stars: 50,
        forks: 7,
        isFeatured: false,
        futureFeatures: [
            "실시간 동시 문서 편집 및 마인드맵 공동 작성 보드 컴포넌트",
            "P2P 방식의 간이 비디오 오디오 WebRTC 그룹 스터디룸 프로토타입 개설",
            "학생들의 질의응답을 카테고리별로 구조화하는 트리형 스레드 게시판 연계"
        ]
    },
    {
        name: "carreer",
        displayName: "Career Builder",
        category: "core",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "커리어 빌더와 이력서 레이아웃을 제공하여, 프로페셔널한 취업 준비생의 경력 사항을 매끄럽게 정리해주는 스타일 시트 시스템입니다.",
        stars: 42,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "경력 데이터를 입력하면 템플릿에 맞춤형으로 렌더링해주는 간이 WYSIWYG 편집기",
            "인쇄용 규격(A4)에 흐트러짐 없이 딱 맞도록 설정된 Print 전용 CSS 최적화 튜닝",
            "포트폴리오 파일 및 자격증 첨부 증명서의 타임라인 자동 리스트업 UI"
        ]
    },
    {
        name: "masterclass",
        displayName: "Master Class",
        category: "ai",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "온라인 스마트 직무 강의 및 명인들의 마스터클래스 동영상 교육 아카이브를 제공하는 멀티미디어 인터페이스입니다.",
        stars: 44,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "실시간 비디오 플레이어 내부에 타임스탬프 기반 노트를 메모하고 즉시 이동하는 기능",
            "강의 완강률에 따른 입체적인 마스터 수료증 생성 및 소셜 미디어 즉시 공유 기능",
            "자막 자동 동기화 기능 및 0.5~2.0배속 변속 재생 제어 패널 최적화"
        ]
    },
    {
        name: "aipilot1",
        displayName: "AI Pilot v1",
        category: "ai",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "인공지능 자율 비행의 원리를 시뮬레이션하고 비행 기체 상태를 2D 캔버스로 나타내는 기초 교육용 프로토타입입니다.",
        stars: 38,
        forks: 2,
        isFeatured: false,
        futureFeatures: [
            "중력, 양력, 항력, 추력 4대 비행 물리 역학의 상호작용 슬라이더 간이 튜너 추가",
            "가상 계기판(Glass Cockpit) 목업 UI를 이용한 실시간 고도 속도 게이지 반응 연동",
            "HTML5 Canvas 애니메이션 가속 최적화를 통한 60FPS 무손실 궤적 렌더링"
        ]
    },
    {
        name: "youbiz",
        displayName: "YouBiz Platform",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "1인 창업가 및 유튜버, 크리에이터를 타깃으로 비즈니스 광고 수익과 콘텐츠 지표를 종합 분석해주는 스마트 도구입니다.",
        stars: 47,
        forks: 6,
        isFeatured: false,
        futureFeatures: [
            "유튜브 채널 API 및 네이버 블로그 조회수를 연동한 통합 통합 크리에이터 수익 시뮬레이터",
            "비즈니스 광고 단가 자동 비교 분석 및 예상 스폰서십 제안서 PDF 자동 메일 빌더",
            "크리에이터 전용 간이 전자세금계산서 및 소득 간편 기입장 기능 추가"
        ]
    },
    {
        name: "att",
        displayName: "ATT Work",
        category: "core",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "기업 내부 근태 관리(Attendance Tracker) 및 직원 스케줄, 연차 관리를 위한 간결하고 직관적인 스마트 오피스 캘린더 시스템입니다.",
        stars: 41,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "출퇴근 IP 및 실시간 GPS 반경 정보를 매치한 안심 출퇴근 찍기 시스템 목업",
            "연차 및 반차 신청 프로세스 자동 결재 플로우 및 메신저 연계 알림 메일 발송",
            "초과 근무 시간 자동 합산 및 급여 연동 모듈 시뮬레이션 인터페이스"
        ]
    },
    {
        name: "wooriai2",
        displayName: "WooriAI v2",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "인공지능 아동 심리 분석 및 행동 발달 가이드를 한 단계 업그레이드한 대화형 케어 시스템의 두 번째 에디션입니다.",
        stars: 53,
        forks: 6,
        isFeatured: false,
        futureFeatures: [
            "아이의 그림 치료 진단을 돕는 드로잉 분석 AI 모델(그림 객체 인식 API) 목업 적용",
            "아동 언어 지연 상태를 감별하기 위한 실시간 옹알이 발화 음향 주파수 시청각 스펙트럼 시각화",
            "부모 심리 케어를 위한 동행 육아 캘린더 및 주간 AI 처방 조언 알림 봇 연계"
        ]
    },
    {
        name: "ai50",
        displayName: "AI 50 Plus",
        category: "ai",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "50대 이상 시니어 세대를 위해 실생활 맞춤 인공지능 도구(KTX 예매, 스마트폰 뱅킹, ChatGPT 질문법)를 눈이 편안하게 알려주는 디지털 전환 포털입니다.",
        stars: 61,
        forks: 9,
        isFeatured: false,
        futureFeatures: [
            "가상 스마트 무인 키오스크(카페, 패스트푸드, 기차 예매) 터치 체험 교육용 시뮬레이션 탑재",
            "원격 화상 교육 연결 기능 및 음성 검색 전용 시니어 네비게이션 서비스",
            "화면 전체 확대(줌인), 고대비 다크 모드 등 시니어 접근성 표준(A11Y) 2.0 완벽 적용"
        ]
    },
    {
        name: "aminofit",
        displayName: "AminoFit Care",
        category: "lifestyle",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "개인별 필요한 단백질 및 필수 아미노산 요구량을 산출하고, 헬스 트레이닝 식단을 체크해주는 다이어트 영양 섭취 트래커입니다.",
        stars: 46,
        forks: 5,
        isFeatured: false,
        futureFeatures: [
            "식사 사진 한 장으로 AI가 즉시 음식 칼로리와 탄단지 영양 비율을 인식하는 이미지 분석 인터페이스",
            "나이, 몸무게, 활동량에 기반한 맞춤 피트니스 주간 루틴 자동 플래닝 캘린더",
            "웨어러블 스마트 밴드(삼성 헬스/애플 헬스) 걸음수 및 칼로리 연동 모듈 프로토타입"
        ]
    },
    {
        name: "tagflow",
        displayName: "TagFlow",
        category: "core",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "해시태그 기반으로 정보를 탐색하고 스크롤 및 마우스 움직임에 반응해 물결치며 뻗어나가는 데이터 태그 플로우 스타일 시트입니다.",
        stars: 39,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "물리 연산 라이브러리(Matter.js) 연동을 통한 태그 구슬들이 화면에서 부딪히는 실시간 중력 효과",
            "동적 마인드맵 데이터와 실시간 태그 노드 연합 그래프 데이터베이스 시각화",
            "모바일 터치 스와이프를 지원하는 3D 가상 회전 태그 클라우드 컴포넌트"
        ]
    },
    {
        name: "kch2",
        displayName: "KCH2 Portal",
        category: "lifestyle",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "낭만이 가득한 춘천 강촌의 레저 스포츠(ATV, 카트, 수상레저) 및 명소, 맛집 정보 안내 2번째 개정 포털입니다.",
        stars: 37,
        forks: 2,
        isFeatured: false,
        futureFeatures: [
            "강촌 전용 제휴 상점 실시간 할인 모바일 모바일 바코드 쿠폰 발급 모듈",
            "주말 야간 드론 페스티벌 정보 가상 관람 VR 360 파노라마 이미지 갤러리",
            "강촌역 기준 실시간 버스 및 경춘선 열차 시간표 파싱 데이터 위젯 연동"
        ]
    },
    {
        name: "kangchon",
        displayName: "Kangchon Local",
        category: "lifestyle",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "강촌 로컬 비즈니스 활성화 및 지역 농산물 직거래, 엠티 장소 정보와 추억을 공유하는 커뮤니티 랜딩 페이지입니다.",
        stars: 35,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "대학 MT/워크숍 단체 예약 펜션 실시간 자동 비교 견적 상담 요청 모듈",
            "강촌 로컬 특산품(물레방아 쌀, 옥수수 등) 온라인 안심 결제 장터 템플릿",
            "로컬 방문자들이 직접 등록하는 사진 맛집 방명록 및 스탬프 투어 맵 컴포넌트"
        ]
    },
    {
        name: "aurora",
        displayName: "Aurora Healing",
        category: "lifestyle",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "은은하고 다채로운 극지방 오로라 무드 광원과 마음을 평안하게 해주는 앰비언트 힐링 사운드 테라피 웹페이지입니다.",
        stars: 48,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "CSS Canvas 셰이더(Shader) 그래픽을 활용해 끊임없이 일렁이는 가상 오로라 비주얼라이저 구현",
            "뇌파 동조 힐링 사운드(알파파, 세타파) 및 빗소리, 모닥불 소리 사용자 커스텀 볼륨 볼륨 믹서",
            "수면 유도 전용 스마트 타이머 종료 제어 및 수면 깊이 자가 보고 기록장 기능"
        ]
    },
    {
        name: "meloapp",
        displayName: "MeloApp Gadget",
        category: "lifestyle",
        tech: ["CSS", "HTML", "JavaScript"],
        primaryLang: "CSS",
        desc: "감미로운 멜로디 및 사운드를 모바일 앱 레이아웃으로 감상하고 재생할 수 있는 반응형 가젯 오디오 카드 플레이어입니다.",
        stars: 44,
        forks: 5,
        isFeatured: false,
        futureFeatures: [
            "가상 이퀄라이저 주파수 바 애니메이션 및 앨범 커버 3D LP 회전 효과 구현",
            "사용자가 업로드한 MP3 파일에서 백그라운드 노이즈를 간이 캔슬링해주는 웹 오디오 API 연동",
            "플레이리스트 나만의 태그 생성 및 카카오톡 음원 카드 공유 인터페이스"
        ]
    },
    {
        name: "meloditon",
        displayName: "Meloditon Sound",
        category: "lifestyle",
        tech: ["CSS", "HTML"],
        primaryLang: "CSS",
        desc: "사용자 감정과 기분에 부합하는 작곡 영감 및 미니 피아노 사운드 폰트 연동 피아노 건반 사운드 보드 시스템입니다.",
        stars: 40,
        forks: 2,
        isFeatured: false,
        futureFeatures: [
            "브라우저 키보드(A-S-D-F) 매핑 및 터치 드래그 연주 지원 가상 신디사이저 빌드",
            "인공지능 기반의 코드 진행 자동 추천 가이드라인 팝업",
            "간단한 연주 녹음 및 웹 브라우저 로컬 저장소 즉시 저장 및 WAV/MIDI 파일 다운로드"
        ]
    },
    {
        name: "guesthouse",
        displayName: "Guesthouse Hub",
        category: "lifestyle",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "전국의 개성 넘치는 로컬 게스트하우스 추천과 여행자 네트워킹 및 파티 예약을 매끄럽게 지원하는 원스톱 숙소 플랫폼입니다.",
        stars: 53,
        forks: 7,
        isFeatured: false,
        futureFeatures: [
            "게스트하우스 사장님들을 위한 간편 실시간 방 예약 현황 캘린더 대시보드 어드민 페이지",
            "게하 파티 참석자 전용 실시간 가상 단체 채팅방 오픈(안심 닉네임제)",
            "사용자 후기 평점 분석을 통한 청결도, 친절도, 조식 점수 별점 레이더 차트 시각화"
        ]
    },
    {
        name: "realestate",
        displayName: "RealEstate Map",
        category: "business",
        tech: ["CSS", "HTML", "JavaScript"],
        primaryLang: "CSS",
        desc: "스마트 부동산 매물 정보 검색을 위해 맵 인티그레이션과 상권 분석 차트를 접목한 세련된 모던 부동산 조회 시스템입니다.",
        stars: 51,
        forks: 8,
        isFeatured: false,
        futureFeatures: [
            "실시간 전국 아파트 실거래가 공공 데이터 API 실시간 파싱 그리드 렌더링",
            "지정 지역 반경 500m 이내 지하철역, 편의점, 학군 데이터 수치 시각화 점수표",
            "가상 주택 담보 대출 금리 계산 및 원리금 상환 시뮬레이터 차트 위젯 결합"
        ]
    },
    {
        name: "ai_it",
        displayName: "AI IT Center",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "IT 및 개발 관련 지망생들을 위해 최신 AI 핵심 기술 트렌드를 전달하고 자신의 취업 기술 셋을 자가 진단하는 온라인 진단 사이트입니다.",
        stars: 49,
        forks: 5,
        isFeatured: false,
        futureFeatures: [
            "개발자 포트폴리오를 AI가 자동 텍스트 분석하여 알맞은 IT 직무 및 취약 분야 코칭",
            "실시간 주요 IT 테크 대기업 채용 공고 자동 필터링 및 원클릭 기술 스택 매치율 표시",
            "IT 모의 면접 테스트용 AI 가상 면접관 챗봇 및 답변 퀄리티 실시간 평가 보고서"
        ]
    },
    {
        name: "hfs",
        displayName: "HFS Platform",
        category: "business",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "헬스케어 및 피트니스 스타트업(Health Fitness Startups)들의 투자 유치 및 연합 비즈니스 홍보 허브입니다.",
        stars: 39,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "피트니스 분야 스타트업 특화 공동 마케팅 메일링 발송 및 바이어 뉴스레터 구독 모델",
            "글로벌 헬스케어 투자 벤처캐피털(VC) 네트워킹 문의 게시판 시스템",
            "헬스케어 신기술 데모 영상 및 PPT 사업계획서 뷰어 인터페이스 최적화"
        ]
    },
    {
        name: "dagency",
        displayName: "DAgency Studio",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "스마트 디지털 크리에이티브 에이전시(Digital Agency)의 정교한 포트폴리오 소개 및 프로젝트 맞춤 자동 견적 산출 견적 계산 서비스입니다.",
        stars: 46,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "사용자가 원하는 웹/앱 제작 규모(페이지 수, 기능 복잡도) 선택 시 실시간 가상 견적 자동 룰베이스 계산기",
            "프로젝트 계약 후 실시간 작업 진행 상황을 클라이언트가 로그인하여 시각적으로 확인하는 협업 보드",
            "다양한 디자인 레퍼런스를 카드 정렬 및 필터링하여 에이전시에 간편 디자인 시안 피드백 송부"
        ]
    },
    {
        name: "construct",
        displayName: "Construct Safety",
        category: "business",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "스마트 건설 현장의 안전 수칙 및 실시간 현장 위험 구역 공지, 근로자 교육 가이드를 담은 건설 특화 안전 정보 대시보드입니다.",
        stars: 43,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "현장 CCTV 가상 연동 및 안전모/안전조끼 미착용 여부 AI 객체 감지 모니터링 경보 인터페이스 목업",
            "오늘의 현장 유해 가스 농도 및 실시간 온도, 추락 경고 구역 알람 문자 자동 발송 시스템",
            "현장 근로자 일일 안전 수련 수료 확인 서명 패널 컴포넌트 탑재"
        ]
    },
    {
        name: "1000cha",
        displayName: "1000 Cha Cafe",
        category: "lifestyle",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "1000가지 한국 전통 차(茶)의 효능, 역사, 알맞은 다도 기구와 다기 제조법을 친절하게 소개하는 웰빙 전통 아카이브 플랫폼입니다.",
        stars: 38,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "나의 현재 건강 자가 증상(두통, 피로, 불면증) 체크 시 알맞은 체질별 차 추천 매칭 스마트 엔진",
            "온라인 전통 다도 예절 강좌 VR 투어 및 다기 세트 구매 스토어 템플릿 연동",
            "사용자만의 전통 차 조리법 레시피 등록 및 베스트 차 인플루언서 선정 커뮤니티"
        ]
    },
    {
        name: "vibe",
        displayName: "Vibe Haptic",
        category: "core",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "모바일 웹 브라우저에서 사운드 주파수를 분석하여 가상의 진동 패턴과 감성 테마 그래픽을 연동 렌더링하는 햅틱 가상 실험실입니다.",
        stars: 41,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "모바일 기기의 Vibration API를 활용해 오디오 비트 강도에 따른 실제 햅틱 진동 동기화 제어",
            "스마트 전등(Philips Hue) 스마트 홈 전구 연동 API를 통한 룸 라이팅 컬러 진동 동기화",
            "사용자가 터치 드래그로 그리는 궤적의 굵기 속도에 따른 오색 사운드 신시사이즈 파동 생성"
        ]
    },
    {
        name: "actplatform",
        displayName: "ACT Platform",
        category: "business",
        tech: ["TypeScript", "HTML", "CSS"],
        primaryLang: "TypeScript",
        desc: "역동적이고 효율적인 비즈니스 활동(Activity) 관리 및 통합 협업 워크스페이스 플랫폼입니다.",
        stars: 45,
        forks: 5,
        isFeatured: false,
        futureFeatures: [
            "실시간 칸반 보드 및 팀원 활동 트래킹 알림 시스템 도입",
            "협업 효율성 극대화를 위한 스마트 대시보드 및 리포트 자동 생성 기능",
            "외부 캘린더 및 슬랙(Slack) 워크스페이스 연동 API 추가"
        ]
    },
    {
        name: "airincruit",
        displayName: "Air Incruit",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "스마트하고 신속한 인재 채용을 위한 온라인 채용 지원 관리 및 간이 면접 평가 시스템입니다.",
        stars: 39,
        forks: 3,
        isFeatured: false,
        futureFeatures: [
            "지원자 이력서 PDF 파일 내 주요 경력 키워드 자동 추출 파서 탑재",
            "면접관별 실시간 동시 평가 기록 및 점수 자동 정렬 대시보드 제공",
            "합격/불합격 알림 이메일 및 문자 자동 템플릿 발송 모듈 구현"
        ]
    },
    {
        name: "bizauto",
        displayName: "BizAuto (bizauto)",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "비즈니스 프로세스 자동화(BPA) 및 가상 워크플로우 실행, 실시간 운영 지표 시각화 대시보드입니다.",
        stars: 42,
        forks: 4,
        isFeatured: false,
        futureFeatures: [
            "드래그 앤 드롭 방식의 커스텀 업무 흐름(Workflow) 시각적 빌더 탑재",
            "에러 및 예외 발생 시 실시간 모바일 비상 알림 봇 연동 시스템",
            "자동화 효율 및 절감 리소스 월간 종합 리포트 시각화 차트 추가"
        ]
    },
    {
        name: "handprinting",
        displayName: "HandPrinting",
        category: "core",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "웹캠을 이용한 머신러닝 기반 실시간 손동작 인식(Gesture Recognition) 및 브라우저 드로잉 아트 캔버스 실험실입니다.",
        stars: 68,
        forks: 10,
        isFeatured: false,
        futureFeatures: [
            "MediaPipe Hands API를 활용한 정교한 21개 관절 실시간 트래킹 모듈 고도화",
            "공중 제스처 기반 프레젠테이션 슬라이드 제어 및 원격 마우스 컨트롤 연동",
            "커스텀 제스처 학습 기능 추가로 사용자 정의 단축키 매핑 지원"
        ]
    },
    {
        name: "ulsan",
        displayName: "Ulsan Local (ulsan)",
        category: "lifestyle",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "울산의 대표적인 관광 명소, 맛집 정보 및 스마트한 로컬 여행 동선 설계를 돕는 디지털 가이드 포털입니다.",
        stars: 36,
        forks: 2,
        isFeatured: false,
        futureFeatures: [
            "태화강 국가정원, 간절곶 등 주요 명소별 실시간 날씨 및 혼잡도 조회 시스템",
            "로컬 맛집 영수증 리뷰 연동을 통한 신뢰도 높은 스마트 추천 랭킹",
            "개인 일정에 따른 여행 코스 자동 추천 및 네이버 지도 경로 연동 API"
        ]
    },
    {
        name: "vibesong",
        displayName: "VibeSong (vibesong)",
        category: "lifestyle",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "사용자의 현재 감정과 분위기(Vibe)에 맞춰 감성적인 음악과 시각 효과를 추천하고 재생하는 인터랙티브 웹 플레이어입니다.",
        stars: 85,
        forks: 18,
        isFeatured: true,
        futureFeatures: [
            "Spotify 및 YouTube Music API와 실시간 연동되어 플레이리스트 다이렉트 스트리밍",
            "음악 장르 및 비트에 반응하여 실시간으로 변화하는 Canvas 오디오 비주얼라이저 결합",
            "사용자 감정 일기 연동으로 일주일간의 감성 테마 분석 및 개인화된 음악 처방전 제공"
        ]
    },
    {
        name: "agent-ai",
        displayName: "Agentree Pro (agent-ai)",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "조직의 반복 업무·사내 지식·협업 도구를 연결해 스스로 일하는 AI 에이전트를 파일럿부터 운영 정착까지 구축하는 Agentic AI 전문 파트너 플랫폼입니다.",
        stars: 87,
        forks: 18,
        isFeatured: true,
        futureFeatures: [
            "다양한 LLM API(Gemini, Claude, GPT) 멀티 모달 통합 및 오케스트레이션 기능 지원",
            "대시보드를 통한 부서별 AI 에이전트 업무 수행 상태 실시간 시각적 모니터링",
            "에이전트 메모리(Vector DB) 연동을 통한 대화 맥락 유지 및 장기 기억 저장 모듈"
        ]
    },
    {
        name: "ai-omakase",
        displayName: "AI Omakase (ai-omakase)",
        category: "ai",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "라이브 현장에서 맞닥뜨리는 실전 문제들을 AI 기술을 기반으로 진단하고, 실시간 해결 솔루션을 맞춤 코칭하는 라이브 현장 해결형 AI 멘토링 서비스입니다.",
        stars: 76,
        forks: 12,
        isFeatured: false,
        futureFeatures: [
            "실시간 화면 캡처 분석을 통한 상황 맞춤형 트러블슈팅 즉각 제안",
            "분야별 전문 멘토 에이전트 풀 확장 (디자인, 개발, 기획 특화 AI 멘토)",
            "해결된 트러블 팁을 위키 형태로 자동 아카이빙 및 소셜 공유 시스템"
        ]
    },
    {
        name: "axwear",
        displayName: "AxWear Gadget (axwear)",
        category: "lifestyle",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "브라우저에서 귀여운 인형의 옷, 가방, 액세서리 등을 드래그 앤 드롭으로 코디네이션하며 나만의 감성 룩을 스타일링하는 인터랙티브 옷입히기 게임입니다.",
        stars: 62,
        forks: 8,
        isFeatured: false,
        futureFeatures: [
            "사용자가 직접 옷 패턴 및 색조를 커스텀 에디팅하는 캔버스 그리기 기능 추가",
            "나만의 코디네이션 룩북을 저장하고 평점 투표를 진행하는 온라인 소셜 랭킹 피드",
            "코디한 옷의 실물 상품 쇼핑몰 연동 및 구매 정보 연계 API 빌더"
        ]
    },
    {
        name: "biography",
        displayName: "webizsmart Bio (biography)",
        category: "core",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "웨비즈스마트(webizsmart)의 혁신적인 58가지 Web 및 AI 프로젝트 포트폴리오를 한눈에 탐색할 수 있는 프리미엄 인터랙티브 바이오그래피 플랫폼입니다.",
        stars: 99,
        forks: 30,
        isFeatured: true,
        futureFeatures: [
            "GitHub API를 실시간으로 fetch하여 스타 수 및 포크 수를 반영하는 실시간 데이터 바인딩",
            "3D WebGL(Three.js) 기반의 로터리형 프로젝트 갤러리 뷰 포트 모드 도입",
            "방문자가 개발자에게 실시간 연락을 남길 수 있는 웹소켓 기반 간이 라이브 챗 위젯"
        ]
    },
    {
        name: "dcon",
        displayName: "Digital Blueprint (dcon)",
        category: "business",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "비즈니스 아이디어를 즉시 검증 가능한 디지털 스프린트 모델로 전환하고, AI 기반 코칭과 7일간의 시장 검증 로드맵을 제공하는 비즈니스 액셀러레이팅 플랫폼입니다.",
        stars: 84,
        forks: 16,
        isFeatured: true,
        futureFeatures: [
            "아이디어 한 줄 입력 시 비즈니스 캔버스(Lean Canvas) 자동 완성 LLM 연동",
            "스프린트 단계별 필수 체크리스트 가이드 및 다이어리형 성과 트래커",
            "투자 유치를 위한 사업계획서(IR Deck) 템플릿 자동 렌더링 및 PDF 익스포터"
        ]
    },
    {
        name: "dskill",
        displayName: "UI/UX Pro Max (dskill)",
        category: "core",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "사용자 중심의 UI/UX 디자인 지능 모델을 시각화하고, 인터랙티브 컴포넌트의 성능 진단 및 테마별 레이아웃 모범 가이드를 제공하는 디자인 지식 대시보드입니다.",
        stars: 71,
        forks: 11,
        isFeatured: false,
        futureFeatures: [
            "실시간 CSS 대비율(WCAG 접근성 기준) 및 렌더링 성능 검사 시뮬레이터",
            "다양한 마우스 호버 효과 및 스크롤 트랜지션 모션 라이브러리 코드 복사 기능",
            "사용자 반응 분석을 위한 가상 A/B 테스트 디자인 성향 진단 리포터"
        ]
    },
    {
        name: "gaja-ai",
        displayName: "GAJA.AI Portal (gaja-ai)",
        category: "ai",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "초보자도 쉽고 빠르게 최신 인공지능을 탐색하고 활용할 수 있도록, 카테고리별 유용한 AI 사이트 모음 및 실용적인 프롬프트 템플릿 복사를 제공하는 포털입니다.",
        stars: 78,
        forks: 14,
        isFeatured: false,
        futureFeatures: [
            "인기 프롬프트 실시간 투표 랭킹 및 사용자 정의 프롬프트 업로드 공유 피드",
            "원클릭 복사 후 즉시 클립보드에 적재되는 지능형 파라미터 변형 툴",
            "새로운 AI 서비스 런칭 시 자동으로 알림을 발송하는 맞춤 푸시 뉴스레터 모델"
        ]
    },
    {
        name: "mflatform",
        displayName: "TrustIt (mflatform)",
        category: "business",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "사기 이력 스마트 검증, 신뢰 지수 기반의 매칭 및 분쟁 예방 거래 프로토콜을 탑재하여 스트레스를 제로로 줄여주는 차세대 중고거래 신뢰 플랫폼입니다.",
        stars: 80,
        forks: 15,
        isFeatured: false,
        futureFeatures: [
            "판매자 신뢰 등급 산출을 위한 다차원 리뷰 감성 지수 분석 모델 적용",
            "거래 성사 시 자동 체결되는 스마트 계약서(Smart Contract) 전자 서명 모듈",
            "안전 결제(에스크로) 시스템 연동 및 택배 배송 트래킹 정보 원클릭 연동"
        ]
    },
    {
        name: "nbiz",
        displayName: "AgenticFlow (nbiz)",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "단순 타이핑 업무에서 벗어나, 멀티 AI 에이전트 그룹에 역할을 부여하고 워크플로우를 실시간 오케스트레이션하여 비즈니스를 지휘하는 차세대 자동화 플랫폼입니다.",
        stars: 85,
        forks: 19,
        isFeatured: true,
        futureFeatures: [
            "에이전트 간의 자동 피드백 루프(자율 토론 및 결과 조율) 실행 모듈 탑재",
            "실시간 작업 흐름 시각화 드래그 앤 드롭 노드 커넥터 UI 제공",
            "스마트 협업 툴(Slack, Notion) 연동을 통한 자동 작업 보고 및 결과 자동 포스팅"
        ]
    },
    {
        name: "newstar",
        displayName: "NewStar Insurance (newstar)",
        category: "business",
        tech: ["HTML", "CSS", "JavaScript"],
        primaryLang: "HTML",
        desc: "인공지능 기반 맞춤형 보험 분석, 실시간 위험 보장 진단 및 라이프 스테이지별 맞춤 금융 플래닝을 지원하는 평생 금융 파트너 포털입니다.",
        stars: 69,
        forks: 9,
        isFeatured: false,
        futureFeatures: [
            "사용자 라이프 스타일 설문 분석을 통한 즉각적인 1:1 맞춤 보장 비교 분석",
            "가상 은퇴 자산 시뮬레이션 대화형 챗봇 상담 어시스턴트 도입",
            "건강 상태 데이터(스마트 워크아웃) 연동 시 가입 혜택을 주는 리워드 마일리지 시스템"
        ]
    },
    {
        name: "nzip",
        displayName: "NeighborZip (nzip)",
        category: "lifestyle",
        tech: ["JavaScript", "HTML", "CSS"],
        primaryLang: "JavaScript",
        desc: "광고나 허위 매물 피드 없이, 순수 동네 모임과 로컬 캘린더 출석체크, 투명한 회비 장부, 디파짓 노쇼 방지 번개를 지원하는 하이브리드 지역 밀착형 네트워킹 플랫폼입니다.",
        stars: 81,
        forks: 13,
        isFeatured: true,
        futureFeatures: [
            "동네 인증 기반의 신뢰 번개 모임 자동 생성 및 오프라인 GPS 출석 확인",
            "디파짓 송금 및 분배를 위한 핀테크 안전 정산 장부 기능 고도화",
            "동네별 친환경 소상공인과의 협력 제안 및 골목상권 스탬프 챌린지 연동"
        ]
    },
    {
        name: "parm",
        displayName: "Parameter Lab (parm)",
        category: "core",
        tech: ["HTML", "CSS"],
        primaryLang: "HTML",
        desc: "다양한 디바이스 및 스마트 시스템에 활용되는 고도화된 설정값(Parameter)과 환경 변수들을 가변적으로 테스트하고 조율할 수 있는 설정 실험실입니다.",
        stars: 55,
        forks: 6,
        isFeatured: false,
        futureFeatures: [
            "실시간 JSON 환경 설정 세트 익스포트 및 다중 가상 설정 프로필 스위치",
            "다양한 물리 엔진 및 프롬프트 가중치 파라미터 간의 상관 관계 시각적 3D 차트화",
            "공동 설정을 조율하기 위한 멀티플레이어 환경 가상 동기화 모듈 프로토타입"
        ]
    }
];

// ==========================================
// 2. Global State Variables
// ==========================================
let currentCategory = "all";
let currentLanguage = "all";
let searchQuery = "";

// DOM Elements
const searchInput = document.getElementById("js-search-input");
const searchClearBtn = document.getElementById("js-search-clear-btn");
const projectsGrid = document.getElementById("js-projects-grid");
const emptyState = document.getElementById("js-empty-state");
const resultCountText = document.getElementById("js-result-count");
const resetAllBtn = document.getElementById("js-reset-all");
const emptyResetBtn = document.getElementById("js-empty-reset-btn");
const categoryChipsContainer = document.getElementById("js-category-chips");
const languageChipsContainer = document.getElementById("js-language-chips");

// Header and Scroll DOM
const mainHeader = document.querySelector(".main-header");
const scrollTopBtn = document.getElementById("js-scroll-top-btn");

// Theme customizer DOM
const themeMenuBtn = document.getElementById("theme-menu-btn");
const themeDropdownMenu = document.getElementById("theme-dropdown-menu");
const themeOpts = document.querySelectorAll(".theme-opt");

// Modal DOM
const projectModal = document.getElementById("js-project-modal");
const modalClose = document.getElementById("js-modal-close");
const modalCloseSecondary = document.getElementById("js-modal-close-secondary");
const modalCategory = document.getElementById("js-modal-category");
const modalTitle = document.getElementById("js-modal-title");
const modalTagline = document.getElementById("js-modal-tagline");
const modalTechContainer = document.getElementById("js-modal-tech");
const modalDesc = document.getElementById("js-modal-desc");
const modalLang = document.getElementById("js-modal-lang");
const modalStars = document.getElementById("js-modal-stars");
const modalForks = document.getElementById("js-modal-forks");
const modalFutureFeaturesList = document.getElementById("js-modal-future-features");
const modalRepoLink = document.getElementById("js-modal-repo-link");

// Custom Cursor glow DOM
const cursorGlow = document.getElementById("js-cursor-glow");

// ==========================================
// 3. Page Initialization & Event Listeners
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // 1) Initialize GitHub Contribution Grid
    initializeContributionGrid();

    // 2) Load All Project Cards
    renderProjects();

    // 3) Setup Mouse Glow Coordinates Listener
    document.addEventListener("mousemove", (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = e.clientX + "px";
            cursorGlow.style.top = e.clientY + "px";
        }
    });

    // 4) Header Scroll Event Listener
    window.addEventListener("scroll", handleHeaderScroll);

    // 5) Search Box Event Listeners
    searchInput.addEventListener("input", handleSearchInput);
    searchClearBtn.addEventListener("click", clearSearch);

    // 6) Category & Language Filter Chips Listeners
    categoryChipsContainer.addEventListener("click", handleCategoryFilter);
    languageChipsContainer.addEventListener("click", handleLanguageFilter);

    // 7) Reset All Filters Listeners
    resetAllBtn.addEventListener("click", resetAllFilters);
    emptyResetBtn.addEventListener("click", resetAllFilters);

    // 8) Theme Accent Dropdown Listeners
    themeMenuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        themeDropdownMenu.classList.toggle("show");
    });
    
    document.addEventListener("click", () => {
        themeDropdownMenu.classList.remove("show");
    });

    themeDropdownMenu.addEventListener("click", (e) => {
        e.stopPropagation(); // Avoid closing immediately on dropdown inner clicks
    });

    themeOpts.forEach(opt => {
        opt.addEventListener("click", handleThemeChange);
    });

    // 9) Scroll to top listener
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 10) Modal Close Listeners
    modalClose.addEventListener("click", closeModal);
    modalCloseSecondary.addEventListener("click", closeModal);
    projectModal.addEventListener("click", (e) => {
        if (e.target === projectModal) closeModal();
    });

    // 11) Initialize Saved Accent Theme from LocalStorage
    const savedTheme = localStorage.getItem("webizsmart-accent-theme") || "purple";
    applyTheme(savedTheme);

    // 12) IntersectionObserver for Navigation Link Highlights
    setupNavigationObserver();
});

// ==========================================
// 4. Filtering & Rendering Logic
// ==========================================
function renderProjects() {
    // Filter Data Based on Category, Language, and Search Text
    const filteredRepos = reposData.filter(repo => {
        // A) Category Match
        let matchCategory = true;
        if (currentCategory !== "all") {
            matchCategory = repo.category === currentCategory;
        }

        // B) Language Match
        let matchLanguage = true;
        if (currentLanguage !== "all") {
            matchLanguage = repo.primaryLang === currentLanguage;
        }

        // C) Search query Match
        let matchSearch = true;
        if (searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();
            const inName = repo.name.toLowerCase().includes(query);
            const inDisplayName = repo.displayName.toLowerCase().includes(query);
            const inDesc = repo.desc.toLowerCase().includes(query);
            const inTech = repo.tech.some(t => t.toLowerCase().includes(query));
            matchSearch = inName || inDisplayName || inDesc || inTech;
        }

        return matchCategory && matchLanguage && matchSearch;
    });

    // Handle Empty State
    if (filteredRepos.length === 0) {
        projectsGrid.innerHTML = "";
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        
        // Generate Cards HTML
        const cardsHTML = filteredRepos.map((repo, index) => {
            const featuredLabel = repo.isFeatured ? 
                `<span class="featured-star"><i class="fa-solid fa-star"></i> Featured</span>` : '';
            
            const techBadges = repo.tech.map(t => `<span class="badge badge-tech">${t}</span>`).join("");
            
            // Map primary language to dot class
            const langDotClass = repo.primaryLang.toLowerCase() + "-dot";

            return `
                <div class="project-card" data-index="${reposData.indexOf(repo)}" onclick="openProjectModal(${reposData.indexOf(repo)})" style="animation-delay: ${index * 0.03}s;">
                    ${featuredLabel}
                    <div class="card-top">
                        <div class="folder-icon"><i class="fa-solid fa-folder-open"></i></div>
                        <div class="card-actions">
                            <span class="card-action-btn" title="자세히 보기"><i class="fa-solid fa-expand"></i></span>
                            <a href="https://webizsmart.github.io/${repo.name}/" target="_blank" class="card-action-btn" title="라이브 사이트 바로가기" onclick="event.stopPropagation();">
                                <i class="fa-solid fa-globe"></i>
                            </a>
                        </div>
                    </div>
                    
                    <h4 class="card-title">${repo.displayName}</h4>
                    <p class="card-desc">${repo.desc}</p>
                    
                    <div class="modal-tech-badges" style="margin-bottom: 15px; margin-top: auto;">
                        ${techBadges}
                    </div>
                    
                    <div class="card-footer">
                        <span class="card-lang-tag">
                            <span class="lang-dot ${langDotClass}"></span> ${repo.primaryLang}
                        </span>
                        <div class="card-github-stats">
                            <span><i class="fa-solid fa-star"></i> ${repo.stars}</span>
                            <span><i class="fa-solid fa-code-fork"></i> ${repo.forks}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
        
        projectsGrid.innerHTML = cardsHTML;
    }

    // Update Counter text
    resultCountText.textContent = `총 58개 중 ${filteredRepos.length}개의 프로젝트가 로드되었습니다.`;
}

// Search Input Logic
function handleSearchInput(e) {
    searchQuery = e.target.value;
    if (searchQuery.trim() !== "") {
        searchClearBtn.style.display = "block";
    } else {
        searchClearBtn.style.display = "none";
    }
    renderProjects();
}

function clearSearch() {
    searchInput.value = "";
    searchQuery = "";
    searchClearBtn.style.display = "none";
    renderProjects();
    searchInput.focus();
}

// Category Filter Logic
function handleCategoryFilter(e) {
    const chip = e.target.closest(".chip");
    if (!chip) return;

    // Toggle active state in chips UI
    categoryChipsContainer.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");

    currentCategory = chip.dataset.filter;
    renderProjects();
}

// Language Filter Logic
function handleLanguageFilter(e) {
    const chip = e.target.closest(".chip-lang");
    if (!chip) return;

    // Toggle active state in chips UI
    languageChipsContainer.querySelectorAll(".chip-lang").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");

    currentLanguage = chip.dataset.lang;
    renderProjects();
}

// Reset all filters
function resetAllFilters() {
    searchInput.value = "";
    searchQuery = "";
    searchClearBtn.style.display = "none";
    
    currentCategory = "all";
    categoryChipsContainer.querySelectorAll(".chip").forEach(c => {
        if (c.dataset.filter === "all") c.classList.add("active");
        else c.classList.remove("active");
    });

    currentLanguage = "all";
    languageChipsContainer.querySelectorAll(".chip-lang").forEach(c => {
        if (c.dataset.lang === "all") c.classList.add("active");
        else c.classList.remove("active");
    });

    renderProjects();
}

// ==========================================
// 5. Header Dynamic Styling & Nav Highlight
// ==========================================
function handleHeaderScroll() {
    if (window.scrollY > 50) {
        mainHeader.classList.add("scrolled");
        scrollTopBtn.style.opacity = "1";
        scrollTopBtn.style.transform = "translateY(0)";
    } else {
        mainHeader.classList.remove("scrolled");
        scrollTopBtn.style.opacity = "0";
        scrollTopBtn.style.transform = "translateY(10px)";
    }
}

// Highlight Current Nav Item based on screen scrolling
function setupNavigationObserver() {
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-item");

    const observerOpts = {
        root: null,
        rootMargin: "-20% 0px -60% 0px", // Triggers when section occupies middle region of screen
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute("id");
                
                navItems.forEach(item => {
                    const href = item.getAttribute("href");
                    if (href === `#${activeId}`) {
                        item.classList.add("active");
                    } else {
                        item.classList.remove("active");
                    }
                });
            }
        });
    }, observerOpts);

    sections.forEach(sec => observer.observe(sec));
}

// ==========================================
// 6. Accent Theme Customizer Control
// ==========================================
function handleThemeChange(e) {
    const btn = e.target.closest(".theme-opt");
    if (!btn) return;

    themeOpts.forEach(opt => opt.classList.remove("active"));
    btn.classList.add("active");

    const themeName = btn.dataset.theme;
    applyTheme(themeName);

    // Save in LocalStorage
    localStorage.setItem("webizsmart-accent-theme", themeName);
}

function applyTheme(themeName) {
    // Remove all previous theme classes from body
    document.body.classList.remove("theme-purple", "theme-blue", "theme-emerald", "theme-rose");
    
    // Add selected theme class
    document.body.classList.add(`theme-${themeName}`);

    // Update active dropdown items visual check
    themeOpts.forEach(opt => {
        if (opt.dataset.theme === themeName) opt.classList.add("active");
        else opt.classList.remove("active");
    });
}

// ==========================================
// 7. Interactive GitHub Contribution Grid
// ==========================================
function initializeContributionGrid() {
    const gridContainer = document.getElementById("js-github-grid");
    if (!gridContainer) return;

    // We will create a grid of 53 columns x 7 rows = 371 cells (approx 1 year)
    const totalCells = 53 * 7;
    let gridHTML = "";

    // Generate dates working backwards from current local date 2026-06-08
    const currentDate = new Date(2026, 5, 8); // June 8, 2026
    
    // We will render columns logically. In GitHub grid, column 1 top-to-bottom, then column 2, etc.
    // So to make it easy in a grid layout (which goes row-by-row), we map them to dates.
    // However, to keep code simple and look absolutely identical to Github grass, we can just populate cells with levels and tooltips.
    
    // Create random but sensible patterns. Let's make weekends slightly less active,
    // and let's add some heavy activity streaks around project completion dates (e.g. June 8 for vibesong).
    
    const daysData = [];
    for (let i = totalCells - 1; i >= 0; i--) {
        const dateObj = new Date(currentDate);
        dateObj.setDate(currentDate.getDate() - i);
        
        const dateStr = formatDate(dateObj);
        const dayOfWeek = dateObj.getDay(); // 0 is Sunday, 6 is Saturday
        
        let level = 0;
        let commitCount = 0;

        // Custom activity generation logic
        const month = dateObj.getMonth();
        const date = dateObj.getDate();

        // 1) Heavy activity around June 1 - June 8, 2026 (vibesong and actplatform push period)
        if (month === 5 && date >= 1 && date <= 8) {
            commitCount = Math.floor(Math.random() * 8) + 3; // 3 to 10 commits
        } 
        // 2) Moderate activity around May 12 - May 18, 2026 (thecheat push period)
        else if (month === 4 && date >= 12 && date <= 18) {
            commitCount = Math.floor(Math.random() * 6) + 1;
        }
        // 3) Moderate activity around March 3 - March 5 (1000cha, realestate, tagflow, kangchon etc.)
        else if (month === 2 && date >= 1 && date <= 8) {
            commitCount = Math.floor(Math.random() * 7) + 2;
        }
        // 4) General randomized coding pattern
        else {
            const chance = Math.random();
            if (chance > 0.85) {
                commitCount = Math.floor(Math.random() * 4) + 1; // 1 to 4 commits
            } else if (chance > 0.6) {
                commitCount = Math.floor(Math.random() * 2) + 1; // 1 to 2 commits
            }
            
            // Less work on weekends usually
            if ((dayOfWeek === 0 || dayOfWeek === 6) && commitCount > 0) {
                commitCount = Math.random() > 0.7 ? 1 : 0;
            }
        }

        // Map commit count to level class (0 to 4)
        if (commitCount === 0) level = 0;
        else if (commitCount <= 2) level = 1;
        else if (commitCount <= 4) level = 2;
        else if (commitCount <= 7) level = 3;
        else level = 4;

        daysData.push({
            dateStr: dateStr,
            commits: commitCount,
            level: level
        });
    }

    // Now, Github grid is arranged by column first. That means:
    // Cell 0 is top-left (Sun Col 1), Cell 1 is Sun+1 (Mon Col 1)... Cell 6 is Sat Col 1
    // Cell 7 is Sun Col 2...
    // To achieve this layout beautifully in standard CSS Grid (which naturally goes row-by-row),
    // we can use standard grid-flow: column!
    // That's why in style.css we have `grid-template-columns: repeat(53, 16px); grid-template-rows: repeat(7, 16px);`
    // And in JS we will set `grid-auto-flow: column;` dynamically, or let CSS Grid arrange it if we append them in column order.
    // CSS Grid grid-auto-flow: column makes it go column-by-column automatically! This is standard and beautiful.
    
    gridContainer.style.gridAutoFlow = "column";

    gridHTML = daysData.map(day => {
        const commitMsg = day.commits === 0 ? "No contributions" : `${day.commits} contribution${day.commits > 1 ? 's' : ''}`;
        const tooltipText = `${commitMsg} on ${day.dateStr}`;
        
        return `
            <div class="grid-cell level-${day.level}" data-date="${day.dateStr}">
                <div class="cell-tooltip">${tooltipText}</div>
            </div>
        `;
    }).join("");

    gridContainer.innerHTML = gridHTML;
}

function formatDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

// ==========================================
// 8. Repository Detail Modal Control
// ==========================================
function openProjectModal(index) {
    const repo = reposData[index];
    if (!repo) return;

    // Injects data
    modalCategory.textContent = getKoreanCategoryName(repo.category);
    modalTitle.textContent = repo.name;
    modalTagline.textContent = repo.displayName;
    modalDesc.textContent = repo.desc;
    modalLang.textContent = repo.primaryLang;
    
    // Injects actual simulated stats
    modalStars.innerHTML = `<i class="fa-solid fa-star"></i> ${repo.stars}`;
    modalForks.innerHTML = `<i class="fa-solid fa-code-fork"></i> ${repo.forks}`;
    
    // Set dynamic accents based on active theme
    const activeAccentClass = document.body.classList.value.match(/theme-\w+/);
    modalCategory.className = "modal-category-badge"; // Reset class
    
    // Tech badges HTML
    const techBadges = repo.tech.map(t => `<span class="badge badge-tech">${t}</span>`).join("");
    modalTechContainer.innerHTML = techBadges;
    
    // Future features HTML
    const featuresHTML = repo.futureFeatures.map(f => `<li>${f}</li>`).join("");
    modalFutureFeaturesList.innerHTML = featuresHTML;

    // Link URL update
    modalRepoLink.href = `https://webizsmart.github.io/${repo.name}/`;
    
    // Display Modal
    projectModal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Disable scroll behind modal
}

function closeModal() {
    projectModal.classList.add("hidden");
    document.body.style.overflow = ""; // Enable scroll
}

// Convert category key to beautiful Korean display name
function getKoreanCategoryName(categoryKey) {
    switch (categoryKey) {
        case "ai": return "AI & 에듀테크";
        case "business": return "비즈니스 & 플랫폼";
        case "lifestyle": return "라이프 & 문화";
        case "core": return "핵심 기술 & 실험실";
        default: return "오픈소스";
    }
}
