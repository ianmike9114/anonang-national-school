(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(t){if(t.ep)return;t.ep=!0;const i=a(t);fetch(t.href,i)}})();document.addEventListener("DOMContentLoaded",()=>{b(),w(),E(),S(),L(),k(),A(),x(),M(),I(),T()});function b(){const e=document.getElementById("theme-toggle"),n=localStorage.getItem("theme")||"light";document.documentElement.setAttribute("data-theme",n),y(e,n),e.addEventListener("click",()=>{const s=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",s),localStorage.setItem("theme",s),y(e,s),m(`Switched to ${s} mode`,"success")})}function y(e,n){e&&(n==="dark"?e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>':e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>')}function w(){const e=document.getElementById("mobile-toggle"),n=document.getElementById("nav-menu"),a=document.querySelectorAll(".nav-link");!e||!n||(e.addEventListener("click",()=>{n.classList.toggle("mobile-open"),n.classList.contains("mobile-open")?e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>':e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>'}),a.forEach(s=>{s.addEventListener("click",()=>{n.classList.remove("mobile-open"),e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>',a.forEach(t=>t.classList.remove("active")),s.classList.add("active")})}))}function E(){const e=document.getElementById("header");e&&window.addEventListener("scroll",()=>{window.scrollY>50?(e.classList.add("scrolled"),e.style.backgroundColor="var(--bg-glass)",e.style.backdropFilter="blur(16px)"):(e.classList.remove("scrolled"),e.style.backgroundColor="transparent",e.style.backdropFilter="none")})}function x(){const e=document.querySelectorAll(".vmgo-tab"),n=document.getElementById("vmgo-text"),a={vision:"We dream of Filipinos who passionately love their country and whose values and competencies enable them to realize their full potential and contribute meaningfully to nation-building. As a learner-centered public institution, the Department of Education continuously improves itself to better serve its stakeholders.",mission:"To protect and promote the right of every Filipino to quality, equitable, culture-based, and complete basic education where: Students learn in a child-friendly, gender-sensitive, safe, and motivating environment. Teachers facilitate learning and constantly nurture every learner. Administrators and staff, as stewards of the institution, ensure an enabling and supportive environment for effective learning to happen. Family, community, and other stakeholders are actively engaged and share responsibility for developing life-long learners.",core:"Anonang National High School actively upholds the DepEd Core Values: <strong>Maka-Diyos</strong> (God-fearing), <strong>Maka-tao</strong> (Humane), <strong>Makakalikasan</strong> (Environment-friendly), and <strong>Makabansa</strong> (Patriotic). These guideposts direct all school activities, student developments, and educator goals."};e.forEach(s=>{s.addEventListener("click",()=>{e.forEach(i=>i.classList.remove("active")),s.classList.add("active");const t=s.getAttribute("data-tab");n&&a[t]&&(n.style.opacity=0,setTimeout(()=>{n.innerHTML=a[t],n.style.opacity=1},150))})})}function S(){const e=document.getElementById("stats"),n=document.querySelectorAll(".stat-number");if(!e||n.length===0)return;let a=!1;new IntersectionObserver(i=>{i.forEach(d=>{d.isIntersecting&&!a&&(t(),a=!0)})},{threshold:.5}).observe(e);function t(){n.forEach(i=>{const d=parseFloat(i.getAttribute("data-target")),v=i.getAttribute("data-suffix")||"";let h=0;const r=2e3,l=60,o=d/l,c=r/l,u=setInterval(()=>{h+=o,h>=d?(i.textContent=d.toLocaleString()+v,clearInterval(u)):i.textContent=Math.floor(h).toLocaleString()+v},c)})}}function L(){const e=document.querySelectorAll(".filter-btn"),n=document.querySelectorAll(".gallery-item");e.forEach(a=>{a.addEventListener("click",()=>{e.forEach(t=>t.classList.remove("active")),a.classList.add("active");const s=a.getAttribute("data-filter");n.forEach(t=>{const i=t.getAttribute("data-category");s==="all"||i===s?(t.style.display="block",setTimeout(()=>{t.style.opacity="1",t.style.transform="scale(1)"},50)):(t.style.opacity="0",t.style.transform="scale(0.8)",setTimeout(()=>{t.style.display="none"},300))})})})}function k(){const e=document.getElementById("portal-login-form"),n=document.getElementById("portal-auth"),a=document.getElementById("portal-dashboard"),s=document.getElementById("portal-logout"),t=document.querySelectorAll(".portal-nav-btn[data-pane]"),i=document.querySelectorAll(".portal-pane"),d=document.getElementById("admission-sim-form");if(!e)return;const v={"300274123456":{password:"password",name:"Juan dela Cruz",role:"Student",details:"Grade 10 - Rizal",lrn:"300274123456"},1972001:{password:"password",name:"Mrs. Maria Santos",role:"Teacher",details:"Grade 10 - Rizal Adviser",lrn:"Emp ID: 1972001"}};e.addEventListener("submit",r=>{r.preventDefault();const l=document.getElementById("portal-lrn").value.trim(),o=document.getElementById("portal-password").value,c=v[l];c&&c.password===o?(m(`Welcome back, ${c.name}!`,"success"),h(c),n.style.display="none",a.style.display="grid"):m("Invalid LRN/Employee ID or password. Hint: Check yellow tips box.","error")}),s&&s.addEventListener("click",()=>{m("Logged out successfully","success"),n.style.display="flex",a.style.display="none",e.reset()}),t.forEach(r=>{r.addEventListener("click",()=>{t.forEach(o=>o.classList.remove("active")),r.classList.add("active");const l=r.getAttribute("data-pane");i.forEach(o=>{o.classList.remove("active"),o.id===`pane-${l}`&&o.classList.add("active")})})});function h(r){const l=document.getElementById("user-avatar"),o=document.getElementById("user-name"),c=document.getElementById("user-role"),u=document.getElementById("portal-greeting");l&&(l.textContent=r.name.split(" ").map(f=>f[0]).join("").substring(0,2).toUpperCase()),o&&(o.textContent=r.name),c&&(c.textContent=r.details),u&&(u.textContent=`Hello, ${r.name}!`);const p=document.getElementById("pane-grades"),g=document.getElementById("pane-schedule");r.role==="Student"?(p.innerHTML=`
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
      `,g.innerHTML=`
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
      `):(p.innerHTML=`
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
      `,g.innerHTML=`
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
      `)}d&&d.addEventListener("submit",r=>{r.preventDefault();const l=document.getElementById("sim-name").value.trim(),o=document.getElementById("sim-grade").value,c=document.getElementById("sim-phone").value.trim();if(!l||!c){m("Please fill out all required fields.","error");return}const u=d.querySelector('button[type="submit"]'),p=u.innerHTML;u.disabled=!0,u.innerHTML="Processing Application...",setTimeout(()=>{u.disabled=!1,u.innerHTML=p,d.reset();const g="ANHS-"+new Date().getFullYear()+"-"+Math.floor(1e3+Math.random()*9e3);m(`Registration Successful! Reference No: ${g}`,"success"),alert(`Application Submitted! 

Name: ${l}
Grade Level: ${o}
Reference No: ${g}

Our Registrar Office will review your documents and send you a confirmation text/email within 3-5 working days. Thank you for choosing Anonang National High School!`)},1500)})}function A(){const e=document.getElementById("contact-form");e&&e.addEventListener("submit",n=>{n.preventDefault();const a=document.getElementById("c-name").value.trim(),s=document.getElementById("c-email").value.trim(),t=document.getElementById("c-message").value.trim();if(!a||!s||!t){m("Please fill out all fields","error");return}const i=e.querySelector('button[type="submit"]');i.disabled=!0,i.textContent="Sending Message...",setTimeout(()=>{m("Thank you! Your message has been sent.","success"),e.reset(),i.disabled=!1,i.textContent="Send Message"},1200)})}function M(){const e=document.getElementById("scroll-top-btn");e&&(window.addEventListener("scroll",()=>{e.classList.toggle("visible",window.scrollY>400)},{passive:!0}),e.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})}))}function I(){const e=document.querySelectorAll("section[id]"),n=document.querySelectorAll(".nav-link");if(!e.length||!n.length)return;const a=new IntersectionObserver(s=>{s.forEach(t=>{if(t.isIntersecting){const i=t.target.getAttribute("id");n.forEach(d=>{d.classList.toggle("active",d.getAttribute("href")===`#${i}`)})}})},{threshold:.25,rootMargin:"-80px 0px -55% 0px"});e.forEach(s=>a.observe(s))}function T(){[".stat-card",".about-grid",".academy-card",".step-item",".requirements-card",".gallery-item",".principal-grid",".achievement-card",".news-card",".cal-item",".contact-card",".contact-form-card"].forEach(a=>{document.querySelectorAll(a).forEach((s,t)=>{s.classList.add("reveal"),s.style.transitionDelay=`${t*.07}s`})});const n=new IntersectionObserver(a=>{a.forEach(s=>{s.isIntersecting&&(s.target.classList.add("revealed"),n.unobserve(s.target))})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});document.querySelectorAll(".reveal").forEach(a=>n.observe(a))}function m(e,n="success"){let a=document.querySelector(".toast-container");a||(a=document.createElement("div"),a.className="toast-container",document.body.appendChild(a));const s=document.createElement("div");s.className=`toast toast-${n}`;let t="";n==="success"?t='<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>':t='<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',s.innerHTML=`${t} <span>${e}</span>`,a.appendChild(s),setTimeout(()=>{s.style.opacity="0",s.style.transform="translateY(-20px)",setTimeout(()=>{s.remove(),a.children.length===0&&a.remove()},300)},4e3)}
