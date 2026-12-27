const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a[href]').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});

const profilePhotoSlot = document.querySelector('[data-profile-photo]');
const profilePhoto = profilePhotoSlot?.querySelector('img');
profilePhoto?.addEventListener('load', () => profilePhotoSlot.classList.add('has-photo'));
profilePhoto?.addEventListener('error', () => profilePhotoSlot.classList.remove('has-photo'));
if (profilePhoto?.complete && profilePhoto.naturalWidth > 0) profilePhotoSlot.classList.add('has-photo');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const projects = [
  { id: 'helmet', title: 'Smart Safety Helmet', category: 'embedded', categoryLabel: 'Embedded systems', description: 'ESP32 based personal safety concept.', stack: 'ESP32 · Safety technology', url: 'project.html?id=helmet', demoUrl: 'https://smart-helmet-dashboard-coral.vercel.app/', live: true, image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/smart-safety-helmet/main/Hardware/Prototype_Images/30dd174f-0827-4877-a984-5e7651d73599.jpg', imageType: 'helmet-photo', alt: 'Smart safety helmet hardware prototype', visual: 'visual-one', label: 'ESP32 · PERSONAL SAFETY', art: 'SMART<br>SAFETY', stamp: 'SAFE<br>01' },
  { id: 'roads', title: 'Road Safety Detection', category: 'ai', categoryLabel: 'Edge AI', description: 'Pothole and hazard detection for two-wheelers.', stack: 'Edge AI · Hazard detection', url: 'project.html?id=roads', visual: 'visual-two', label: 'ROAD SENSE', art: 'Safer<br><em>rides ahead.</em>', stamp: 'HAZARD<br>DETECTION' },
  { id: 'home', title: 'IoT Smart Home', category: 'iot', categoryLabel: 'IoT', description: 'Remote monitoring and control of household appliances.', stack: 'ESP32 · Wi-Fi · Home automation', url: 'project.html?id=home', image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/IoT-Smart-Home-Automation-Using-ESP32/main/Circuit_Diagram/home_automation_circuit.png.png', imageType: 'diagram-photo', alt: 'ESP32 smart home circuit diagram', visual: 'visual-three', label: 'CONNECTED HOME', art: 'SMART<br>HOME', stamp: 'REMOTE<br>CONTROL' },
  { id: 'sdr', title: 'GNU Radio & SDR Labs', category: 'radio', categoryLabel: 'Radio', description: 'Software defined radio laboratory experiments.', stack: 'GNU Radio · PlutoSDR · RTL-SDR', url: 'project.html?id=sdr', visual: 'visual-four', label: 'SOFTWARE DEFINED RADIO', art: 'Signals<br>& Systems', stamp: 'RTL<br>SDR' },
  { id: 'parking', title: 'Smart Parking System', category: 'iot', categoryLabel: 'IoT', description: 'ESP32-S3 parking prototype with live status and gate control.', stack: 'IR sensors · OLED · Servo · Blynk', url: 'project.html?id=parking', image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/Smart-Parking-System-ESP32/main/Images/smart_parking_blynk_demo.gif', imageType: 'diagram-photo', alt: 'Animated smart parking Blynk dashboard demo', visual: 'visual-one', label: 'ESP32-S3 · IOT', art: 'SMART<br>PARKING', stamp: 'PARK<br>01' },
  { id: 'voice-home', title: 'Voice-Controlled Home', category: 'iot', categoryLabel: 'IoT', description: 'Google Assistant voice commands routed through Sinric Pro to ESP32.', stack: 'ESP32 · Google Assistant · Sinric Pro', url: 'project.html?id=voice-home', image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/Voice-Controlled-Home-Automation-Using-ESP32/main/Demo_Video/demo_gif.gif', imageType: 'diagram-photo', alt: 'Animated demo of voice-controlled ESP32 home automation', visual: 'visual-three', label: 'VOICE · CLOUD · ESP32', art: 'VOICE<br>CONTROL', stamp: 'HOME<br>IOT' },
  { id: 'indus-ai', title: 'INDUS-AI', category: 'ai', categoryLabel: 'Predictive maintenance', description: 'Industrial digital-twin dashboard with predictive maintenance insights.', stack: 'React · FastAPI · Machine learning', url: 'project.html?id=indus-ai', image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/INDUS-AI/main/frontend/src/assets/hero.png', imageType: 'cover-photo', alt: 'INDUS-AI industrial digital twin interface artwork', visual: 'visual-four', label: 'INDUSTRIAL DIGITAL TWIN', art: 'INDUS<br>AI', stamp: 'PREDICT<br>01' },
  { id: 'olfact-ai', title: 'OLFACT-AI', category: 'ai', categoryLabel: 'AI · Electronic nose', description: 'Electronic-nose time-series analysis with a virtual scan dashboard.', stack: 'Python · Streamlit · Random Forest', url: 'project.html?id=olfact-ai', demoUrl: 'https://olfact-ai-8az56e9cewvqf6kiubbbm3.streamlit.app/', live: true, image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/OLFACT-AI/main/results/confusion_matrix.png', imageType: 'diagram-photo', alt: 'OLFACT-AI model confusion matrix', visual: 'visual-two', label: 'E-NOSE · MODEL RESULTS', art: 'OLFACT<br>AI', stamp: 'MODEL<br>01' },
  { id: 'spectrasafe', title: 'SpectraSafe', category: 'ai', categoryLabel: 'AI · Simulation', description: 'A simulated pseudo-hyperspectral food-screening workflow.', stack: 'Streamlit · Image processing · Random Forest', url: 'project.html?id=spectrasafe', demoUrl: 'https://spectrasafe-prototype.streamlit.app/', live: true, image: 'https://raw.githubusercontent.com/anilsenapati964-rgb/spectrasafe-prototype/main/static/industrial_conveyor.jpg', imageType: 'cover-photo', alt: 'Industrial conveyor concept image used in the SpectraSafe simulation', visual: 'visual-three', label: 'SOFTWARE PROTOTYPE', art: 'SPECTRA<br>SAFE', stamp: 'SIM<br>ONLY' },
  { id: 'fleetguard', title: 'FleetGuard AI', category: 'ai', categoryLabel: 'Predictive maintenance', description: 'Predictive maintenance prototype using NASA C-MAPSS FD001 turbofan degradation data.', stack: 'Python · Streamlit · Random Forest · Isolation Forest', url: 'project.html?id=fleetguard', demoUrl: 'https://fleetguard-ai.streamlit.app/', live: true, image: 'assets/fleetguard-flow.svg', imageType: 'cover-photo', alt: 'Diagram of FleetGuard sensor data, model screening, and human-reviewed maintenance triage', visual: 'visual-four', label: 'NASA C-MAPSS · FD001', art: 'FLEET<br>GUARD', stamp: 'RUL<br>01' },
  { id: 'pressure-lab', title: 'RR Pressure Lab', category: 'web', categoryLabel: 'Interactive dashboard', description: 'Rajasthan Royals IPL 2027 auction research and pressure-state shortlist.', stack: 'HTML · JavaScript · Data visualization', url: 'project.html?id=pressure-lab', visual: 'visual-two', label: 'IPL 2027 · RESEARCH', art: 'RR<br>PRESSURE', stamp: 'PLAYER<br>LAB' },
];

projects.sort((a, b) => Number(Boolean(b.live)) - Number(Boolean(a.live)));

const grid = document.querySelector('[data-project-grid]');
if (grid) {
  const count = document.querySelector('[data-project-count]');
  const search = document.querySelector('[data-project-search]');
  let activeFilter = 'all';
  const renderProjects = () => {
    const query = (search?.value || '').trim().toLowerCase();
    const visible = projects.filter((project) => {
      const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
      const content = `${project.title} ${project.description} ${project.stack} ${project.categoryLabel}`.toLowerCase();
      return matchesCategory && (!query || content.includes(query));
    });
    if (count) count.textContent = String(visible.length).padStart(2, '0');
    grid.innerHTML = visible.length ? visible.map((project, index) => `
      <article class="project reveal" style="--delay:${index * 65}ms">
      <a class="project-main" href="${project.url}">
        <div class="project-visual ${project.visual} gallery-art">
          ${project.image ? `<img class="project-photo ${project.imageType}" src="${project.image}" alt="${project.alt}" loading="lazy" decoding="async">` : ''}
          <span class="gallery-eyebrow">${project.label}</span>
          ${project.live ? '<span class="gallery-live">LIVE DEMO</span>' : ''}
          ${!project.image ? `<span class="gallery-type">${project.art}</span><span class="gallery-stamp">${project.stamp}</span>` : ''}
          <span class="gallery-category">${project.categoryLabel}</span>
        </div>
        <div class="project-info"><div><h2>${project.title}</h2><p>${project.stack}</p></div><span class="project-year">PROJECT DETAILS <i>↗</i></span></div>
        <p class="gallery-description">${project.description}</p>
      </a>
      ${project.demoUrl ? `<a class="gallery-demo-link" href="${project.demoUrl}" target="_blank" rel="noreferrer">OPEN LIVE APP <span>↗</span></a>` : ''}
      </article>`).join('') : '<p class="empty-projects">No projects match that search. Try another word or choose All.</p>';
    requestAnimationFrame(() => grid.querySelectorAll('.reveal').forEach((card) => card.classList.add('visible')));
  };
  renderProjects();
  document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('active', item === button));
    activeFilter = button.dataset.filter;
    renderProjects();
  }));
  search?.addEventListener('input', renderProjects);
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.project:not(.reveal), .about-inner, .contact-card').forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
}
