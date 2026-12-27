const repoRoot = 'https://raw.githubusercontent.com/anilsenapati964-rgb';
const detailProjects = {
  helmet: {
    title: 'Smart Safety Helmet', category: 'EMBEDDED SYSTEMS · ESP32',
    summary: 'An ESP32-based industrial safety helmet prototype with sensor monitoring and a live web dashboard.',
    description: 'The prototype brings helmet orientation and environmental readings into a browser dashboard. The repository includes ESP32 firmware, dashboard code, hardware diagrams, and prototype photos.',
    points: ['Displays live helmet orientation with a Three.js visual.', 'Reads temperature, humidity, and gas sensor values.', 'Relays ESP32 readings to the dashboard over a local WebSocket connection.', 'Includes a live camera panel in the dashboard.'],
    stack: ['ESP32', 'MPU9250', 'DHT11', 'MQ2', 'MQ135', 'Three.js', 'WebSocket'],
    repo: 'https://github.com/anilsenapati964-rgb/smart-safety-helmet', visual: 'visual-one', label: 'HELMET SENSOR SYSTEM', art: 'LIVE<br>SAFETY',
    media: [
      { src: `${repoRoot}/smart-safety-helmet/main/Hardware/Prototype_Images/30dd174f-0827-4877-a984-5e7651d73599.jpg`, alt: 'Smart safety helmet prototype photo' },
      { src: `${repoRoot}/smart-safety-helmet/main/Hardware/Prototype_Images/74d6da5b-c32b-4a8a-80b5-13c39045d5bd.jpg`, alt: 'Second view of the smart safety helmet prototype' },
      { src: `${repoRoot}/smart-safety-helmet/main/Figures/system_architecture.png`, alt: 'System architecture diagram for the safety helmet' },
    ],
    demoUrl: 'https://smart-helmet-dashboard-coral.vercel.app',
    resources: [
      { title: 'Helmet dashboard repository', url: 'https://github.com/anilsenapati964-rgb/Smart-Helmet-Dashboard' },
      { title: 'Helmet model asset repository', url: 'https://github.com/anilsenapati964-rgb/helmet-model' },
      { title: 'Helmet server repository', url: 'https://github.com/anilsenapati964-rgb/SmartHelmetServer' },
    ],
  },
  roads: {
    title: 'Road Safety Detection', category: 'EDGE AI · ROAD SAFETY',
    summary: 'A proof-of-concept that combines road image analysis with vibration data to identify potholes and uneven surfaces for two-wheeler riders.',
    description: 'This project explores an edge AI approach to road hazard detection. The repository describes a laptop-based demo using road images and simulated vibration data, with Edge Impulse for model development. It is presented as a proof of concept that can be extended to hardware.',
    points: ['Uses image analysis to recognize road surface hazards.', 'Combines image results with simulated vibration readings.', 'Explores Edge Impulse models for low-power edge deployment.', 'Keeps the detection concept local to reduce reliance on cloud response.'],
    stack: ['Edge AI', 'Edge Impulse', 'Image analysis', 'Sensor fusion', 'Python'],
    repo: 'https://github.com/anilsenapati964-rgb/Smart-Road-Safety-Pothole-Hazard-Detection-for-Two-Wheelers', visual: 'visual-two', label: 'IMAGE + VIBRATION', art: 'ROAD<br>HAZARDS',
    media: [],
    resources: [{ title: 'Open the project notebook', url: 'https://github.com/anilsenapati964-rgb/Smart-Road-Safety-Pothole-Hazard-Detection-for-Two-Wheelers/blob/main/chapter_appendix-tools-for-deep-learning/jupyter.ipynb' }],
  },
  home: {
    title: 'IoT Smart Home', category: 'IOT · ESP32',
    summary: 'A Wi-Fi connected ESP32 project for remotely controlling household appliances through a local web interface.',
    description: 'The ESP32 hosts a local web server and switches connected appliances through relay modules. The repository includes the circuit diagram, firmware, and project report.',
    points: ['Controls connected appliances from a browser on the same Wi-Fi network.', 'Uses relay modules to switch an AC bulb and fan.', 'Shows device status for remote monitoring.', 'Includes a wiring diagram and project documentation.'],
    stack: ['ESP32', 'Wi-Fi', 'Relay module', 'Local web server', 'HTML'],
    repo: 'https://github.com/anilsenapati964-rgb/IoT-Smart-Home-Automation-Using-ESP32', visual: 'visual-three', label: 'ESP32 · HOME CONTROL', art: 'SMART<br>HOME',
    media: [{ src: `${repoRoot}/IoT-Smart-Home-Automation-Using-ESP32/main/Circuit_Diagram/home_automation_circuit.png.png`, alt: 'Circuit diagram for the ESP32 smart home system' }],
    resources: [{ title: 'Read the project report', url: 'https://github.com/anilsenapati964-rgb/IoT-Smart-Home-Automation-Using-ESP32/blob/main/Report/Smart_Home_Automation_Report.pdf' }],
  },
  sdr: {
    title: 'GNU Radio & SDR Labs', category: 'SOFTWARE DEFINED RADIO',
    summary: 'A collection of radio communication experiments using GNU Radio, PlutoSDR, and RTL-SDR.',
    description: 'The lab repository documents experiments in modulation, synchronization, sampling, and receiver design. It is a useful record of practical work with software defined radio tools and SDR hardware.',
    points: ['Doppler effect experiment using PlutoSDR.', 'QPSK transceiver and OOK/ASK communication.', 'Sampling theorem and pulse shaping experiments.', 'Frequency locked loop, symbol timing, and Costas loop synchronization.'],
    stack: ['GNU Radio', 'PlutoSDR', 'RTL-SDR', 'libiio'],
    repo: 'https://github.com/anilsenapati964-rgb/GNU-Radio-SDR-Lab-Manuals', visual: 'visual-four', label: 'SIGNAL EXPERIMENTS', art: 'SIGNALS<br>& SYSTEMS',
    media: [],
    resources: Array.from({ length: 8 }, (_, index) => ({ title: `Experiment ${String(index + 1).padStart(2, '0')} report`, url: `https://github.com/anilsenapati964-rgb/GNU-Radio-SDR-Lab-Manuals/blob/main/Experiment-${String(index + 1).padStart(2, '0')}-${['Doppler-Effect', 'QPSK-Transceiver', 'Sampling-Theorem', 'OOK-ASK', 'Pulse-Shaping-Matched-Filter', 'Frequency-Locked-Loop', 'Symbol-Timing-Recovery', 'Costas-Loop'][index]}/exp_${index + 1}.pdf` })),
  },
  parking: {
    title: 'Smart Parking System', category: 'IOT · ESP32-S3',
    summary: 'An ESP32-S3 system that monitors three parking slots, displays local status, and provides remote monitoring through Blynk.',
    description: 'IR sensors detect whether each slot is occupied. The system reports status on an OLED and Blynk dashboard, uses LEDs for slot indication, and controls a servo gate.',
    points: ['Monitors three parking slots in real time with IR sensors.', 'Displays local status on an OLED screen and LEDs.', 'Controls an entry gate with a servo motor.', 'Shows remote status and parking history in Blynk.'],
    stack: ['ESP32-S3', 'IR sensors', 'OLED', 'Servo motor', 'Blynk'],
    repo: 'https://github.com/anilsenapati964-rgb/Smart-Parking-System-ESP32', visual: 'visual-one', label: 'LIVE PARKING DEMO', art: 'SMART<br>PARKING',
    media: [
      { src: `${repoRoot}/Smart-Parking-System-ESP32/main/Images/smart_parking_blynk_demo.gif`, alt: 'Animated Blynk dashboard demo for the smart parking project' },
      { src: `${repoRoot}/Smart-Parking-System-ESP32/main/Images/parking_web.png`, alt: 'Smart parking project web dashboard' },
    ],
    resources: [{ title: 'Watch the simulation video', url: 'https://github.com/anilsenapati964-rgb/Smart-Parking-System-ESP32/blob/main/videos/simulation_demo.mp4' }],
  },
  'voice-home': {
    title: 'Voice-Controlled Home Automation', category: 'IOT · VOICE CONTROL',
    summary: 'An ESP32 home automation prototype that routes Google Assistant voice commands through Sinric Pro to connected devices.',
    description: 'Voice commands pass from Google Assistant to Sinric Pro, then reach the ESP32 over Wi-Fi. In the demonstration, red, green, and blue LEDs represent appliances. The README reports successful command response in the demo, without publishing a measured latency value.',
    points: ['Connects an ESP32 to the Sinric Pro cloud service.', 'Routes Google Assistant voice commands to device GPIO controls.', 'Uses three LEDs as appliance stand-ins in the prototype.', 'Includes a circuit design, demonstration GIF, and project report.'],
    stack: ['ESP32', 'Google Assistant', 'Sinric Pro', 'Wi-Fi', 'Arduino'],
    repo: 'https://github.com/anilsenapati964-rgb/Voice-Controlled-Home-Automation-Using-ESP32', visual: 'visual-three', label: 'VOICE · CLOUD · ESP32', art: 'VOICE<br>CONTROL',
    media: [
      { src: `${repoRoot}/Voice-Controlled-Home-Automation-Using-ESP32/main/Demo_Video/demo_gif.gif`, alt: 'Voice-controlled home automation software demo' },
      { src: `${repoRoot}/Voice-Controlled-Home-Automation-Using-ESP32/main/Circuit_Diagram/circuit_ide.png`, alt: 'Voice-controlled home automation circuit diagram' },
    ],
    resources: [
      { title: 'Watch the project demonstration', url: 'https://drive.google.com/file/d/1QVRz4gogtG4Z4sCtLEmQrsCyxuU_RzDf/view?usp=drive_link' },
      { title: 'Open the Cirkit circuit design', url: 'https://app.cirkitdesigner.com/project/2cec41bb-1c39-4b16-9860-44c97c1b7325' },
      { title: 'Read the project report', url: 'https://github.com/anilsenapati964-rgb/Voice-Controlled-Home-Automation-Using-ESP32/blob/main/Report/voice-controlled.pdf' },
    ],
  },
  'indus-ai': {
    title: 'INDUS-AI', category: 'AI · PREDICTIVE MAINTENANCE',
    summary: 'An industrial digital-twin and predictive-maintenance demonstration with a React interface and FastAPI backend.',
    description: 'The repository combines a machine simulator, synthetic telemetry, an included predictive-maintenance model, and a dashboard for machine status and maintenance insights. It is structured as a frontend and backend application.',
    points: ['Shows machine health and simulator status in a dashboard.', 'Includes an API for predictions, simulation controls, and maintenance insights.', 'Ships with a predictive-maintenance model and synthetic telemetry.', 'Includes architecture, API, AI pipeline, and demo-flow documentation.'],
    stack: ['React', 'Vite', 'FastAPI', 'Python', 'Predictive maintenance', 'Digital twin'],
    repo: 'https://github.com/anilsenapati964-rgb/INDUS-AI', visual: 'visual-four', label: 'INDUSTRIAL DIGITAL TWIN', art: 'INDUS<br>AI',
    media: [{ src: `${repoRoot}/INDUS-AI/main/frontend/src/assets/hero.png`, alt: 'INDUS-AI industrial digital twin project visual' }],
    resources: [
      { title: 'Read the system architecture', url: 'https://github.com/anilsenapati964-rgb/INDUS-AI/blob/main/docs/Architecture.md' },
      { title: 'Review the API documentation', url: 'https://github.com/anilsenapati964-rgb/INDUS-AI/blob/main/docs/API.md' },
    ],
  },
  'olfact-ai': {
    title: 'OLFACT-AI', category: 'AI · ELECTRONIC NOSE',
    summary: 'An electronic-nose software simulation that analyzes sensor time series and classifies virtual scan results.',
    description: 'The pipeline applies baseline correction and feature extraction to a reduced dataset of electronic-nose readings from tomato plants exposed to Thrips palmi, then runs a Random Forest model and presents the result in a virtual scan dashboard. The repository reports 95.71% accuracy on its held-out dataset split; this is not a field-accuracy claim.',
    points: ['Processes time-series electronic-nose readings.', 'Uses baseline correction and feature extraction before classification.', 'Presents a virtual scan dashboard for Control, Low, Medium, High, and Mechanical classes.', 'Includes a confusion matrix and metrics file for the dataset holdout.'],
    stack: ['Python', 'Streamlit', 'Random Forest', 'Time-series analysis', 'Electronic nose'],
    repo: 'https://github.com/anilsenapati964-rgb/OLFACT-AI', demoUrl: 'https://olfact-ai-8az56e9cewvqf6kiubbbm3.streamlit.app/', visual: 'visual-two', label: 'E-NOSE · HOLDOUT RESULTS', art: 'OLFACT<br>AI',
    media: [{ src: `${repoRoot}/OLFACT-AI/main/results/confusion_matrix.png`, alt: 'OLFACT-AI held-out dataset confusion matrix' }],
    story: {
      challenge: 'Explore whether electronic-nose sensor time series can be turned into a useful virtual scan result.',
      approach: 'Apply baseline correction and feature extraction, then classify the reduced tomato-plant dataset with a Random Forest.',
      outcome: 'The repository reports 95.71% accuracy on its held-out 20% dataset split, shown alongside a virtual scan dashboard.',
      boundary: 'This is a software simulation and dataset result, not a field-accuracy claim or a deployed physical e-nose.',
    },
    resources: [{ title: 'View model metrics', url: 'https://github.com/anilsenapati964-rgb/OLFACT-AI/blob/main/results/metrics.json' }],
  },
  spectrasafe: {
    title: 'SpectraSafe', category: 'AI · SOFTWARE SIMULATION',
    summary: 'A runnable software prototype that demonstrates a pseudo-hyperspectral food-screening workflow using ordinary RGB images.',
    description: 'SpectraSafe derives 12 simulated spectral-like bands from RGB images, extracts features, classifies procedural demo data, and visualizes a virtual PASS/FLAG routing decision. This is a software simulation: it does not use a hyperspectral camera or conveyor hardware, and its scores are not validated food-safety measurements.',
    points: ['Accepts sample, uploaded, and optional webcam images.', 'Builds a simulated 12-band image cube from RGB inputs.', 'Displays spectral-like signatures and a virtual PASS/FLAG route.', 'Includes a separate animated 3D inspection-line simulation.'],
    stack: ['Python', 'Streamlit', 'Image processing', 'Pseudo-HSI', 'Random Forest'],
    repo: 'https://github.com/anilsenapati964-rgb/spectrasafe-prototype', demoUrl: 'https://spectrasafe-prototype.streamlit.app/', visual: 'visual-three', label: 'SOFTWARE PROTOTYPE · SIMULATION', art: 'SPECTRA<br>SAFE',
    media: [{ src: `${repoRoot}/spectrasafe-prototype/main/static/industrial_conveyor.jpg`, alt: 'Industrial conveyor concept image used by SpectraSafe' }],
    story: {
      challenge: 'Show how an inline food-screening workflow might look before the proposed hardware exists.',
      approach: 'Use ordinary RGB images to derive 12 simulated spectral-like bands and classify procedural demo features.',
      outcome: 'The app demonstrates a virtual PASS/FLAG decision and an animated inspection-line flow.',
      boundary: 'No hyperspectral camera or conveyor is connected. Its demo scores are not validated food-safety measurements.',
    },
    resources: [{ title: 'Read the simulation notes', url: 'https://github.com/anilsenapati964-rgb/spectrasafe-prototype' }],
  },
  fleetguard: {
    title: 'FleetGuard AI', category: 'PREDICTIVE MAINTENANCE · STREAMLIT',
    summary: 'An end-to-end, reproducible predictive-maintenance prototype for NASA C-MAPSS FD001 turbofan degradation data.',
    description: 'FleetGuard builds rolling sensor features, estimates remaining useful life with a Random Forest regressor, screens statistical outliers with Isolation Forest, and creates rule-based maintenance triage. It runs on simulated turbofan benchmark data and is not connected to live fleet telemetry or a maintenance system.',
    points: ['Uses NASA C-MAPSS FD001 simulated turbofan data.', 'Keeps validation engines separate from training engines.', 'Shows remaining-useful-life estimates and anomaly screening.', 'Creates local work-order recommendations for human review.'],
    stack: ['Python', 'Streamlit', 'Random Forest', 'Isolation Forest', 'NASA C-MAPSS'],
    repo: 'https://github.com/anilsenapati964-rgb/fleetguard-ai', demoUrl: 'https://fleetguard-ai.streamlit.app/', visual: 'visual-four', label: 'NASA C-MAPSS · FD001', art: 'FLEET<br>GUARD',
    media: [{ src: 'assets/fleetguard-flow.svg', alt: 'FleetGuard AI prototype workflow from simulated sensor data to human-reviewed maintenance triage' }],
    story: {
      challenge: 'Turn a simulated turbofan engine’s sensor history into a clear maintenance review signal.',
      approach: 'Create rolling sensor features, estimate remaining useful life with Random Forest, and screen outliers with Isolation Forest.',
      outcome: 'A Streamlit dashboard explores engine histories, prediction reports, anomaly signals, and configurable triage bands.',
      boundary: 'NASA C-MAPSS is simulated benchmark data. The app has no live fleet feed; anomalies are screening signals and recommendations need human review.',
    },
    resources: [{ title: 'Read the project documentation', url: 'https://github.com/anilsenapati964-rgb/fleetguard-ai' }],
  },
  'pressure-lab': {
    title: 'RR Pressure Lab', category: 'DATA · INTERACTIVE DASHBOARD',
    summary: 'An interactive Rajasthan Royals IPL 2027 auction-research dashboard for comparing player pressure performance.',
    description: 'The dashboard creates a pressure-state shortlist from supplied IPL and T20I ball-by-ball records. It compares adjusted rankings with each player’s observed pressure performance and personal baseline, showing 10 batters and 10 bowlers.',
    points: ['Ranks 20 players across batting and bowling views.', 'Compares pressure-state performance with player baselines.', 'Uses a stated 2022–2026 data window.', 'Designed as auction research support, not a claim of guaranteed player outcomes.'],
    stack: ['HTML', 'JavaScript', 'Data analysis', 'Interactive visualization'],
    repo: 'https://github.com/anilsenapati964-rgb/rr-pressure-lab', visual: 'visual-two', label: 'RAJASTHAN ROYALS · IPL 2027', art: 'PRESSURE<br>LAB',
    media: [],
    resources: [],
  },
};

