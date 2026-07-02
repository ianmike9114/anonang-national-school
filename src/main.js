// Main JavaScript for Anonang National High School Website

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initHeaderScroll();
  initStatsCounter();
  initGalleryFilter();
  initMockPortal();
  initContactForm();
  initVmgoTabs();
  initScrollToTop();
  initScrollSpy();
  initScrollReveal();
});

/* ==========================================================================
   Theme Management (Light / Dark Mode)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(themeToggle, storedTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(themeToggle, newTheme);
    showToast(`Switched to ${newTheme} mode`, 'success');
  });
}

function updateThemeIcon(btn, theme) {
  if (!btn) return;
  if (theme === 'dark') {
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  } else {
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
  }
}

/* ==========================================================================
   Mobile Navigation Menu
   ========================================================================== */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (!mobileToggle || !navMenu) return;
  
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    if (navMenu.classList.contains('mobile-open')) {
      mobileToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    } else {
      mobileToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    }
  });
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('mobile-open');
      mobileToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      
      navLinks.forEach(nl => nl.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

/* ==========================================================================
   Header Scroll Styling
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      header.style.backgroundColor = 'var(--bg-glass)';
      header.style.backdropFilter = 'blur(16px)';
    } else {
      header.classList.remove('scrolled');
      header.style.backgroundColor = 'transparent';
      header.style.backdropFilter = 'none';
    }
  });
}

/* ==========================================================================
   VMGO Tabs Switcher
   ========================================================================== */
function initVmgoTabs() {
  const tabs = document.querySelectorAll('.vmgo-tab');
  const content = document.getElementById('vmgo-text');
  
  const textData = {
    vision: "We dream of Filipinos who passionately love their country and whose values and competencies enable them to realize their full potential and contribute meaningfully to nation-building. As a learner-centered public institution, the Department of Education continuously improves itself to better serve its stakeholders.",
    mission: "To protect and promote the right of every Filipino to quality, equitable, culture-based, and complete basic education where: Students learn in a child-friendly, gender-sensitive, safe, and motivating environment. Teachers facilitate learning and constantly nurture every learner. Administrators and staff, as stewards of the institution, ensure an enabling and supportive environment for effective learning to happen. Family, community, and other stakeholders are actively engaged and share responsibility for developing life-long learners.",
    core: "Anonang National High School actively upholds the DepEd Core Values: <strong>Maka-Diyos</strong> (God-fearing), <strong>Maka-tao</strong> (Humane), <strong>Makakalikasan</strong> (Environment-friendly), and <strong>Makabansa</strong> (Patriotic). These guideposts direct all school activities, student developments, and educator goals."
  };
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const type = tab.getAttribute('data-tab');
      if (content && textData[type]) {
        content.style.opacity = 0;
        setTimeout(() => {
          content.innerHTML = textData[type];
          content.style.opacity = 1;
        }, 150);
      }
    });
  });
}

/* ==========================================================================
   Stats Counter Animation
   ========================================================================== */
function initStatsCounter() {
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statsSection || statNumbers.length === 0) return;
  
  let animated = false;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animateNumbers();
        animated = true;
      }
    });
  }, { threshold: 0.5 });
  
  observer.observe(statsSection);
  
  function animateNumbers() {
    statNumbers.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const suffix = stat.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepValue = target / steps;
      const intervalTime = duration / steps;
      
      const counter = setInterval(() => {
        current += stepValue;
        if (current >= target) {
          stat.textContent = target.toLocaleString() + suffix;
          clearInterval(counter);
        } else {
          stat.textContent = Math.floor(current).toLocaleString() + suffix;
        }
      }, intervalTime);
    });
  }
}

/* ==========================================================================
   Gallery Filtering
   ========================================================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   Mock Student / Teacher Portal
   ========================================================================== */
