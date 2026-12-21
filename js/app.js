function initApp() {
  theme.init();
  Layout.renderTopBar();

  const publicRoutes = {
    '/': 'home',
    '/about': 'about',
    '/office-bearers': 'officeBearers',
    '/faculties': 'faculties',
    '/general-secretary': 'generalSecretary',
    '/programmes': 'programmes',
    '/events': 'events',
    '/news': 'news',
    '/brainiacs': 'brainiacs',
    '/admissions': 'admissions',
    '/donate': 'donate',
    '/achievements': 'achievements',
    '/showcase': 'showcase',
    '/subscribe': 'subscribe',
    '/graduates': 'home',
    '/enquiry': 'home',
    '/home': 'home',
  };

  for (const [path, page] of Object.entries(publicRoutes)) {
    router.register(path, () => Pages[page]());
  }

  router.register('/apply', () => {
    setTimeout(initAdmissionForm, 0);
    return Pages.admissionForm();
  });

  router.register('/admin/login', () => Pages.adminLogin());

  router.register('/admin', () => {
    const user = authState.user;
    const email = user ? escapeHtml(user.email) : 'admin@isra.com';
    return `
      <div class="min-h-screen bg-gray-100 dark:bg-black">
        <header class="admin-header">
          <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">ISRA Admin Dashboard</h1>
            <div class="flex items-center gap-4">
              <span class="text-gray-500">${email}</span>
              <a href="#/" class="text-black dark:text-white font-medium hover:underline">View Website</a>
            </div>
          </div>
        </header>
        <main class="container mx-auto px-4 py-8">${Pages.admin()}</main>
      </div>
    `;
  });

  router.beforeEach((path) => {
    document.body.dataset.route = path;
    const isAdminRoute = path.startsWith('/admin');
    const isHome = path === '/';
    const appShell = document.getElementById('app-shell');

    if (isAdminRoute) {
      appShell.innerHTML = '<main id="main-content" class="pb-16 md:pb-20"></main>';
    } else if (isHome) {
      appShell.innerHTML = `
        <div id="top-bar-container"></div>
        <main id="main-content"></main>
        <div id="footer-container"></div>
      `;
      Layout.renderTopBar();
      Layout.renderFooter();
    } else {
      appShell.innerHTML = `
        <div id="top-bar-container"></div>
        <main id="main-content" class="pb-16 md:pb-20"></main>
        <div id="footer-container"></div>
      `;
      Layout.renderTopBar();
      Layout.renderFooter();
    }
    return true;
  });

  router.init();

  document.addEventListener('click', handleGlobalClick);
  document.addEventListener('input', handleGlobalInput);

  // Initialize home page features after router renders home
  setTimeout(initHomePageFeatures, 100);

  // Re-initialize stats when navigating back to the home page
  window.addEventListener('hashchange', () => {
    if (router.getPath() === '/') {
      setTimeout(initStatsCounters, 120);
    }
  });
}

function initHomePageFeatures() {
  initHeroSection();
  initCoverflow();
  initNewsSlider();
  initStatsCounters();
  initAlumniMarquee();
  initActivitySlideshows();
  initDonationModal();
  initEnquiryForm();
}

function initHeroSection() {
  const heroBgSection = document.getElementById('home');
  if (!heroBgSection) return;

  const heroImages = Sections.heroImages;

  heroBgSection.style.transition = 'none';

  const overlay = document.createElement('div');
  overlay.style.position = 'absolute';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundSize = 'cover';
  overlay.style.backgroundPosition = 'center';
  overlay.style.backgroundAttachment = 'fixed';
  overlay.style.zIndex = '0';
  overlay.style.transition = 'opacity 1.5s ease-in-out';
  overlay.style.opacity = '0';
  heroBgSection.insertBefore(overlay, heroBgSection.firstChild);

  const heroContainer = heroBgSection.querySelector('.hero-container-ref');
  if (heroContainer) {
    heroContainer.style.position = 'relative';
    heroContainer.style.zIndex = '2';
  }

  let currentBgIndex = 0;

  setInterval(() => {
    const nextIndex = (currentBgIndex + 1) % heroImages.length;

    overlay.style.backgroundImage = `url('${heroImages[nextIndex]}')`;
    overlay.style.opacity = '1';

    setTimeout(() => {
      heroBgSection.style.backgroundImage = `url('${heroImages[nextIndex]}')`;
      overlay.style.transition = 'none';
      overlay.style.opacity = '0';

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.style.transition = 'opacity 1.5s ease-in-out';
        });
      });

      currentBgIndex = nextIndex;
    }, 1500);
  }, 5000);
}

