const PROJECTS = [
  {
    id: "flight-computer",
    title: "Rocket Flight Computer & Positioning System",
    org: "Space Concordia Rocketry Division · 2023 – 2025",
    thumb: "assets/images/home_7.jpg",
    summary:
      "Dual-redundant ARM Cortex-M4F (NXP Kinetis) flight computer running C and FreeRTOS, handling real-time IMU/GNSS positioning, telemetry, and hardware abort.",
    tech: "C / C++ · FreeRTOS · ARM Cortex-M4F · SPI / I2C / UART · Ethernet · u-blox GNSS",
    paragraphs: [
      "As Avionics Software Lead for the Starsailor liquid rocket program, I led the full firmware development process for our dual-redundant flight computer, from application-level FreeRTOS task scheduling down to low-level C/C++ hardware drivers.",
      "The system uses two ARM Cortex-M4F (NXP Kinetis) flight computers linked through a dedicated interconnect board. I wrote peripheral drivers for ADCs, IMUs, Ethernet, flash memory, and a u-blox GNSS receiver over SPI, I2C, and UART, led bench bring-up and hardware-software troubleshooting on the custom PCBs (probing power rails, bus signals, and sensor timing with oscilloscopes and logic analyzers), and supported the second hardware revision adding redundant positional sensors and a dedicated hardware abort path for flight termination."
    ],
    highlights: [
      "Architected FreeRTOS task scheduling and Hardware Abstraction Layers (HAL) in C/C++.",
      "Performed custom PCB bring-up and hands-on hardware troubleshooting (power rails, SPI/I2C/UART bus integrity, and interconnect signals) using oscilloscopes, logic analyzers, and multimeters.",
      "Built IMU and u-blox GNSS sensor pipelines to evaluate real-time spatial positioning models.",
      "Managed student firmware developers and ran C/C++ code reviews across the avionics team."
    ],
    gallery: [
      { src: "assets/images/fc_2.jpg", cap: "Flight computer stack mounted inside the rocket airframe." },
      { src: "assets/images/fc_3.jpg", cap: "Lab bench debugging and bring-up setup." },
      { src: "assets/images/fc_4.jpg", cap: "Integrating the avionics bay into the Starsailor airframe." },
      { src: "assets/images/fc_5.jpg", cap: "Dual-redundant PCB stack close-up." }
    ]
  },
  {
    id: "test-stand",
    title: "Rocket Engine Test Stand DAQ",
    org: "Space Concordia Rocketry Division · 2023 – 2025",
    thumb: "assets/images/ts_6.jpg",
    summary:
      "Led avionics operations from Hotfire 9 through Hotfire 17 on our mobile liquid rocket test stand (40+ sensors, 16 valves), maintaining and improving the V2 Teensy DAQ before architecting the V3 NI cDAQ upgrade.",
    tech: "NI cDAQ · NI FlexLogger · LabVIEW · Python · Teensy 3.6 · C++ · Data Analysis",
    paragraphs: [
      "Our mobile test stand ('Trailer Tom') runs ~40 sensors (pressure transducers, thermocouples, load cells) alongside 16 valves and hardware E-STOPs for liquid rocket engine static-fire testing. I led the avionics side of static-fire operations from Hotfire 9 through Hotfire 17.",
      "On the V2 Teensy 3.6 DAQ, I maintained the system, fixed hardware-software bugs, and improved reliability (including ADC/Ethernet fixes and automated Python sensor calibration scripts). I then architected the V3 COTS upgrade around a National Instruments cDAQ chassis and NI FlexLogger with automated firing sequences and a live P&ID operator UI, and took part in post-test static-fire data processing and analysis for propulsion team performance reviews."
    ],
    highlights: [
      "Led the avionics side of static-fire campaigns from Hotfire 9 through Hotfire 17, including Hotfire 11 (Launch Canada 2023 1st Place Technological Advancement) and Hotfire 17 (30s World Academic Impulse Record).",
      "Maintained, fixed bugs in, and improved the existing V2 Teensy 3.6 DAQ system (ADC/Ethernet reliability and automated Python sensor calibration).",
      "Architected the V3 DAQ upgrade and integrated the National Instruments cDAQ chassis with ~40 pressure, temperature, and load-cell channels plus 16 valves.",
      "Developed automated valve/igniter firing sequences with a live P&ID operator UI and safety alarms in NI FlexLogger.",
      "Partook in post-test static-fire data processing and analysis to generate visualizations and summaries for propulsion reviews."
    ],
    gallery: [
      { src: "assets/images/ts_6.jpg", cap: "V3 National Instruments cDAQ enclosure." },
      { src: "assets/images/ts_5.png", cap: "V2 Teensy 3.6 DAQ cabinet open for debugging." },
      { src: "assets/images/ts_3.jpg", cap: "Liquid rocket engine mounted on the test stand." },
      { src: "assets/images/ts_2.jpg", cap: "Preparing the mobile test stand ahead of a static fire." }
    ]
  },
  {
    id: "gse-yamcs",
    title: "Ground Support Electronics & Yamcs Mission Control",
    org: "Space Concordia Rocketry Division · 2023 – 2025",
    thumb: "assets/images/gse_1.jpg",
    summary:
      "Launch-tower Teensy 3.6 firmware controlling COPV gas booster and LOX fill systems, paired with a multithreaded Python UDP/TCP telemetry router and Yamcs Mission Control.",
    tech: "C++ · Teensy 3.6 · Python (UDP/TCP) · Yamcs (MDB) · Ethernet · SD Logging",
    paragraphs: [
      "The Ground Support Electronics sit at the base of the launch tower to control cryogenic LOX filling and high-pressure COPV gas boosting while logging up to 32 high-speed sensor channels.",
      "I developed C++ embedded firmware on Teensy 3.6 (ADC, Ethernet, SD card logging, and TCP command handling), handled hands-on wiring and hardware troubleshooting on the launch-tower electronics enclosures during integration and night operations, built a multithreaded Python UDP/TCP telemetry router, and co-developed our Yamcs Mission Control ground station UI and Mission DataBase (MDB) with live P&ID views and alarm thresholds."
    ],
    highlights: [
      "High-speed Teensy 3.6 sensor acquisition over I2C, SPI, UART, and Ethernet with on-board SD logging.",
      "Hands-on hardware troubleshooting, harness/enclosure debugging, and sensor/valve interface verification at the launch tower.",
      "Multithreaded Python UDP/TCP telemetry router for real-time command routing and data scaling.",
      "Yamcs Mission Control UI and MDB configured for live anomaly detection during static fires and launch prep."
    ],
    gallery: [
      { src: "assets/images/gse_1.jpg", cap: "Starsailor rocket on the launch tower during night operations." },
      { src: "assets/images/gse_yamcs.jpg", cap: "Yamcs Mission Control ground station showing live P&ID views and real-time telemetry plots during field operations." },
      { src: "assets/images/gse_3.jpg", cap: "Ground Support Electronics enclosure interior (custom PCBs, terminal blocks, and networking)." },
      { src: "assets/images/home_8.jpg", cap: "Hands-on hardware debugging on the GSE enclosure during night operations." }
    ]
  },
  {
    id: "daq-cardiac",
    title: "Custom 4-Layer Mixed-Signal DAQ & Control Board",
    org: "Concordia University Research Lab (Independent Contract) · 2026 – Present",
    thumb: "assets/images/daq_pcb_iso.png",
    summary:
      "Independent hardware and firmware contract completed alongside my full-time role, building a custom 4-layer mixed-signal DAQ board for a cardiac simulator test bench.",
    tech: "KiCad (4-Layer) · Teensy 4.1 · C/C++ · 16-bit ADC / Bipolar DAC · Ethernet · 1 MHz Timer",
    paragraphs: [
      "Taken on as an independent contract alongside my full-time job, I lead this project end-to-end for a Concordia University research lab building a cardiac simulator test bench.",
      "I worked directly with researchers on requirements capture and verification planning, sourced components, captured the schematics, and designed and routed the 4-layer (SIG/GND/PWR/SIG) mixed-signal PCB in KiCad through manufacturing. With the hardware fabricated, I am currently leading real-time embedded firmware development alongside a junior contributor, architecting 20 kHz per channel concurrent Ethernet streaming and SD logging synchronized to a 1 MHz hardware timer."
    ],
    highlights: [
      "Designed and manufactured a 4-layer mixed-signal KiCad PCB integrating Teensy 4.1, 8-channel 16-bit ADC, bipolar DAC, Ethernet, microSD, and protected analog/digital I/O.",
      "Architected a unified 1 MHz hardware timer and timestamping design across analog and digital channels.",
      "Currently leading real-time C/C++ firmware development and mentoring a junior developer, targeting 20 kHz/channel concurrent Ethernet streaming and local SD logging."
    ],
    gallery: [
      { src: "assets/images/daq_pcb_iso.png", cap: "Isometric 3D raytraced render of the 4-layer mixed-signal DAQ and control board.", contain: true },
      { src: "assets/images/daq_pcb_routing.png", cap: "Top and bottom signal-layer copper routing (F.Cu / B.Cu) from the 4-layer SIG/GND/PWR/SIG stackup in KiCad.", contain: true }
    ]
  },
  {
    id: "scrd-leadership",
    title: "Starsailor Avionics & Team Leadership",
    org: "Space Concordia Rocketry Division · 2023 – Present",
    thumb: "assets/images/scrd_team.jpg",
    thumbPos: "center 80%",
    summary:
      "Led the avionics software team through the launch of the Starsailor liquid rocket, transitioning to Avionics Technical Consultant in 2026 once the incoming leads were ready to take over.",
    techHeading: "Focus Areas",
    galleryHeading: "Team & Operations",
    tech: "Avionics Firmware Architecture · Hardware Troubleshooting · Systems Integration · Code Reviews · Mentorship",
    paragraphs: [
      "Over three years as Avionics Software Lead, I directly led avionics software development across our flight computer, ground support electronics, and rocket engine test stand, setting the embedded firmware architecture and writing low-level C/C++ and RTOS code alongside managing a team of engineering students. I guided the avionics software team all the way through the launch of the Starsailor liquid rocket, working heavily on bench and field hardware troubleshooting (isolating wiring faults, sensor bus issues, and board-level bugs alongside firmware bring-up) and coordinating electrical and mechanical interfaces with the propulsion and structures leads.",
      "After launch, I focused on mentoring the incoming leads-in-training until I felt they were ready to carry the team forward independently. In early 2026, I stepped down as lead and transitioned into an Avionics Technical Consultant role, continuing to support multidisciplinary design reviews, hardware schematic feedback, and embedded systems mentorship."
    ],
    highlights: [
      "Led avionics software development and embedded firmware architecture across 3 core systems (flight computer, GSE, and engine test stand) through the launch of the Starsailor liquid rocket.",
      "Managed student firmware developers, ran C/C++ code reviews, and mentored incoming leads-in-training until they were ready to take over the team independently in 2026.",
      "Led hands-on hardware-software troubleshooting during lab bring-up, static-fire campaigns, and launch-tower operations.",
      "Coordinated system-level integration between avionics, propulsion, and mechanical subdivisions, and continue advising on hardware schematics and architecture reviews."
    ],
    gallery: [
      { src: "assets/images/starsailor_launch.jpg", cap: "Starsailor liquid rocket on the launch tower under the northern lights ahead of launch." },
      { src: "assets/images/scrd_team.jpg", cap: "Space Concordia Rocketry Division team with the Starsailor launch vehicle at the launch site.", pos: "center 80%" }
    ]
  },
  {
    id: "uav-capstone",
    title: "UAV Flight Controller Design Capstone",
    org: "Concordia University · 2024",
    thumb: null,
    placeholderTitle: "Quadcopter Dynamics & Control",
    placeholderSub: "MATLAB · Simulink · Simscape Virtual Prototype · PID Attitude Control",
    summary:
      "Derived quadcopter equations of motion, implemented a MATLAB velocity and PID attitude-tracking controller, and validated flight dynamics in a Simscape virtual prototype.",
    tech: "MATLAB · Simulink · Simscape · Flight Dynamics · PID Control",
    paragraphs: [
      "For my Aerospace Engineering capstone, our team designed a small quadcopter platform intended to flight-test emerging aerospace technologies.",
      "My primary contribution was deriving the mathematical equations of motion, implementing the velocity and PID attitude-tracking control loops in MATLAB, and validating closed-loop stability using a Simscape virtual prototype."
    ],
    highlights: [
      "Derived 6-DOF quadcopter flight-dynamics equations of motion.",
      "Implemented and tuned velocity and PID attitude-tracking controllers in MATLAB/Simulink.",
      "Validated flight behavior in a closed-loop Simscape virtual prototype."
    ],
    gallery: []
  }
];

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  grid.innerHTML = PROJECTS.map(p => `
    <article class="project-card" onclick="openProject('${p.id}')">
      ${
        p.thumb
          ? `<img class="project-thumb" src="${p.thumb}" alt="${p.title}" loading="lazy"${p.thumbPos ? ` style="object-position:${p.thumbPos}"` : ""} />`
          : `<div class="project-thumb-placeholder"><strong>${p.placeholderTitle}</strong><span>${p.placeholderSub}</span></div>`
      }
      <div class="project-info">
        <div class="project-meta">${p.org}</div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="project-tech">${p.tech}</div>
      </div>
    </article>
  `).join("");
}

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById("modalOrg").textContent = p.org;
  document.getElementById("modalBody").innerHTML = `
    <h2 id="modalTitle">${p.title}</h2>
    ${p.paragraphs.map(par => `<p>${par}</p>`).join("")}
    <h4>Key Contributions</h4>
    <ul>${p.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
    <h4>${p.techHeading || "Stack &amp; Hardware"}</h4>
    <p style="font-size:13.5px;color:var(--faint);">${p.tech}</p>
    ${
      p.gallery.length
        ? `<h4>${p.galleryHeading || "Hardware Photos"}</h4>
           <div class="gallery">
             ${p.gallery.map(g => `<figure><img class="${[g.contain ? "contain-img" : "", g.dark ? "dark-bg" : ""].filter(Boolean).join(" ")}" src="${g.src}" alt="${g.cap}"${g.pos ? ` style="object-position:${g.pos}"` : ""} /><figcaption>${g.cap}</figcaption></figure>`).join("")}
           </div>`
        : ""
    }
  `;
  document.getElementById("modalBackdrop").classList.add("open");
  document.getElementById("projectModal").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("projectModal").classList.remove("open");
}

document.getElementById("closeModalBtn").onclick = closeModal;
document.getElementById("modalBackdrop").onclick = closeModal;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

renderProjects();