function initMockPortal() {
  const loginForm = document.getElementById('portal-login-form');
  const authSection = document.getElementById('portal-auth');
  const dashboardSection = document.getElementById('portal-dashboard');
  const logoutBtn = document.getElementById('portal-logout');
  
  // Dashboard views
  const dashboardNavBtns = document.querySelectorAll('.portal-nav-btn[data-pane]');
  const dashboardPanes = document.querySelectorAll('.portal-pane');
  
  // Checkbox requirements tracker in admission simulator
  const simForm = document.getElementById('admission-sim-form');
  
  if (!loginForm) return;

  // Mock database
  const accounts = {
    '300274123456': { password: 'password', name: 'Juan dela Cruz', role: 'Student', details: 'Grade 10 - Rizal', lrn: '300274123456' },
    '1972001': { password: 'password', name: 'Mrs. Maria Santos', role: 'Teacher', details: 'Grade 10 - Rizal Adviser', lrn: 'Emp ID: 1972001' }
  };

  // Login event
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const lrnInput = document.getElementById('portal-lrn').value.trim();
    const passwordInput = document.getElementById('portal-password').value;
    
    const account = accounts[lrnInput];
    
    if (account && account.password === passwordInput) {
      // Login success
      showToast(`Welcome back, ${account.name}!`, 'success');
      setupDashboard(account);
      authSection.style.display = 'none';
      dashboardSection.style.display = 'grid';
    } else {
      // Login failed
      showToast('Invalid LRN/Employee ID or password. Hint: Check yellow tips box.', 'error');
    }
  });

  // Logout event
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      showToast('Logged out successfully', 'success');
      authSection.style.display = 'flex';
      dashboardSection.style.display = 'none';
      loginForm.reset();
    });
  }

  // Dashboard Tab Switching
  dashboardNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dashboardNavBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const paneId = btn.getAttribute('data-pane');
      dashboardPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `pane-${paneId}`) {
          pane.classList.add('active');
        }
      });
    });
  });

  // Setup profile headers dynamically
  function setupDashboard(account) {
    const avatar = document.getElementById('user-avatar');
    const nameLabel = document.getElementById('user-name');
    const roleLabel = document.getElementById('user-role');
    const greetingLabel = document.getElementById('portal-greeting');
    
    if (avatar) avatar.textContent = account.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    if (nameLabel) nameLabel.textContent = account.name;
    if (roleLabel) roleLabel.textContent = account.details;
    if (greetingLabel) greetingLabel.textContent = `Hello, ${account.name}!`;

    // Dynamic data population based on role
    const gradesPane = document.getElementById('pane-grades');
    const schedPane = document.getElementById('pane-schedule');
    
    if (account.role === 'Student') {
      gradesPane.innerHTML = `
        <h3 class="portal-pane-title">Academic Grades (SY 2025-2026)</h3>
        <div class="grades-grid">
          <div class="grades-summary-cards">
            <div class="g-card">
              <h5>General Average</h5>
              <span>92.38</span>
            </div>
            <div class="g-card">
              <h5>Attendance Rate</h5>
              <span>98%</span>
            </div>
            <div class="g-card">
              <h5>Rank in Section</h5>
              <span>Top 5 / 45</span>
            </div>
          </div>
          <div class="grades-table-wrapper">
            <table class="grades-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Q1</th>
                  <th>Q2</th>
                  <th>Q3</th>
                  <th>Q4</th>
                  <th>Final Grade</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>English</td><td>92</td><td>91</td><td>93</td><td>94</td><td>93</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>Mathematics</td><td>88</td><td>90</td><td>89</td><td>91</td><td>90</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>Science</td><td>91</td><td>93</td><td>92</td><td>94</td><td>93</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>Filipino</td><td>94</td><td>93</td><td>95</td><td>96</td><td>95</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>Araling Panlipunan</td><td>93</td><td>92</td><td>92</td><td>94</td><td>93</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>MAPEH</td><td>95</td><td>96</td><td>94</td><td>95</td><td>95</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>TLE (Computer Systems)</td><td>94</td><td>95</td><td>96</td><td>97</td><td>96</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
                <tr><td>Edukasyon sa Pagpapakatao (EsP)</td><td>93</td><td>94</td><td>93</td><td>95</td><td>94</td><td><span class="grade-badge grade-pass">PASSED</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
      
      schedPane.innerHTML = `
        <h3 class="portal-pane-title">Class Schedule (Grade 10 - Rizal)</h3>
        <div class="schedule-list">
          <div class="sched-item">
            <div class="sched-time">7:15 - 8:15 AM</div>
            <div class="sched-details">
              <h4>Science</h4>
              <p>Mrs. Maria Santos - Room 102</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">8:15 - 9:15 AM</div>
            <div class="sched-details">
              <h4>English</h4>
              <p>Mr. Robert Cruz - Room 102</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">9:15 - 9:30 AM</div>
            <div class="sched-details">
              <h4>RECESS</h4>
              <p>Rest & Recreation</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">9:30 - 10:30 AM</div>
            <div class="sched-details">
              <h4>Mathematics</h4>
              <p>Ms. Grace Lopez - Room 102</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">10:30 - 11:30 AM</div>
            <div class="sched-details">
              <h4>Filipino</h4>
              <p>Mrs. Evelyn Diaz - Room 102</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">1:00 - 2:00 PM</div>
            <div class="sched-details">
              <h4>Araling Panlipunan</h4>
              <p>Mr. Julius Ramos - Room 102</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">2:00 - 3:00 PM</div>
            <div class="sched-details">
              <h4>MAPEH</h4>
              <p>Mr. Mark Aquino - Gym</p>
            </div>
          </div>
        </div>
      `;
    } else {
      // Teacher dashboard
      gradesPane.innerHTML = `
        <h3 class="portal-pane-title">Student Registry (Grade 10 - Rizal Advising)</h3>
        <div class="grades-grid">
          <div class="grades-summary-cards">
            <div class="g-card">
              <h5>Total Students</h5>
              <span>45</span>
            </div>
            <div class="g-card">
              <h5>Male</h5>
              <span>22</span>
            </div>
            <div class="g-card">
              <h5>Female</h5>
              <span>23</span>
            </div>
          </div>
          <div class="grades-table-wrapper">
            <table class="grades-table">
              <thead>
                <tr>
                  <th>Student LRN</th>
                  <th>Full Name</th>
                  <th>Average Grade</th>
                  <th>Attendance %</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>300274123456</td><td>Juan dela Cruz</td><td>92.38</td><td>98%</td><td><button class="btn btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.8rem;" onclick="alert('Viewing Grades for Juan dela Cruz')">View Card</button></td></tr>
                <tr><td>300274123457</td><td>Angelica Aquino</td><td>94.12</td><td>99%</td><td><button class="btn btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.8rem;" onclick="alert('Viewing Grades for Angelica Aquino')">View Card</button></td></tr>
                <tr><td>300274123458</td><td>Michael Ferrer</td><td>87.45</td><td>92%</td><td><button class="btn btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.8rem;" onclick="alert('Viewing Grades for Michael Ferrer')">View Card</button></td></tr>
                <tr><td>300274123459</td><td>Sarah Jane Perez</td><td>89.90</td><td>95%</td><td><button class="btn btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.8rem;" onclick="alert('Viewing Grades for Sarah Jane Perez')">View Card</button></td></tr>
                <tr><td>300274123460</td><td>Christian Valenzuela</td><td>91.15</td><td>96%</td><td><button class="btn btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.8rem;" onclick="alert('Viewing Grades for Christian Valenzuela')">View Card</button></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;

      schedPane.innerHTML = `
        <h3 class="portal-pane-title">Teacher Load Schedule</h3>
        <div class="schedule-list">
          <div class="sched-item">
            <div class="sched-time">7:15 - 8:15 AM</div>
            <div class="sched-details">
              <h4>Science 10</h4>
              <p>Grade 10 - Rizal (Room 102)</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">8:30 - 9:30 AM</div>
            <div class="sched-details">
              <h4>Science 9</h4>
              <p>Grade 9 - Bonifacio (Room 105)</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">10:00 - 11:00 AM</div>
            <div class="sched-details">
              <h4>Science 10</h4>
              <p>Grade 10 - Mabini (Room 103)</p>
            </div>
          </div>
          <div class="sched-item">
            <div class="sched-time">1:30 - 2:30 PM</div>
            <div class="sched-details">
              <h4>Science 9</h4>
              <p>Grade 9 - Jacinto (Room 106)</p>
            </div>
          </div>
        </div>
      `;
    }
  }

  // Admissions Simulator Form
  if (simForm) {
    simForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('sim-name').value.trim();
      const grade = document.getElementById('sim-grade').value;
      const contact = document.getElementById('sim-phone').value.trim();
      
      if (!name || !contact) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }
      
      const submitBtn = simForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Processing Application...';
      
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        simForm.reset();
        
        const refNo = 'ANHS-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
        showToast(`Registration Successful! Reference No: ${refNo}`, 'success');
        
        alert(`Application Submitted! \n\nName: ${name}\nGrade Level: ${grade}\nReference No: ${refNo}\n\nOur Registrar Office will review your documents and send you a confirmation text/email within 3-5 working days. Thank you for choosing Anonang National High School!`);
      }, 1500);
    });
  }
}

/* ==========================================================================
   Contact Form Submission
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const message = document.getElementById('c-message').value.trim();
    
    if (!name || !email || !message) {
      showToast('Please fill out all fields', 'error');
      return;
    }
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Message...';
    
    setTimeout(() => {
      showToast('Thank you! Your message has been sent.', 'success');
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }, 1200);
  });
}

/* ==========================================================================
   Scroll To Top Button
   ========================================================================== */
function initScrollToTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   Active Nav Link on Scroll (Scroll Spy)
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-80px 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const selectors = [
    '.stat-card',
    '.about-grid',
    '.academy-card',
    '.step-item',
    '.requirements-card',
    '.gallery-item',
    '.principal-grid',
    '.achievement-card',
    '.news-card',
    '.cal-item',
    '.contact-card',
    '.contact-form-card',
  ];

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.07}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '';
  if (type === 'success') {
    icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  } else {
    icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
  }
  
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);
  
  // Fade out and remove
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      toast.remove();
      if (container.children.length === 0) {
        container.remove();
      }
    }, 300);
  }, 4000);
}