function initCoverflow() {
  const carouselSection = document.getElementById('achievementCarousel');
  const achievementTrack = document.getElementById('achievementTrack');

  if (!carouselSection || !achievementTrack) return;

  const slides = Array.from(achievementTrack.children);
  let currentIndex = 0;
  let isDragging = false;
  let startPos = 0;

  function updateCoverflow() {
    slides.forEach((slide, index) => {
      slide.classList.remove('active-center', 'prev-slide', 'next-slide');
      if (index === currentIndex) {
        slide.classList.add('active-center');
      } else if (index === (currentIndex - 1 + slides.length) % slides.length) {
        slide.classList.add('prev-slide');
      } else if (index === (currentIndex + 1) % slides.length) {
        slide.classList.add('next-slide');
      }
    });
  }

  updateCoverflow();

  function goNext() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCoverflow();
  }

  function goPrev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCoverflow();
  }

  let coverflowInterval = setInterval(goNext, 3000);

  function resetInterval() {
    clearInterval(coverflowInterval);
    coverflowInterval = setInterval(goNext, 3000);
  }

  const pointerDown = (e) => {
    isDragging = true;
    startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    clearInterval(coverflowInterval);
  };

  const pointerUp = (e) => {
    if (!isDragging) return;
    isDragging = false;
    const endPos = e.type.includes('mouse') ? e.pageX : e.changedTouches[0].clientX;
    const diff = endPos - startPos;
    if (diff > 50) goPrev();
    else if (diff < -50) goNext();
    resetInterval();
  };

  carouselSection.addEventListener('mousedown', pointerDown);
  carouselSection.addEventListener('mouseup', pointerUp);
  carouselSection.addEventListener('mouseleave', () => { if (isDragging) pointerUp({ pageX: startPos, type: 'mouse' }); });
  carouselSection.addEventListener('touchstart', pointerDown, { passive: true });
  carouselSection.addEventListener('touchend', pointerUp);
}

function initNewsSlider() {
  const newsTrack = document.getElementById('newsTrack');
  const prevNewsBtn = document.getElementById('prevNews');
  const nextNewsBtn = document.getElementById('nextNews');

  if (!newsTrack || !prevNewsBtn || !nextNewsBtn) return;

  let currentNewsIndex = 0;
  const newsSlides = Array.from(newsTrack.children);

  function updateNewsCarousel() {
    const slideWidth = newsSlides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(newsTrack).gap) || 0;
    const moveAmount = slideWidth + gap;
    newsTrack.style.transform = `translateX(-${currentNewsIndex * moveAmount}px)`;
  }

  nextNewsBtn.addEventListener('click', () => {
    const slideWidth = newsSlides[0].getBoundingClientRect().width;
    const containerWidth = newsTrack.parentElement.getBoundingClientRect().width;
    const visibleItems = Math.floor(containerWidth / slideWidth);
    const maxIndex = newsSlides.length - visibleItems;
    if (currentNewsIndex < maxIndex) {
      currentNewsIndex++;
      updateNewsCarousel();
    }
  });

  prevNewsBtn.addEventListener('click', () => {
    if (currentNewsIndex > 0) {
      currentNewsIndex--;
      updateNewsCarousel();
    }
  });

  window.addEventListener('resize', updateNewsCarousel);
}

