/*
  Isi halaman bahasa Inggris (index.html di folder utama).
  Panduan lengkap ada di README.md. Ringkasnya:
  - Ubah teks di antara tanda kutip saja. Tanda kutip, koma, dan kurung jangan dihapus.
  - Path gambar ditulis dari folder utama situs, mis. "img/foto.jpg", juga untuk halaman Korea.
  - Isian yang dikosongkan ("") tidak ditampilkan, mis. tautan LinkedIn atau tombol CV.
  - Urutan entri di tiap daftar sama dengan urutan tampilnya di halaman.
*/
window.SITE = {
  name: ["Nurhalizah", "Salzabila Tappi"],
  role: "Electrical Engineer",
  focus: ["Power Electronics", "Embedded Systems", "Hardware Design"],
  tagline: "I design and test hardware for power and embedded systems, from PCB layout to inverter control running in real time.",

  // Tombol CV di bagian atas dan di bagian kontak. Kosongkan url untuk menyembunyikannya.
  // Contoh setelah berkas PDF dimasukkan ke folder files/: url: "files/cv-nurhalizah.pdf"
  cv: { label: "Download CV", url: "" },
  seeProjects: "See projects",

  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    training: "Training",
    contact: "Contact"
  },

  about: {
    title: "About",
    photo: "img/profile.jpg",
    photoAlt: "Portrait of Nurhalizah Salzabila Tappi wearing a graduation cap",
    text: [
      "I studied Electrical Engineering at Universitas Gadjah Mada, focusing on power electronics, embedded systems, and instrumentation. My thesis tested grid-following inverter control on a TI microcontroller against a virtual grid in Typhoon HIL.",
      "I have also designed power-distribution PCBs for a competition robot, written STM32 firmware for an IoT livestock monitor, and taught robotics classes for school students. I now work as a research assistant on the Energy Transition Team at LKFT UGM."
    ],
    facts: [
      { k: "Education", v: "B.Eng. in Electrical Engineering, Universitas Gadjah Mada, 2022–2026" },
      { k: "GPA", v: "3.20 / 4.00" },
      { k: "Focus", v: "Power electronics, embedded systems, electronic instrumentation, control systems, renewable energy" },
      { k: "Current role", v: "Research Assistant, Energy Transition Team, LKFT UGM" },
      { k: "Languages", v: "Indonesian, English, Korean (beginner)" }
    ]
  },

  experience: {
    title: "Experience",
    items: [
      {
        role: "Research Assistant",
        org: "Energy Transition Team, LKFT UGM",
        period: "Apr 2026 – Present",
        desc: "Coordinate operations, reporting, and communication between internal researchers and external partners on national energy studies, including solar PV feasibility, regional grid masterplans, electric stove conversion, transmission routing through protected forest, and renewable energy tariffs. I also open national focus group discussions for the team."
      },
      {
        role: "Mentor & Curriculum Developer",
        org: "Jago Robotika",
        period: "Aug 2025 – Dec 2026",
        desc: "Wrote structured learning modules and taught programming and hardware basics in interactive classes. Mentored student teams building working prototypes for robotics competitions."
      },
      {
        role: "Electrical Engineer Intern",
        org: "PT Vale Indonesia Tbk",
        period: "Jan – Feb 2025",
        desc: "Observed daily electrical operations and field maintenance at a mining facility, then wrote a technical study report that links the on-site inspections to power engineering principles and industry standards."
      },
      {
        role: "Laboratory Assistant",
        org: "Basic Science Laboratory, DTETI FT UGM",
        period: "Sep – Dec 2024",
        desc: "Supervised undergraduate lab sessions on basic electric circuits, electronic components, and measuring instruments. Helped students troubleshoot their experiments while keeping the lab safe and the measurements accurate."
      }
    ]
  },

  projects: {
    title: "Projects",
    items: [
      {
        featured: true,
        title: "Grid-Following Inverter in Typhoon HIL",
        org: "Undergraduate thesis",
        period: "Dec 2025 – Jun 2026",
        year: "2026",
        desc: "Designed a grid-following inverter controller in PLECS, ran it on a TI F28069M microcontroller, and connected it to a virtual grid on a Typhoon HIL604 to test grid synchronization in real time.",
        points: [
          "PLL for grid synchronization, an outer power loop and an inner current loop in the dq frame, and PWM generation on the microcontroller.",
          "Tested stability and dynamic response in real time under changing grid conditions and power reference steps."
        ],
        tags: ["PLECS", "Typhoon HIL", "TI C2000", "PLL", "dq control"],
        image: "img/thesis-setup.jpg",
        alt: "Test bench with a laptop running PLECS, a monitor showing the Typhoon HIL interface, the Typhoon HIL604 unit, and a TI LaunchPad on its interface board",
        figure: {
          image: "img/thesis-control.png",
          alt: "PLECS block diagram of the inverter controller",
          caption: "Controller model in PLECS: ADC input, PLL and dq transformation, outer power loop, inner current loop, and PWM generation."
        }
      },
      {
        title: "Humanoid Dance Robot",
        org: "Electronics Engineer, Gadjah Mada Robotic Team",
        period: "Nov 2023 – Aug 2025",
        year: "2025",
        desc: "Designed power-distribution PCBs in Autodesk Eagle, assembled the boards and cabling, and calibrated Dynamixel servos with Dynamixel Wizard. Handled hardware troubleshooting during testing and live demonstrations.",
        tags: ["Autodesk Eagle", "PCB assembly", "Dynamixel"],
        image: "img/robot-pcb.jpg",
        alt: "Custom black PCB for the humanoid robot, held in one hand"
      },
      {
        title: "Cow Anomaly Tracking",
        org: "Capstone project, DTETI FT UGM",
        period: "Feb – Nov 2025",
        year: "2025",
        desc: "STM32-based IoT monitor that reads load-cell and temperature sensors and sends the data over MQTT. Designed multi-layer PCBs, switched to perfboard assembly to keep the hardware on schedule, and tested the system on the bench and in the field.",
        tags: ["STM32", "MQTT", "Load cell", "PCB design"],
        image: "img/capstone-console.jpg",
        alt: "Laptop terminal showing log output while testing the livestock monitor"
      },
      {
        title: "Solar Paint",
        org: "Sustainable manufacturing project, ERIC UGM",
        period: "Dec 2025 – Apr 2026",
        year: "2026",
        desc: "Assisted faculty research on photovoltaic solar paint by preparing precursor solutions for thin-film formulation and running the SILAR deposition process.",
        tags: ["SILAR", "Thin film", "Precursor solutions"],
        image: "img/solar-paint.jpg",
        alt: "Pipetting a precursor solution from an amber reagent bottle"
      },
      {
        title: "Street Lighting Optimization",
        org: "Community service, KKN-PPM UGM",
        period: "Jul 2025",
        year: "2025",
        desc: "Surveyed underlit areas of a village, planned the lamp layout, and added light sensors so the lamps switch on automatically. Led the on-site installation.",
        tags: ["Light sensors", "Field survey", "Installation"],
        image: "img/street-lighting.jpg",
        alt: "Installing a street lamp pole in the village"
      },
      {
        title: "SI-LINTANG Electric Wildlife Barrier",
        org: "Electronics & Instrumentation Lab, DIKE FMIPA UGM",
        period: "May – Jul 2024",
        year: "2024",
        desc: "Soldered PCBs from the technical schematics and completed the mechanical assembly of prototypes for an electric barrier that reduces conflict between wildlife and people.",
        tags: ["PCB soldering", "Prototyping", "Assembly"],
        image: "img/silintang.jpg",
        alt: "Soldering wires on a prototype board, with a component tester nearby"
      }
    ]
  },

  training: {
    title: "Training",
    items: [
      {
        title: "Overseas Technical Talent Training Program",
        org: "Korea Chamber of Commerce and Industry (KCCI) & UGM",
        period: "Jul – Nov 2026",
        year: "2026",
        desc: "Three modules: schematic and PCB layout in Altium Designer (Electronic Hardware Design), HDL simulation in Icarus Verilog and implementation on a Zybo board with Vivado (Semiconductor Design), and core-level firmware debugging in STM32CubeIDE (Firmware Development).",
        note: "Best Participant, Korean language class (200 hours, beginner level, highest score 97/100)",
        tags: ["Altium Designer", "Icarus Verilog", "Vivado", "Zybo", "STM32CubeIDE"],
        image: "img/kcci-altium.jpg",
        alt: "PCB layout open in Altium Designer on a laptop"
      },
      {
        title: "Programmable Logic Controller (PLC) Training",
        org: "KMTETI FT UGM",
        period: "19 Oct – 9 Nov 2024",
        year: "2024",
        desc: "Wrote ladder logic programs in EcoStruxure Machine Expert for automated control sequences, configured digital I/O mapping, timers, and counters, and verified the logic in simulation.",
        tags: ["EcoStruxure Machine Expert", "Ladder logic", "PLC"],
        image: "img/plc-wiring.jpg",
        alt: "PLC trainer wired to a breadboard with LED indicators"
      }
    ]
  },

  skills: {
    title: "Skills",
    items: [
      { category: "Simulation & HIL", items: ["PLECS", "Typhoon HIL"] },
      { category: "Microcontrollers", items: ["STM32", "STM32CubeIDE", "TI C2000 (F28069M)"] },
      { category: "PCB design", items: ["Altium Designer", "Autodesk Eagle"] },
      { category: "Digital design", items: ["Verilog", "Icarus Verilog", "Vivado"] },
      { category: "Industrial automation", items: ["EcoStruxure Machine Expert", "Ladder logic"] },
      { category: "IoT & tools", items: ["MQTT", "Dynamixel Wizard"] },
      { category: "Languages", items: ["Indonesian", "English", "Korean (beginner)"] }
    ]
  },

  contact: {
    title: "Contact",
    heading: "Get in touch",
    text: "For job openings, collaboration, or questions about a project, send me an email.",
    email: "email@example.com",
    // Isi url untuk menampilkan tautan. Yang kosong tidak ditampilkan.
    links: [
      { label: "LinkedIn", url: "" },
      { label: "GitHub", url: "" }
    ]
  },

  footer: ["NST-PORTFOLIO · REV B · 2026", "YOGYAKARTA, ID"],

  // Label kecil untuk tabel dan tombol. Biasanya tidak perlu diubah.
  ui: {
    skip: "Skip to content",
    menu: "Menu",
    factHead: ["REF", "ITEM", "VALUE"],
    skillHead: ["NO.", "CATEGORY", "PARTS", "QTY"],
    openFull: "Open full size",
    email: "Email",
    cvShort: "CV"
  }
};