const detailRoot = document.querySelector('[data-project-detail]');
if (detailRoot) {
  const id = new URLSearchParams(location.search).get('id');
  const project = detailProjects[id];
  if (!project) {
    document.title = 'Project not found — Anil Kumar Senapati';
    detailRoot.innerHTML = '<a class="back-link" href="projects.html">← All projects</a><h1 class="page-title">Project <em>not found.</em></h1><p class="page-lede">Choose a project from the gallery to see its details.</p><a class="button primary" href="projects.html">Browse projects <span>↗</span></a>';
  } else {
    document.title = `${project.title} — Anil Kumar Senapati`;
    detailRoot.querySelector('[data-detail-category]').textContent = project.category;
    detailRoot.querySelector('[data-detail-title]').textContent = project.title;
    detailRoot.querySelector('[data-detail-summary]').textContent = project.summary;
    detailRoot.querySelector('[data-detail-description]').textContent = project.description;
    const storySection = detailRoot.querySelector('[data-detail-story]');
    if (project.story && storySection) {
      storySection.hidden = false;
      for (const [key, value] of Object.entries(project.story)) {
        const node = storySection.querySelector(`[data-story-${key}]`);
        if (node) node.textContent = value;
      }
    }
    detailRoot.querySelector('[data-detail-repo]').href = project.repo;
    const demoLink = detailRoot.querySelector('[data-detail-demo]');
    if (project.demoUrl) {
      demoLink.href = project.demoUrl;
      demoLink.hidden = false;
    }
    detailRoot.querySelector('[data-detail-points]').innerHTML = project.points.map((point) => `<li>${point}</li>`).join('');
    detailRoot.querySelector('[data-detail-stack]').innerHTML = project.stack.map((item) => `<span>${item}</span>`).join('');
    const resourceSection = detailRoot.querySelector('[data-detail-resources-section]');
    if (project.resources.length) {
      detailRoot.querySelector('[data-detail-resources]').innerHTML = project.resources.map((item) => `<a href="${item.url}" target="_blank" rel="noreferrer">${item.title}<span>↗</span></a>`).join('');
    } else {
      resourceSection.remove();
    }
    detailRoot.querySelector('[data-detail-visual]').classList.add(project.visual);
    detailRoot.querySelector('[data-detail-visual]').innerHTML = `<span class="detail-visual-label">${project.label}</span><span class="detail-visual-art">${project.art}</span>`;
    const mediaSection = detailRoot.querySelector('[data-detail-media-section]');
    if (project.media.length) {
      detailRoot.querySelector('[data-detail-media]').innerHTML = project.media.map((image) => `<figure><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"><figcaption>${image.alt}</figcaption></figure>`).join('');
    } else {
      mediaSection.remove();
    }
  }
}