function initStatsCounters() {
  const statsSection = document.querySelector('.stats-section-ref');
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statsSection || !statNumbers.length || statsSection.dataset.countersReady) return;

  statsSection.dataset.countersReady = 'true';
  let animated = false;

  const animateCounters = () => {
    statNumbers.forEach((num, index) => {
      const card = num.closest('.stat-card');
      const delay = Math.min(index * 35, 500);

      setTimeout(() => {
        card?.classList.add('animate-pop');
      }, delay);

      const target = +num.getAttribute('data-target');
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCount = () => {
        current += increment;
        if (current < target) {
          num.innerText = Math.ceil(current).toLocaleString();
          requestAnimationFrame(updateCount);
        } else {
          num.innerText = target.toLocaleString();
        }
      };
      setTimeout(updateCount, delay + 200);
    });
  };

  if (!('IntersectionObserver' in window)) {
    animateCounters();
    return;
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.05, rootMargin: '100px 0px' });

  statsObserver.observe(statsSection);
}

function initActivitySlideshows() {
  document.querySelectorAll('.activity-card-bg[data-slideshow]').forEach((bg) => {
    const images = Array.from(bg.querySelectorAll('img'));
    if (images.length < 2) return;

    let currentIndex = 0;
    setInterval(() => {
      const outgoing = images[currentIndex];
      currentIndex = (currentIndex + 1) % images.length;
      const incoming = images[currentIndex];

      outgoing.classList.remove('is-active');
      outgoing.classList.add('is-leaving');
      outgoing.addEventListener('animationend', () => {
        outgoing.classList.remove('is-leaving');
      }, { once: true });

      incoming.classList.remove('is-leaving');
      incoming.classList.add('is-active');
    }, 4000);
  });
}

function initAlumniMarquee() {
  const track = document.getElementById('movingLogosTrack');
  if (!track) return;

  setInterval(() => {
    const firstRow = track.firstElementChild;
    if (!firstRow) return;

    const rowHeight = firstRow.offsetHeight;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    const moveAmount = rowHeight + gap;

    track.style.transition = 'transform 0.6s ease-in-out';
    track.style.transform = `translateY(-${moveAmount}px)`;

    setTimeout(() => {
      track.style.transition = 'none';
      track.appendChild(firstRow);
      track.style.transform = 'translateY(0)';
    }, 600);
  }, 2000);
}

