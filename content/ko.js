/*
  Isi halaman bahasa Korea (ko/index.html).
  Strukturnya sama persis dengan content/en.js. Panduan lengkap ada di README.md.
  - Path gambar tetap ditulis dari folder utama situs, mis. "img/foto.jpg".
  - Teks Korea di bawah masih draf terjemahan dan perlu dicek penutur asli.
*/
window.SITE = {
  name: ["Nurhalizah", "Salzabila Tappi"],
  role: "전기 엔지니어",
  focus: ["전력전자", "임베디드 시스템", "하드웨어 설계"],
  tagline: "PCB 설계부터 실시간으로 동작하는 인버터 제어까지, 전력·임베디드 시스템용 하드웨어를 설계하고 검증합니다.",

  cv: { label: "이력서 다운로드", url: "" },
  seeProjects: "프로젝트 보기",

  nav: {
    about: "소개",
    experience: "경력",
    projects: "프로젝트",
    training: "교육",
    contact: "연락처"
  },

  about: {
    title: "소개",
    photo: "img/profile.jpg",
    photoAlt: "학사모를 쓴 Nurhalizah Salzabila Tappi의 사진",
    text: [
      "가자마다 대학교(UGM)에서 전기공학을 전공하며 전력전자, 임베디드 시스템, 계측을 중점적으로 공부했습니다. 졸업 논문에서는 TI 마이크로컨트롤러에서 동작하는 계통 추종형(grid-following) 인버터 제어를 Typhoon HIL의 가상 계통과 연결해 검증했습니다.",
      "로봇 대회용 전원 분배 PCB를 설계하고, IoT 가축 모니터링 장치의 STM32 펌웨어를 작성했으며, 학생들을 대상으로 로봇 수업을 진행했습니다. 현재 LKFT UGM 에너지 전환팀에서 연구 보조원으로 일하고 있습니다."
    ],
    facts: [
      { k: "학력", v: "가자마다 대학교(UGM) 전기공학 학사, 2022–2026" },
      { k: "학점", v: "3.20 / 4.00" },
      { k: "관심 분야", v: "전력전자, 임베디드 시스템, 전자 계측, 제어 시스템, 신재생 에너지" },
      { k: "현재", v: "LKFT UGM 에너지 전환팀 연구 보조원" },
      { k: "언어", v: "인도네시아어, 영어, 한국어(초급)" }
    ]
  },

  experience: {
    title: "경력",
    items: [
      {
        role: "연구 보조원",
        org: "LKFT UGM 에너지 전환팀",
        period: "2026.04 – 현재",
        desc: "태양광 발전 타당성 조사, 지역 전력망 마스터플랜, 전기레인지 전환, 보호림 구간 송전선로 경로 선정, 신재생 에너지 요금 정책 등 국가 에너지 연구에서 내부 연구진과 외부 협력 기관 사이의 운영, 보고, 소통을 조율합니다. 국가 단위 포커스 그룹 토의(FGD)의 개회도 맡고 있습니다."
      },
      {
        role: "멘토 및 교육과정 개발자",
        org: "Jago Robotika",
        period: "2025.08 – 2026.12",
        desc: "구조화된 학습 모듈을 만들고, 참여형 수업에서 프로그래밍과 하드웨어 기초를 가르쳤습니다. 로봇 대회에 출전하는 학생 팀이 작동하는 시제품을 완성하도록 지도했습니다."
      },
      {
        role: "전기 엔지니어 인턴",
        org: "PT Vale Indonesia Tbk",
        period: "2025.01 – 2025.02",
        desc: "광산 시설의 일상적인 전기 설비 운영과 현장 유지보수를 관찰하고, 현장 점검 내용을 전력 공학 원리 및 산업 표준과 연결한 기술 보고서를 작성했습니다."
      },
      {
        role: "실험 조교",
        org: "DTETI FT UGM 기초과학실험실",
        period: "2024.09 – 2024.12",
        desc: "기초 전기회로, 전자 부품, 측정 장비를 다루는 학부 실험 수업을 지도했습니다. 학생들의 실험 문제 해결을 돕고, 실험실 안전과 정확한 측정을 관리했습니다."
      }
    ]
  },

  projects: {
    title: "프로젝트",
    items: [
      {
        featured: true,
        title: "Typhoon HIL 기반 계통 추종형 인버터",
        org: "학부 졸업 논문",
        period: "2025.12 – 2026.06",
        year: "2026",
        desc: "PLECS로 계통 추종형 인버터 제어기를 설계해 TI F28069M 마이크로컨트롤러에서 실행하고, Typhoon HIL604의 가상 계통과 연결해 실시간으로 계통 동기화를 검증했습니다.",
        points: [
          "계통 동기화를 위한 PLL, dq 좌표계의 외부 전력 루프와 내부 전류 루프, 마이크로컨트롤러의 PWM 생성으로 구성했습니다.",
          "계통 조건 변화와 전력 지령 계단 변화에서 실시간 안정성과 동적 응답을 시험했습니다."
        ],
        tags: ["PLECS", "Typhoon HIL", "TI C2000", "PLL", "dq 제어"],
        image: "img/thesis-setup.jpg",
        alt: "PLECS를 실행 중인 노트북, Typhoon HIL 화면을 띄운 모니터, Typhoon HIL604 장비, 인터페이스 보드에 장착된 TI LaunchPad로 구성된 시험 환경",
        figure: {
          image: "img/thesis-control.png",
          alt: "인버터 제어기의 PLECS 블록 다이어그램",
          caption: "PLECS 제어기 모델: ADC 입력, PLL과 dq 변환, 외부 전력 루프, 내부 전류 루프, PWM 생성."
        }
      },
      {
        title: "휴머노이드 댄스 로봇",
        org: "가자마다 로봇팀 전자 엔지니어",
        period: "2023.11 – 2025.08",
        year: "2025",
        desc: "Autodesk Eagle로 전원 분배 PCB를 설계하고 보드 조립과 배선을 맡았으며, Dynamixel Wizard로 Dynamixel 서보를 설정하고 보정했습니다. 시험과 시연 중 하드웨어 문제를 진단하고 정비했습니다.",
        tags: ["Autodesk Eagle", "PCB 조립", "Dynamixel"],
        image: "img/robot-pcb.jpg",
        alt: "한 손에 든 휴머노이드 로봇용 검은색 맞춤 PCB"
      },
      {
        title: "소 이상 징후 추적 시스템",
        org: "캡스톤 프로젝트, DTETI FT UGM",
        period: "2025.02 – 2025.11",
        year: "2025",
        desc: "로드셀과 온도 센서 데이터를 읽어 MQTT로 전송하는 STM32 기반 IoT 가축 모니터링 장치입니다. 다층 PCB를 설계했고, 일정을 맞추기 위해 만능기판 조립으로 전환한 뒤 실험실과 현장에서 시스템을 검증했습니다.",
        tags: ["STM32", "MQTT", "로드셀", "PCB 설계"],
        image: "img/capstone-console.jpg",
        alt: "가축 모니터링 장치를 시험하며 로그를 띄운 노트북 터미널"
      },
      {
        title: "솔라 페인트",
        org: "지속가능 제조 프로젝트, ERIC UGM",
        period: "2025.12 – 2026.04",
        year: "2026",
        desc: "태양광 페인트 연구에서 박막 재료용 전구체 용액을 준비하고 SILAR 공정을 수행해 교수진의 연구를 보조했습니다.",
        tags: ["SILAR", "박막", "전구체 용액"],
        image: "img/solar-paint.jpg",
        alt: "갈색 시약병에서 전구체 용액을 피펫으로 옮기는 모습"
      },
      {
        title: "가로등 최적화",
        org: "지역사회 봉사 프로젝트, KKN-PPM UGM",
        period: "2025.07",
        year: "2025",
        desc: "마을에서 조명이 부족한 구역을 조사해 가로등 배치를 계획하고, 조도 센서를 달아 자동으로 켜지도록 했습니다. 현장 설치 작업을 이끌었습니다.",
        tags: ["조도 센서", "현장 조사", "설치"],
        image: "img/street-lighting.jpg",
        alt: "마을에 가로등 기둥을 세우는 모습"
      },
      {
        title: "SI-LINTANG 전기식 야생동물 차단 장치",
        org: "전자·계측 연구실, DIKE FMIPA UGM",
        period: "2024.05 – 2024.07",
        year: "2024",
        desc: "야생동물과 사람 사이의 충돌을 줄이는 전기 차단 장치의 시제품을 위해 회로도에 맞춰 PCB를 납땜하고 기구 조립을 마쳤습니다.",
        tags: ["PCB 납땜", "시제품 제작", "조립"],
        image: "img/silintang.jpg",
        alt: "부품 측정기 옆에서 시제품 보드에 전선을 납땜하는 모습"
      }
    ]
  },

  training: {
    title: "교육",
    items: [
      {
        title: "해외 기술인재 양성 과정",
        org: "대한상공회의소(KCCI) & UGM",
        period: "2026.07 – 2026.11",
        year: "2026",
        desc: "세 가지 모듈을 이수했습니다. 전자 하드웨어 설계 모듈에서 Altium Designer로 회로도와 PCB를 설계했고, 반도체 설계 모듈에서 Icarus Verilog로 HDL을 시뮬레이션한 뒤 Vivado로 Zybo 보드에 구현했으며, 펌웨어 개발 모듈에서 STM32CubeIDE로 코어 수준 디버깅을 했습니다.",
        note: "한국어 수업 최우수 수강생 (200시간, 초급, 최고 점수 97/100)",
        tags: ["Altium Designer", "Icarus Verilog", "Vivado", "Zybo", "STM32CubeIDE"],
        image: "img/kcci-altium.jpg",
        alt: "노트북에 Altium Designer로 PCB 레이아웃을 띄운 모습"
      },
      {
        title: "PLC 교육",
        org: "KMTETI FT UGM",
        period: "2024.10.19 – 2024.11.09",
        year: "2024",
        desc: "EcoStruxure Machine Expert로 자동 제어 시퀀스용 래더 로직을 작성하고, 디지털 I/O 매핑, 타이머, 카운터를 설정한 뒤 시뮬레이션으로 동작을 확인했습니다.",
        tags: ["EcoStruxure Machine Expert", "래더 로직", "PLC"],
        image: "img/plc-wiring.jpg",
        alt: "LED 표시등이 달린 브레드보드와 연결된 PLC 실습 장비"
      }
    ]
  },

  skills: {
    title: "기술",
    items: [
      { category: "시뮬레이션 & HIL", items: ["PLECS", "Typhoon HIL"] },
      { category: "마이크로컨트롤러", items: ["STM32", "STM32CubeIDE", "TI C2000 (F28069M)"] },
      { category: "PCB 설계", items: ["Altium Designer", "Autodesk Eagle"] },
      { category: "디지털 설계", items: ["Verilog", "Icarus Verilog", "Vivado"] },
      { category: "산업 자동화", items: ["EcoStruxure Machine Expert", "래더 로직"] },
      { category: "IoT & 도구", items: ["MQTT", "Dynamixel Wizard"] },
      { category: "언어", items: ["인도네시아어", "영어", "한국어(초급)"] }
    ]
  },

  contact: {
    title: "연락처",
    heading: "연락 주세요",
    text: "채용, 협업, 프로젝트 관련 문의는 이메일로 연락해 주세요.",
    email: "email@example.com",
    links: [
      { label: "LinkedIn", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  footer: ["NST-PORTFOLIO · REV B · 2026", "YOGYAKARTA, ID"],

  ui: {
    skip: "본문으로 건너뛰기",
    menu: "메뉴",
    factHead: ["REF", "항목", "내용"],
    skillHead: ["NO.", "분야", "항목", "수량"],
    openFull: "원본 크기로 보기",
    email: "이메일",
    cvShort: "이력서"
  }
};
