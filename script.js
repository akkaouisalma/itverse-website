/* ==========================================================================
   ITVerse Academy — Main JavaScript
   Features: Navbar scroll, mobile menu, particles, typing effect,
   scroll reveal, FAQ accordion, contact form, back-to-top, search,
   progress tracking, course detail, lesson engine
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Elements ---------- */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const backToTop = document.getElementById("backToTop");
  const typingElement = document.getElementById("typewriter");
  const revealEls = document.querySelectorAll(".reveal");
  const faqItems = document.querySelectorAll(".faq-item");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const loader = document.getElementById("loader");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const closeSearch = document.getElementById("closeSearch");
  const searchBtn = document.getElementById("searchBtn");

  // Hide loader
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 400);
  }

  // Set active nav link based on current page
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === currentPath);
  });

  /* ---------- Navbar scroll effect ---------- */
  const onScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    if (scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("open");
      document.body.classList.toggle("no-scroll");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
        document.body.classList.remove("no-scroll");
      });
    });
  }

  /* ---------- Particles ---------- */
  const createParticles = () => {
    const container = document.querySelector(".particles");
    if (!container) return;
    const count = 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      const size = 2 + Math.random() * 4;
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.left = Math.random() * 100 + "%";
      p.style.bottom = "-10px";
      p.style.animationDuration = 8 + Math.random() * 14 + "s";
      p.style.animationDelay = Math.random() * 10 + "s";
      p.style.opacity = 0.2 + Math.random() * 0.6;
      container.appendChild(p);
    }
  };
  createParticles();

  /* ---------- Typing effect ---------- */
  const typeText = (el, words, speed = 70, delay = 2000) => {
    if (!el) return;
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const type = () => {
      const currentWord = words[wordIndex];
      if (!isDeleting) {
        el.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(type, delay);
          return;
        }
        setTimeout(type, speed);
      } else {
        el.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, speed * 3);
          return;
        }
        setTimeout(type, speed / 2);
      }
    };
    type();
  };

  typeText(typingElement, [
    "Networking • Linux • Cybersecurity • Programming",
    "From Zero to IT Professional",
    "Your Future in Tech Starts Here",
  ]);

  /* ---------- FAQ accordion ---------- */
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (question && answer) {
      question.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        faqItems.forEach((i) => {
          i.classList.remove("open");
          const a = i.querySelector(".faq-answer");
          if (a) a.style.maxHeight = "0";
        });
        if (!isOpen) {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    }
  });

  /* ---------- Contact form ---------- */
  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const validateField = (field) => {
      const group = field.closest(".form-group");
      if (!group) return true;
      if (field.hasAttribute("required") && !field.value.trim()) {
        group.classList.add("error");
        return false;
      }
      if (field.type === "email" && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
          group.classList.add("error");
          return false;
        }
      }
      group.classList.remove("error");
      return true;
    };

    [nameInput, emailInput, messageInput].forEach((field) => {
      if (field) {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
          const group = field.closest(".form-group");
          if (group && group.classList.contains("error")) validateField(field);
        });
      }
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const isNameValid = validateField(nameInput);
      const isEmailValid = validateField(emailInput);
      const isMessageValid = validateField(messageInput);
      if (isNameValid && isEmailValid && isMessageValid) {
        formStatus.classList.add("success");
        formStatus.style.display = "flex";
        contactForm.reset();
        setTimeout(() => {
          formStatus.classList.remove("success");
          formStatus.style.display = "none";
        }, 5000);
        formStatus.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        const firstError = contactForm.querySelector(".form-group.error input, .form-group.error textarea");
        if (firstError) firstError.focus();
      }
    });
  }

  /* ---------- Back to top ---------- */
  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Glass card mouse tracking ---------- */
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x + "%");
      card.style.setProperty("--my", y + "%");
    });
  });

  /* ---------- Counter animation ---------- */
  const animateCounters = () => {
    document.querySelectorAll(".stat h3").forEach((el) => {
      const text = el.textContent;
      const target = parseInt(text.replace(/[^0-9]/g, ""));
      if (isNaN(target)) return;
      const suffix = text.replace(/[0-9]/g, "");
      let current = 0;
      const step = Math.ceil(target / 60);
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        el.textContent = current + suffix;
      }, 30);
    });
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );
  const statsContainer = document.querySelector(".hero-stats");
  if (statsContainer) statsObserver.observe(statsContainer);

  /* ---------- Smooth scroll for anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ---------- Search Modal ---------- */
  const openSearch = () => {
    if (searchOverlay) {
      searchOverlay.classList.add("open");
      document.body.classList.add("no-scroll");
      setTimeout(() => { if (searchInput) searchInput.focus(); }, 100);
      if (searchResults) searchResults.innerHTML = "";
      if (searchInput) searchInput.value = "";
    }
  };

  const closeSearchFn = () => {
    if (searchOverlay) {
      searchOverlay.classList.remove("open");
      document.body.classList.remove("no-scroll");
    }
  };

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (closeSearch) closeSearch.addEventListener("click", closeSearchFn);

  if (searchInput && searchResults && typeof ITV_DATA !== "undefined") {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value;
      if (!query.trim()) {
        searchResults.innerHTML = "";
        return;
      }
      const results = ITV_DATA.search(query);
      if (results.length === 0) {
        searchResults.innerHTML = `<div class="search-no-results">No results found for "${query}"</div>`;
        return;
      }
      searchResults.innerHTML = results.map((r, i) => `
        <a href="${r.url}" class="search-result-item" style="animation-delay:${i * 0.05}s">
          <span class="sri-icon"><img src="${r.icon}" alt="" style="width:22px;height:22px" /></span>
          <span class="sri-info">
            <h4>${r.title}</h4>
            <p>${r.type === "lesson" ? r.courseTitle + " — " : ""}${r.desc.substring(0, 80)}...</p>
          </span>
        </a>
      `).join("");
    });
  }

  // Close search on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearchFn();
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  /* ---------- Active nav section highlight ---------- */
  const sections = document.querySelectorAll("section[id]");
  if (sections.length > 0) {
    const navLinks = document.querySelectorAll(".nav-link");
    const observeSections = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.remove("active");
              if (link.getAttribute("href") === "#" + id) link.classList.add("active");
            });
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((s) => observeSections.observe(s));
  }

  /* ---------- Course Detail Page (course.html) ---------- */
  const initCourseDetail = () => {
    const courseId = window.location.hash.replace("#", "");
    const container = document.getElementById("courseDetail");
    if (!container || !courseId || typeof ITV_DATA === "undefined") return;

    const course = ITV_DATA.getCourse(courseId);
    if (!course) {
      container.innerHTML = `<div style="text-align:center;padding:80px 0"><h2>Course not found</h2><p style="margin-top:16px">The course you're looking for doesn't exist.</p><a href="courses.html" class="btn btn-primary" style="margin-top:24px">Browse All Courses</a></div>`;
      return;
    }

    const completedLessons = JSON.parse(localStorage.getItem("itv_progress_" + courseId) || "[]");
    const totalLessons = course.lessons.length;
    const progressPct = Math.round((completedLessons.length / totalLessons) * 100);

    const lessonItems = course.lessons.map((l, i) => {
      const isDone = completedLessons.includes(i);
      return `<div class="lesson-item" onclick="location.href='lesson.html?course=${course.id}&lesson=${i}'">
        <span class="li-num">${String(i + 1).padStart(2, "0")}</span>
        <div class="li-content">
          <h4>${l.title}</h4>
          <p>${l.desc}</p>
        </div>
        <span class="li-check ${isDone ? 'done' : ''}">
          ${isDone ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>'}
        </span>
      </div>`;
    }).join("");

    container.innerHTML = `
      <div class="course-detail-header">
        <div class="hero-bg"><div class="hero-glow-1"></div><div class="hero-grid"></div></div>
        <div class="container">
          <div class="crumbs"><a href="index.html">Home</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg><a href="courses.html">Courses</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg><span>${course.title}</span></div>
          <div class="course-detail-grid">
            <div class="course-detail-info">
              <div class="cd-icon"><img src="${course.icon}" alt="${course.title}" /></div>
              <h1>${course.title}</h1>
              <p class="cd-desc">${course.desc}</p>
              <div class="cd-meta">
                <span class="meta-badge diff-${course.difficulty.toLowerCase()}">${course.difficulty}</span>
                <span class="meta-badge">${course.duration}</span>
                <span class="meta-badge">${totalLessons} Lessons</span>
              </div>
              <div class="course-topics">${course.topics.map(t => `<span>${t}</span>`).join("")}</div>
            </div>
            <div>
              <div class="glass-card cd-progress-card">
                <h3>Your Progress</h3>
                <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${progressPct}%"></div></div>
                <div class="progress-label"><span>${completedLessons.length} / ${totalLessons} completed</span><span>${progressPct}%</span></div>
              </div>
              <div class="cd-stats-grid"><div class="glass-card cd-stat-card"><h3>${totalLessons}</h3><p>Lessons</p></div><div class="glass-card cd-stat-card"><h3>${course.topics.length}</h3><p>Topics</p></div><div class="glass-card cd-stat-card"><h3>${course.difficulty}</h3><p>Level</p></div><div class="glass-card cd-stat-card"><h3>${progressPct}%</h3><p>Completed</p></div></div>
              <div class="glass-card" style="padding:24px;margin-top:20px">
                <a href="lesson.html?course=${course.id}&lesson=0" class="btn btn-primary btn-block">${completedLessons.length > 0 ? 'Continue Learning' : 'Start First Lesson'}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
                <button class="btn btn-outline btn-block" style="margin-top:8px" onclick="if(confirm('Reset progress for ${course.title}?')){localStorage.removeItem('itv_progress_${course.id}');location.reload()}">Reset Progress</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section class="section">
        <div class="container">
          <div class="section-head"><span class="section-tag">Curriculum</span><h2 class="section-title">Course <span class="accent">Lessons</span></h2></div>
          <div class="lessons-list">${lessonItems}</div>
        </div>
      </section>`;
  };
  initCourseDetail();

  /* ---------- Lesson Page (lesson.html) ---------- */
  const initLesson = () => {
    const container = document.getElementById("lessonContainer");
    if (!container || typeof ITV_DATA === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("course");
    const lessonIndex = params.get("lesson");

    if (!courseId || lessonIndex === null) {
      container.innerHTML = `<div style="text-align:center;padding:80px 0"><h2>Lesson not found</h2><a href="courses.html" class="btn btn-primary" style="margin-top:24px">Browse Courses</a></div>`;
      return;
    }

    const lesson = ITV_DATA.getLesson(courseId, parseInt(lessonIndex));
    if (!lesson) {
      container.innerHTML = `<div style="text-align:center;padding:80px 0"><h2>Lesson not found</h2><a href="courses.html" class="btn btn-primary" style="margin-top:24px">Browse Courses</a></div>`;
      return;
    }

    const nextLesson = ITV_DATA.getNextLesson(courseId, parseInt(lessonIndex));
    const prevLesson = ITV_DATA.getPrevLesson(courseId, parseInt(lessonIndex));

    // Mark as completed
    const progressKey = "itv_progress_" + courseId;
    const completed = JSON.parse(localStorage.getItem(progressKey) || "[]");
    const idx = parseInt(lessonIndex);
    if (!completed.includes(idx)) {
      completed.push(idx);
      localStorage.setItem(progressKey, JSON.stringify(completed));
    }

    // Build sidebar
    const sidebarLessons = lesson.course.lessons.map((l, i) => {
      const isActive = i === idx;
      const isDone = completed.includes(i);
      return `<li onclick="location.href='lesson.html?course=${courseId}&lesson=${i}'" style="${isActive ? 'color:var(--neon);transform:translateX(4px)' : ''}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity:${isActive || isDone ? 1 : 0}">
          ${isDone ? '<polyline points="20 6 9 17 4 12"/>' : '<polyline points="9 18 15 12 9 6"/>'}
        </svg>
        ${l.title}
      </li>`;
    }).join("");

    const totalLessons = lesson.course.lessons.length;
    const progressPct = Math.round((completed.length / totalLessons) * 100);

    container.innerHTML = `
      <div class="lesson-hero">
        <div class="hero-bg"><div class="hero-glow-1"></div><div class="hero-grid"></div></div>
        <div class="container">
          <div class="crumbs"><a href="index.html">Home</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg><a href="courses.html">Courses</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg><a href="course.html#${courseId}">${lesson.course.title}</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg><span>${lesson.title}</span></div>
          <h1>${lesson.title}</h1>
          <div class="lesson-hero-meta">
            <span><img src="${lesson.course.icon}" alt="" style="width:20px;height:20px" /> ${lesson.course.title}</span>
            <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${lesson.duration}</span>
            <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Lesson ${lesson.index + 1} of ${totalLessons}</span>
          </div>
          <div class="progress-bar-wrap" style="margin-top:20px;max-width:500px"><div class="progress-bar-fill" style="width:${progressPct}%"></div></div>
          <div class="progress-label" style="max-width:500px"><span>${progressPct}% complete</span><span>${completed.length}/${totalLessons} done</span></div>
        </div>
      </div>
      <section class="section" style="padding-top:20px">
        <div class="container">
          <div class="lesson-layout">
            <div class="lesson-content">
              <h2>Overview</h2>
              <p>${lesson.desc}. This lesson covers essential concepts and practical applications that will build your foundational knowledge in ${lesson.course.title.toLowerCase()}.</p>
              
              <div class="info-card note"><h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> Key Learning Objectives</h4><p>By the end of this lesson, you will understand the core principles behind "${lesson.title}" and be able to apply them in practical IT scenarios.</p></div>

              <h2>Introduction</h2>
              <p>Welcome to <strong>${lesson.title}</strong>. In this lesson, we will explore the foundational concepts that are critical for any IT professional. Understanding this topic will give you the confidence to tackle more advanced challenges in your learning journey.</p>
              
              <p>The ${lesson.course.title.toLowerCase()} domain is vast and constantly evolving. By mastering the basics presented here, you'll build a strong foundation that prepares you for real-world applications and further specialization.</p>

              <div class="info-card tip"><h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Pro Tip</h4><p>Take notes while studying and practice each concept in a lab environment. Hands-on practice is the fastest way to master IT skills.</p></div>

              <h2>Core Concepts</h2>
              <p>Let's break down the key topics you need to understand:</p>
              <ul>
                <li><strong>Foundation:</strong> Start with the fundamental principles that underpin this technology.</li>
                <li><strong>Practical Application:</strong> Learn how these concepts are applied in real-world IT environments.</li>
                <li><strong>Best Practices:</strong> Understand industry standards and recommended approaches.</li>
                <li><strong>Troubleshooting:</strong> Develop the ability to identify and resolve common issues.</li>
              </ul>

              <div class="info-card"><h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Lab Exercise</h4><p>Open your terminal or lab environment and try applying the concepts taught in this lesson. Experiment with different configurations to reinforce your understanding.</p></div>

              <h2>Summary</h2>
              <p>In this lesson, we covered the essential aspects of <strong>${lesson.title}</strong>. You've learned about the key concepts, practical applications, and best practices. Continue to the next lesson to build further on this knowledge.</p>

              <div class="lesson-nav">
                ${prevLesson ? `<a href="lesson.html?course=${courseId}&lesson=${prevLesson.index}" class="btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="l-svg"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Previous</a>` : '<div></div>'}
                ${nextLesson ? `<a href="lesson.html?course=${courseId}&lesson=${nextLesson.index}" class="btn btn-primary">Next Lesson<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : `<a href="course.html#${courseId}" class="btn btn-primary">Course Complete!<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`}
              </div>
            </div>
            <aside class="lesson-sidebar">
              <div class="glass-card">
                <h4>Course Lessons</h4>
                <ul>${sidebarLessons}</ul>
                <a href="course.html#${courseId}" class="btn btn-outline btn-sm">View All</a>
              </div>
              <div class="glass-card">
                <h4>Related Resources</h4>
                <div class="related-item"><div class="ri-icon"><img src="${lesson.course.icon}" alt="" style="width:22px;height:22px" /></div><div><h5>${lesson.course.title}</h5><p>${lesson.course.lessons.length} lessons</p></div></div>
                <div class="related-item"><div class="ri-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></div><div><h5>Download Resources</h5><p>Cheat sheets & guides</p></div></div>
              </div>
            </aside>
          </div>
        </div>
      </section>`;
  };
  initLesson();

  console.log("%c ITVerse Academy 🚀 ", "background:#00BFFF;color:#04070a;font-size:1.2rem;font-weight:700;padding:8px 16px;border-radius:8px;");
  console.log("%c Built with 💙 for the IT community", "color:#b8c2cc;font-size:0.9rem;");
});