function initDonationModal() {
  const upiBtn = document.getElementById('upiBtn');
  const upiModal = document.getElementById('upiModal');
  const closeModal = document.getElementById('closeModal');

  if (!upiBtn || !upiModal) return;

  upiBtn.addEventListener('click', (e) => {
    e.preventDefault();
    upiModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const hideModal = () => {
    upiModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeModal) {
    closeModal.addEventListener('click', hideModal);
  }

  upiModal.addEventListener('click', (e) => {
    if (e.target === upiModal) hideModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && upiModal.classList.contains('active')) {
      hideModal();
    }
  });
}

function initEnquiryForm() {
  const enquiryForm = document.getElementById('enquiryForm');
  const formStatus = document.getElementById('formStatus');

  if (!enquiryForm) return;

  enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerText;

    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending...';
    formStatus.className = 'form-status';
    formStatus.innerText = '';

    try {
      const formData = new FormData();
      formData.append('entry.1649354832', document.getElementById('name').value);
      formData.append('entry.1539808957', document.getElementById('phone').value);
      formData.append('entry.646013902', document.getElementById('address').value);

      await fetch('https://docs.google.com/forms/u/0/d/e/1FAIpQLSetrqLQLjjV_zQPK-BlPjkZwPe7WypjUHWpkSst8k3etcORWQ/formResponse', {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      formStatus.className = 'form-status success';
      formStatus.innerText = 'Thank you! Your enquiry has been sent successfully.';
      enquiryForm.reset();
    } catch (error) {
      formStatus.className = 'form-status error';
      formStatus.innerText = 'Oops! Something went wrong. Please try again.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = originalBtnText;
    }
  });
}

function initAdmissionForm() {
  const form = document.getElementById('admissionForm');
  if (!form) return;

  const genderField = form.querySelector('#adm-gender');
  const institutionField = form.querySelector('#adm-institution');
  const confirmField = form.querySelector('#adm-confirm');
  const submitBtn = form.querySelector('#admSubmit');
  const statusEl = form.querySelector('#admFormStatus');
  const progressFill = document.getElementById('admProgressFill');
  const progressBar = document.getElementById('admProgressBar');
  const progressText = document.getElementById('admProgressText');

    const institutionMap = {
      "Mazharul Qura'n Academy": 'Mazharul Quran Academy',
      'Kulliyya Madeenathunnoor Campus': 'Kulliya Madeenathunoor Campus',
    };

    const gradeAppliedMap = {
      'Class 9': 'Option 9',
      'Plus One (Class 11)': 'Class 11(Plus One)',
      'Plus Two (Class 12)': 'Class 12(Plus Two)',
    };

    const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLScQHHswuhHyU1k-EFDLhpaH362D2UF0MswmxnsMKr9pm4YsOA/formResponse';

    function buildGoogleFormBody(data) {
      const body = new URLSearchParams();
      const [year, month, day] = (data.dateOfBirth || '').split('-');
      const institution = (data.institution || '').trim();
      const gradeApplied = (data.gradeApplied || '').trim();
      const append = (entry, value) => body.append(entry, String(value || '').trim());

      append('entry.405607877', data.studentName);
      append('entry.1863307383_year', year);
      append('entry.1863307383_month', month ? String(Number(month)) : '');
      append('entry.1863307383_day', day ? String(Number(day)) : '');
      append('entry.690894205', data.gender);
      append('entry.2008083674', data.placeOfBirth);
      append('entry.742788554', data.state);
      append('entry.2029335474', data.motherTongue);
      append('entry.368618123', data.address);
      append('entry.1178422507', data.previousSchool);
      append('entry.296563363', data.gradeCompleted);
      append('entry.243060777', data.parentName);
      append('entry.1084669380', data.relationship);
      append('entry.33281680', data.email);
      append('entry.2009767601', data.contactNumber);
      append('entry.257709805', institutionMap[institution] || institution);
      append('entry.562070328', gradeAppliedMap[gradeApplied] || gradeApplied);
      append('entry.1066939868', data.reason);
      body.append('fvv', '1');
      body.append('pageHistory', '0');
      body.append('fbzx', '-4873515449398414712');
      return body;
    }

    const WHATSAPP_NUMBER = '919447632313';

    function buildAdmissionWhatsAppMessage(data) {
      const lines = [
        '*New Admission Application*',
        '',
        '*Student Information*',
        'Full Name: ' + (data.studentName || ''),
        'Date of Birth: ' + (data.dateOfBirth || ''),
        'Gender: ' + (data.gender || ''),
        'Place of Birth: ' + (data.placeOfBirth || ''),
        'State: ' + (data.state || ''),
        'Mother Tongue: ' + (data.motherTongue || ''),
        'Address: ' + (data.address || ''),
        'Previous School: ' + (data.previousSchool || ''),
        'Grade/Class Completed: ' + (data.gradeCompleted || ''),
        '',
        '*Parent / Guardian Information*',
        'Name: ' + (data.parentName || ''),
        'Relationship: ' + (data.relationship || ''),
        'Email: ' + (data.email || ''),
        'Contact Number: ' + (data.contactNumber || ''),
        '',
        '*Admission Details*',
        'Institution: ' + (data.institution || ''),
        'Grade/Class Applied For: ' + (data.gradeApplied || ''),
        'Reason For Choosing Us: ' + (data.reason || ''),
        '',
        '*Press send button to submit application please do not edit anything in the given information given here*',
        '*we will reach you soon for further process*',
      ];
      return lines.join('\n');
    }

    const institutionLists = {
      Boy: [
        "Mazharul Qura'n Academy",
        'Imam Gazzali Model Academy',
        'Kulliyya Madeenathunnoor Campus',
      ],
      Girl: [
        'Thanzeelul Quran Hifz College',
        'Khadeejathul Kubra Model Academy',
        'Hadiya Higher Secondary Campus',
        'Alima Course with UG',
        'Mubashira Course with PG',
        'Adawiyya Course',
      ],
    };

  function populateInstitutions(gender) {
    const options = institutionLists[gender] || [];
    institutionField.innerHTML = '<option value="">' +
      (options.length ? 'Select institution' : 'Select gender first') +
      '</option>' +
      options.map(name => '<option value="' + name + '">' + name + '</option>').join('');
    institutionField.disabled = options.length === 0;
  }

  function isFieldValid(field) {
    if (!field.value.trim()) return false;
    if (field.tagName === 'SELECT') return true;
    return field.checkValidity();
  }

  function updateProgress() {
    const fields = Array.from(form.querySelectorAll('[data-adm-required]'));
    const validCount = fields.filter(isFieldValid).length;
    const percent = fields.length ? Math.round((validCount / fields.length) * 100) : 0;

    progressFill.style.width = percent + '%';
    progressText.textContent = percent + '%';
    progressBar.setAttribute('aria-valuenow', percent);
  }

  function updateSubmitState() {
    submitBtn.disabled = !confirmField.checked;
  }

  genderField.addEventListener('change', () => {
    populateInstitutions(genderField.value);
    updateProgress();
  });

  form.addEventListener('input', (e) => {
    if (e.target.matches('[data-adm-required]')) {
      e.target.classList.remove('is-invalid');
      updateProgress();
    }
  });

  form.addEventListener('change', (e) => {
    if (e.target.matches('[data-adm-required]')) {
      e.target.classList.remove('is-invalid');
      updateProgress();
    }
  });

  confirmField.addEventListener('change', updateSubmitState);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!confirmField.checked) {
      statusEl.className = 'adm-form-status error';
      statusEl.textContent = 'Please confirm that the information provided is accurate and complete.';
      confirmField.focus();
      return;
    }

    const fields = Array.from(form.querySelectorAll('[data-adm-required]'));
    const invalidFields = fields.filter(field => !isFieldValid(field));

    fields.forEach(field => field.classList.toggle('is-invalid', !isFieldValid(field)));

    if (invalidFields.length) {
      invalidFields[0].focus();
      statusEl.className = 'adm-form-status error';
      statusEl.textContent = 'Please complete all required fields before submitting.';
      return;
    }

    statusEl.className = 'adm-form-status';
    statusEl.textContent = 'Submitting your application...';
    submitBtn.disabled = true;

    const data = Object.fromEntries(new FormData(form).entries());
    data.status = 'pending';
    const whatsappMessage = buildAdmissionWhatsAppMessage(data);

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: buildGoogleFormBody(data).toString(),
      });
      if (typeof API !== 'undefined' && API.admissions) {
        try { await API.admissions.create(data); } catch (err) {}
      }
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
      const waWindow = window.open(whatsappUrl, '_blank');
      if (!waWindow) window.location.href = whatsappUrl;
      form.reset();
      populateInstitutions('');
      updateProgress();
      updateSubmitState();
      statusEl.className = 'adm-form-status success';
      statusEl.textContent = 'Application submitted successfully. Our admissions team will contact you soon.';
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      statusEl.className = 'adm-form-status error';
      statusEl.textContent = 'Unable to submit right now. Please try again.';
      updateSubmitState();
    }
  });

  populateInstitutions(genderField.value);
  updateProgress();
  updateSubmitState();
}

function handleGlobalClick(e) {
  const progFilterBtn = e.target.closest('#programmes-filters [data-cat]');
  if (progFilterBtn) {
    document.querySelectorAll('#programmes-filters [data-cat]').forEach(b => {
      b.className = 'px-4 py-2 rounded-full text-xs font-medium transition-all bg-white dark:bg-black text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800';
    });
    progFilterBtn.className = 'px-4 py-2 rounded-full text-xs font-medium transition-all bg-black text-white dark:bg-white dark:text-black';
    const cat = progFilterBtn.dataset.cat;
    const searchVal = (document.getElementById('programmes-search')?.value || '').toLowerCase();
    filterProgrammes(cat, searchVal);
    return;
  }

  const newsFilterBtn = e.target.closest('#news-filters [data-cat]');
  if (newsFilterBtn) {
    document.querySelectorAll('#news-filters [data-cat]').forEach(b => {
      b.className = 'px-4 py-2 rounded-full text-sm font-medium border-2 border-black/20 text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10';
    });
    newsFilterBtn.className = 'px-4 py-2 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black';
    filterNews(newsFilterBtn.dataset.cat);
    return;
  }

  const homeProgBtn = e.target.closest('#home-programs-filter [data-cat]');
  if (homeProgBtn) {
    document.querySelectorAll('#home-programs-filter [data-cat]').forEach(b => {
      b.className = 'px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800';
    });
    homeProgBtn.className = 'px-4 py-2 rounded-full text-xs font-medium bg-black dark:bg-white text-white dark:text-black';
    const cat = homeProgBtn.dataset.cat;
    document.querySelectorAll('#home-programs-grid [data-category]').forEach(el => {
      el.style.display = cat === 'All' || el.dataset.category === cat ? '' : 'none';
    });
    return;
  }

  const faqBtn = e.target.closest('[data-faq]');
  if (faqBtn) {
    const idx = faqBtn.dataset.faq;
    const answer = document.querySelector(`[data-faq-answer="${idx}"]`);
    const arrow = document.querySelector(`.faq-arrow[data-faq="${idx}"]`);
    if (answer) {
      answer.classList.toggle('hidden');
      if (arrow) arrow.style.transform = answer.classList.contains('hidden') ? '' : 'rotate(180deg)';
    }
    return;
  }

  const copyBtn = e.target.closest('.copy-btn');
  if (copyBtn) {
    const text = copyBtn.dataset.copy;
    navigator.clipboard.writeText(text).then(() => {
      copyBtn.innerHTML = Components.icon('Check', 'size-3.5 text-green-500').outerHTML;
      setTimeout(() => { copyBtn.innerHTML = Components.icon('Copy', 'size-3.5 text-black').outerHTML; }, 2000);
    }).catch(() => {});
    return;
  }

  if (e.target.closest('#admin-login-form')) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const submitBtn = document.getElementById('admin-login-submit');
    const errorDiv = document.getElementById('admin-login-error');
    const errorText = document.getElementById('admin-login-error-text');

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner" style="width:16px;height:16px;border:2px solid rgba(255,255,255,0.3);border-top-color:white;border-radius:50%;animation:spin 0.6s linear infinite;display:inline-block"></span> Signing in...';
    errorDiv?.classList.add('hidden');

    signIn(email, password)
      .then(() => router.navigate('/admin'))
      .catch(() => {
        if (errorText) errorText.textContent = 'Invalid email or password';
        errorDiv?.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.innerHTML = `${Components.icon('LogIn', 'size-4').outerHTML} Sign In`;
      });
    return;
  }

  if (e.target.closest('#toggle-password')) {
    const pwd = document.getElementById('login-password');
    if (pwd) {
      pwd.type = pwd.type === 'password' ? 'text' : 'password';
      e.target.closest('#toggle-password').innerHTML = pwd.type === 'password'
        ? Components.icon('Eye', 'size-4').outerHTML
        : Components.icon('EyeOff', 'size-4').outerHTML;
    }
    return;
  }

  if (e.target.closest('#theme-toggle')) {
    theme.toggle();
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = theme.current === 'dark'
        ? Components.icon('Moon', 'size-3.5').outerHTML
        : Components.icon('Sun', 'size-3.5').outerHTML;
    }
    return;
  }
}

function handleGlobalInput(e) {
  const searchInput = e.target.closest('#programmes-search');
  if (searchInput) {
    const activeCat = document.querySelector('#programmes-filters .bg-black')?.dataset.cat || 'All';
    filterProgrammes(activeCat, searchInput.value.toLowerCase());
  }
}

function filterProgrammes(category, search) {
  const cards = document.querySelectorAll('#programmes-grid > div');
  let visibleCount = 0;
  cards.forEach(card => {
    const matchesCat = category === 'All' || card.dataset.category === category;
    const matchesSearch = !search ||
      (card.dataset.name || '').includes(search) ||
      (card.dataset.type || '').includes(search) ||
      (card.dataset.desc || '').includes(search);
    const show = matchesCat && matchesSearch;
    card.style.display = show ? '' : 'none';
    if (show) visibleCount++;
  });
  const countEl = document.getElementById('programmes-count');
  if (countEl) {
    countEl.textContent = visibleCount === 0 ? 'No institutions found' : `Showing ${visibleCount} of ${cards.length} programmes`;
  }
}

function filterNews(category) {
  const cards = document.querySelectorAll('#news-grid > div');
  cards.forEach(card => {
    card.style.display = category === 'All' || card.dataset.category === category ? '' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', initApp);
