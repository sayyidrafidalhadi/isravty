const Sections = {
  bgImages: ['public/hero/Hero1.png', 'public/hero/Hero2.png', 'public/hero/Hero3.png'],

  trustIndicators: [
    { value: '450+', label: 'Students' },
    { value: '10+', label: 'Institutions' },
    { value: '15+', label: 'Years of Legacy' },
    { value: '50K+', label: 'Global Followers' },
  ],

  renderHero() {
    const section = document.createElement('section');
    section.className = 'relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-gray-900';
    section.id = 'hero-section';

    section.innerHTML = `
      ${this.bgImages.map((src, i) => `
        <div class="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === 0 ? 'opacity-100' : 'opacity-0'}" style="background-image: url('${src}')" data-hero-bg="${i}"></div>
      `).join('')}
      <div class="absolute inset-0 hero-overlay"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-[var(--navy-900)] via-transparent to-[var(--navy-900)]/30"></div>
      <div class="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-br from-[var(--emerald-500)]/10 to-transparent rounded-full blur-[120px]"></div>
      <div class="premium-container relative z-10 pt-24 md:pt-36 pb-12 md:pb-24">
        <div class="max-w-4xl">
          <div class="hero-content">
            <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--emerald-500)]/15 text-[var(--emerald-400)] text-xs font-semibold tracking-widest uppercase mb-6 border border-[var(--emerald-500)]/20 backdrop-blur-sm">
              ${Components.icon('Sparkles', 'size-3').outerHTML}
              Islamic Service &amp; Research Academy
            </span>
            <h1 class="heading-xl text-white text-balance mb-6">
              Shaping leaders.<br>
              <span class="text-white">Transforming lives.</span>
            </h1>
            <p class="text-lg md:text-xl text-[var(--navy-200)] leading-relaxed max-w-2xl mb-10 text-pretty">
              A multi-institutional educational and charitable organization committed to
              producing intellectually capable, spiritually well-rooted, and socially
              responsible individuals through holistic education and community development.
            </p>
            <div class="flex flex-wrap gap-3 mb-16">
              <a href="#/admissions" class="btn-primary border-2 border-white/30 hover:border-white/60">
                Begin Your Journey
                ${Components.icon('ArrowRight', 'size-4').outerHTML}
              </a>
              <a href="#/about" class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/60 transition-all">
                ${Components.icon('BookOpen', 'size-4').outerHTML}
                Explore Our Mission
              </a>
            </div>
            <div class="flex gap-2 mb-12" id="hero-indicators">
              ${this.bgImages.map((_, i) => `
                <button class="h-1 rounded-full transition-all duration-500 ${i === 0 ? 'w-8 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}" data-hero-index="${i}"></button>
              `).join('')}
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t border-[var(--emerald-500)]/20">
              ${this.trustIndicators.map(item => `
                <div>
                  <div class="text-2xl md:text-3xl font-bold font-display text-white">${item.value}</div>
                  <div class="text-xs text-white/40 font-medium uppercase tracking-wider mt-1">${item.label}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Hero background rotation
    let currentIndex = 0;
    setInterval(() => {
      const nextIndex = (currentIndex + 1) % this.bgImages.length;
      const bgs = section.querySelectorAll('[data-hero-bg]');
      bgs.forEach((bg, i) => {
        bg.classList.toggle('opacity-100', i === nextIndex);
        bg.classList.toggle('opacity-0', i !== nextIndex);
      });
      const indicators = section.querySelectorAll('[data-hero-index]');
      indicators.forEach((ind, i) => {
        ind.className = `h-1 rounded-full transition-all duration-500 ${i === nextIndex ? 'w-8 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}`;
      });
      currentIndex = nextIndex;
    }, 5000);

    // Manual indicator click
    section.querySelectorAll('[data-hero-index]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.heroIndex);
        currentIndex = idx;
        const bgs = section.querySelectorAll('[data-hero-bg]');
        bgs.forEach((bg, i) => {
          bg.classList.toggle('opacity-100', i === idx);
          bg.classList.toggle('opacity-0', i !== idx);
        });
        section.querySelectorAll('[data-hero-index]').forEach((ind, i) => {
          ind.className = `h-1 rounded-full transition-all duration-500 ${i === idx ? 'w-8 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}`;
        });
      });
    });

    return section;
  },

  renderPhilosophy() {
    const items = [
      { icon: 'Target', title: 'Our Mission', text: 'To produce intellectually capable, spiritually well-rooted, and socially responsible individuals by blending academic excellence with moral values, innovation, and leadership qualities.' },
      { icon: 'Eye', title: 'Our Vision', text: 'A globally recognized center of educational excellence that sets the benchmark for holistic education, community transformation, and spiritual development worldwide.' },
      { icon: 'Heart', title: 'Core Values', text: 'Faith, Knowledge, Service, and Excellence — guiding every aspect of our educational philosophy and community engagement.' },
      { icon: 'BookOpen', title: 'Educational Philosophy', text: 'We believe in nurturing the complete individual — intellectually, spiritually, and socially — creating graduates who excel academically while remaining deeply rooted in their values.' },
    ];

    return `
      <section class="premium-section bg-white dark:bg-[var(--navy-900)]">
        <div class="premium-container">
          <div class="max-w-6xl mx-auto">
            <div class="max-w-xl mb-16">
              <span class="section-label mb-4">Our Foundation</span>
              <h2 class="heading-lg text-balance mb-4">Guided by purpose, driven by values</h2>
              <p class="text-gray-500 dark:text-[var(--navy-400)] leading-relaxed">Since 2009, ISRA has been dedicated to creating a holistic educational environment that nurtures the complete individual — intellectually, spiritually, and socially.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${items.map((item, i) => `
                <div class="card-philosophy">
                  <div class="icon-box">${Components.icon(item.icon, 'size-5').outerHTML}</div>
                  <h3>${item.title}</h3>
                  <p class="text-sm text-gray-500 dark:text-[var(--navy-400)] leading-relaxed">${item.text}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderWhyChoose() {
    const items = [
      { icon: 'GraduationCap', title: 'Academic Excellence', desc: 'World-class education blending secular knowledge with spiritual values across 10+ specialized institutions.' },
      { icon: 'Users', title: 'Expert Mentorship', desc: '47 dedicated staff members providing personalized guidance and mentoring to every student.' },
      { icon: 'Heart', title: 'Women Empowerment', desc: 'Specialized programs for women\'s education including Hadiya, Alima, and Adawiyya courses serving hundreds of scholars.' },
      { icon: 'Microscope', title: 'Innovation & Research', desc: 'Civil Service Training Centre, Tech at School, and research centres fostering innovation and critical thinking.' },
      { icon: 'Globe', title: 'Global Perspective', desc: 'Students pursuing studies at Jamia Al Azhar, Egypt, central universities, and international institutions.' },
      { icon: 'Award', title: 'Proven Outcomes', desc: '450+ students, 52 Nuran scholars, 475 Hadiya women scholars, and 1400+ employment generated through our programs.' },
    ];

    return `
      <section class="premium-section bg-[var(--navy-50)] dark:bg-[var(--navy-800)]">
        <div class="premium-container">
          <div class="max-w-6xl mx-auto">
            <div class="max-w-xl mb-16">
              <span class="section-label mb-4">Why ISRA</span>
              <h2 class="heading-lg text-balance mb-4">A tradition of excellence</h2>
              <p class="text-[var(--navy-400)] leading-relaxed">What sets ISRA apart is not just our comprehensive academic programs, but our unwavering commitment to developing the complete individual through a unique blend of contemporary and classical education.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              ${items.map(item => `
                <div class="card-why">
                  <div class="icon-box">${Components.icon(item.icon, 'size-5').outerHTML}</div>
                  <h3>${item.title}</h3>
                  <p>${item.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderProgramsBanner() {
    const bg = this.bgImages[0];
    return `
      <section class="relative overflow-hidden" style="background: linear-gradient(rgba(10,22,40,0.88), rgba(15,40,84,0.88)), url('${bg}') center/cover fixed; padding: 6rem 0;">
        <div class="absolute inset-0 bg-gradient-to-r from-[var(--emerald-500)]/10 to-transparent"></div>
        <div class="premium-container relative z-10 text-center">
          <span class="section-label-dark mb-4">Main Programmes &amp; Campuses</span>
          <h2 class="heading-xl text-white text-balance mb-4" style="font-size: clamp(1.75rem, 3.5vw, 2.75rem);">Explore Our <span class="gradient-text-emerald">Academic</span> Offerings</h2>
          <p class="text-base text-white/80 max-w-xl mx-auto mb-8">Discover our comprehensive range of programmes designed to nurture intellectual growth, spiritual development, and professional excellence.</p>
          <a href="#/programmes" class="btn-primary text-sm" style="padding: 1rem 3rem; font-size: 1.05rem; border-radius: 9999px; box-shadow: 0 10px 30px rgba(37, 158, 85, 0.3);">Discover Our Programmes ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
        </div>
      </section>
    `;
  },

  renderPrograms() {
    const institutions = [
      { name: "Mazharul Qura'n Academy", type: 'Islamic Academy', category: 'Academic', icon: 'BookOpen', duration: '4 Years', desc: 'Comprehensive Islamic studies programme blending classical scholarship with modern curriculum.' },
      { name: 'Imam Gazzali Model Academy', type: 'Model Academy', category: 'Academic', icon: 'GraduationCap', duration: '2 Years', desc: 'Integrated academic and Islamic education fostering critical thinking and leadership.' },
      { name: 'Kulliyya Madeenathunnoor Campus', type: 'Higher Islamic Studies', category: 'Academic', icon: 'Library', duration: '3 Years', desc: 'Advanced Islamic higher education with a focus on jurisprudence, theology, and Arabic.' },
      { name: "Thanzeelul Quran Hifz College", type: 'Hifz / Memorisation', category: "Women's", icon: 'ScrollText', duration: '3 Years', desc: 'Specialized Quran memorization programme for women in a supportive environment.' },
      { name: "Khadeejathul Kubra Model Academy", type: "Women's Academy", category: "Women's", icon: 'Heart', duration: '2 Years', desc: 'Holistic education for women combining academic excellence with Islamic values.' },
      { name: 'Hadiya Higher Secondary Campus', type: 'Higher Secondary', category: "Women's", icon: 'School', duration: '2 Years', desc: 'Higher secondary education with science and humanities streams for women.' },
      { name: 'Hadiya Diploma Campus', type: 'Diploma Programmes', category: "Women's", icon: 'GraduationCap', duration: '1 Year', desc: 'Specialized diploma programmes tailored for women\'s professional development.' },
      { name: 'Alima Course with UG', type: 'UG-integrated Islamic Studies', category: "Women's", icon: 'BookOpen', duration: '4 Years', desc: 'Undergraduate degree integrated with advanced Islamic studies for women.' },
      { name: 'Mubashira Course with PG', type: 'PG-integrated Islamic Studies', category: "Women's", icon: 'Library', duration: '2 Years', desc: 'Postgraduate-level Islamic studies for advanced scholarly development.' },
      { name: "Adawiyya Course", type: "Specialized Women's Course", category: "Women's", icon: 'Heart', duration: '1 Year', desc: 'Leadership and character development programme for women community leaders.' },
    ];

    return `
      <section class="premium-section bg-white dark:bg-[var(--navy-900)]">
        <div class="premium-container">
          <div class="max-w-6xl mx-auto">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div class="max-w-xl">
                <span class="section-label mb-4">Academic Offerings</span>
                <h2 class="heading-lg text-balance mb-4">Explore our institutions &amp; programmes</h2>
                <p class="text-gray-500 leading-relaxed">From foundational Islamic studies to advanced research, our 10+ institutions offer diverse educational pathways for every stage of learning.</p>
              </div>
              <a href="#/programmes" class="btn-ghost shrink-0 text-sm !px-5 !py-2.5">View All Programmes ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
            </div>
            <div class="flex gap-2 mb-8" id="home-programs-filter">
              <button class="px-4 py-2 rounded-full text-xs font-medium bg-black dark:bg-white text-white dark:text-black" data-cat="All">All Programmes</button>
              <button class="px-4 py-2 rounded-full text-xs font-medium bg-[var(--navy-50)] text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800" data-cat="Academic">Academic</button>
              <button class="px-4 py-2 rounded-full text-xs font-medium bg-[var(--navy-50)] text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800" data-cat="Women's">Women's</button>
            </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="home-programs-grid">
                ${institutions.map(inst => `
                  <div class="card-why" data-category="${inst.category}" data-name="${inst.name.toLowerCase()}" data-type="${inst.type.toLowerCase()}" data-desc="${inst.desc.toLowerCase()}">
                    <div class="icon-box">${Components.icon(inst.icon, 'size-4').outerHTML}</div>
                    <h3>${inst.name}</h3>
                    <p style="font-size:0.75rem;color:var(--emerald-500);font-weight:600;margin-bottom:0.25rem;">${inst.type} · ${inst.duration}</p>
                    <p>${inst.desc}</p>
                  </div>
                `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderAdmissions() {
    const steps = [
      { icon: 'ClipboardCheck', title: 'Submit Inquiry', desc: 'Reach out through our enquiry form, phone, or email to express your interest.' },
      { icon: 'FileText', title: 'Application', desc: 'Complete the application form with your academic records and personal details.' },
      { icon: 'Users', title: 'Interview', desc: 'Attend a personal interview to discuss your academic goals and aspirations.' },
      { icon: 'Calendar', title: 'Confirmation', desc: 'Receive your admission letter confirming your place and programme details.' },
      { icon: 'GraduationCap', title: 'Enrolment', desc: 'Complete the enrolment process and begin your educational journey with ISRA.' },
    ];

    return `
      <section class="premium-section bg-white dark:bg-[var(--navy-900)]">
        <div class="premium-container">
          <div class="max-w-6xl mx-auto">
            <div class="max-w-xl mb-16">
              <span class="section-label mb-4">Admissions</span>
              <h2 class="heading-lg text-balance mb-4">Begin your journey with ISRA</h2>
              <p class="text-gray-500 leading-relaxed">We welcome students who are eager to pursue excellence in both contemporary and Islamic education. Our admission process is designed to be straightforward and supportive.</p>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              <div>
                <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-200 mb-6 uppercase tracking-wider">Admission Process</h3>
                <div class="space-y-0">
                  ${steps.map((step, i) => `
                    <div class="flex gap-5 group">
                      <div class="flex flex-col items-center">
                        <div class="size-9 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center group-hover:bg-black/10 dark:group-hover:bg-white/10 transition-colors">
                          ${Components.icon(step.icon, 'size-4').outerHTML}
                        </div>
                        ${i < steps.length - 1 ? '<div class="w-px flex-1 bg-gradient-to-b from-black/10 dark:from-white/10 to-transparent min-h-[24px]"></div>' : ''}
                      </div>
                      <div class="pb-6">
                        <h4 class="text-sm font-semibold text-gray-900 dark:text-gray-200 mb-1">${i + 1}. ${step.title}</h4>
                        <p class="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">${step.desc}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div>
                <div class="p-6 md:p-8 rounded-2xl bg-white dark:bg-black border border-gray-200">
                  <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-200 mb-5 uppercase tracking-wider">Required Documents</h3>
                  <ul class="space-y-3 mb-8">
                    ${['Completed application form', 'Academic transcripts and certificates', 'Valid identification document', 'Passport-sized photographs (2)', 'Recommendation letter (if applicable)'].map(req => `
                      <li class="flex items-start gap-3">
                        <span class="size-1.5 rounded-full bg-black dark:bg-white mt-2 shrink-0"></span>
                        <span class="text-sm text-gray-500">${req}</span>
                      </li>
                    `).join('')}
                  </ul>
                  <div class="border-t border-gray-200 pt-5 space-y-3">
                    <a href="#/admissions" class="btn-primary w-full justify-center text-sm">Start Your Application ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
                    <a href="#/contact" class="btn-ghost w-full justify-center text-sm">Speak with Admissions</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderAchievements() {
    return `
      <section class="premium-section bg-white dark:bg-[var(--navy-900)]">
        <div class="premium-container">
          <div class="max-w-6xl mx-auto">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
              <div class="max-w-xl">
                <span class="section-label mb-4">Student Success</span>
                <h2 class="heading-lg text-balance mb-4">Our graduates, our pride</h2>
                <p class="text-gray-500 leading-relaxed">ISRA graduates have made significant contributions across academia, management, science, service industry, and the corporate world.</p>
              </div>
              <a href="#/achievements" class="btn-ghost shrink-0 text-sm !px-5 !py-2.5">View All Achievements ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
              <div class="lg:col-span-3">
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  ${[
                    { label: 'Nuran Scholars', value: 52, icon: 'BookOpen' },
                    { label: 'Al-Hadi Graduates', value: 65, icon: 'GraduationCap' },
                    { label: 'Hadiya Women Scholars', value: 475, icon: 'Heart' },
                    { label: 'Alima Women Scholars', value: 132, icon: 'BookOpen' },
                    { label: 'Central University Students', value: 10, icon: 'Users' },
                    { label: 'Administration & HR', value: 52, icon: 'Users' },
                  ].map(item => `
                    <div class="p-4 rounded-xl bg-[var(--navy-50)] border border-gray-200/60 dark:border-gray-800/60">
                      <div class="flex items-center gap-2 mb-2">
                        ${Components.icon(item.icon, 'size-3.5').outerHTML}
                        <span class="text-xs text-gray-400 dark:text-gray-500">${item.label}</span>
                      </div>
                      <div class="text-2xl font-bold font-display text-black dark:text-white">${item.value}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="lg:col-span-2">
                <div class="h-full p-6 md:p-8 rounded-2xl bg-black dark:bg-gray-900 text-white flex flex-col justify-between">
                  ${Components.icon('Quote', 'size-8 text-white/20 mb-4').outerHTML}
                  <p class="text-sm md:text-base leading-relaxed text-white/80 italic mb-6">&ldquo;ISRA gave me the foundation to pursue my passion for Islamic scholarship. Today, I give back by teaching the next generation of leaders, carrying forward the values instilled in me.&rdquo;</p>
                  <div>
                    <p class="text-sm font-semibold">Dr. Sarah Khan</p>
                    <p class="text-xs text-white/50">Alumna &amp; Professor of Islamic Studies</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="p-6 md:p-8 rounded-2xl bg-[var(--navy-50)] border border-gray-200">
              <div class="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                ${Components.icon('Heart', 'size-6').outerHTML}
                <div>
                  <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-200">Social Welfare Impact</h3>
                  <p class="text-xs text-gray-400 dark:text-gray-500">Beyond academics, ISRA's welfare initiatives have touched thousands of lives</p>
                </div>
              </div>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${[
                  { value: '1400+', label: 'Employment Generated' },
                  { value: '13000+', label: 'Food Kits Distributed' },
                  { value: '8000+', label: 'Ramadan Support Kits' },
                  { value: '100+', label: 'Medical Support Cases' },
                ].map(item => `
                  <div class="text-center p-3 rounded-xl bg-white/60 dark:bg-black/60">
                    <div class="text-xl font-bold font-display text-black dark:text-white">${item.value}</div>
                    <div class="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider mt-0.5">${item.label}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderCTA() {
    return `
      <section class="premium-section bg-gradient-to-br from-[var(--navy-900)] to-[var(--navy-800)]">
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="absolute top-1/2 left-1/4 w-72 h-72 bg-[var(--emerald-500)]/5 rounded-full blur-[100px]"></div>
          <div class="absolute bottom-0 right-0 w-96 h-96 bg-[var(--emerald-500)]/3 rounded-full blur-[120px]"></div>
        </div>
        <div class="premium-container relative z-10">
          <div class="max-w-2xl mx-auto text-center">
            ${Components.icon('Sparkles', 'size-6 text-white mx-auto mb-6').outerHTML}
            <h2 class="heading-xl text-white text-balance mb-6">Ready to begin your journey?</h2>
            <p class="text-base md:text-lg text-white/60 leading-relaxed mb-10 max-w-lg mx-auto">Join a community of scholars and leaders shaping the future through knowledge, faith, and service.</p>
            <div class="flex flex-wrap justify-center gap-3">
              <a href="#/admissions" class="btn-primary text-sm">Apply for Admission ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
              <a href="#/contact" class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-[var(--emerald-400)] hover:text-[var(--emerald-300)] border border-[var(--emerald-500)]/20 hover:border-[var(--emerald-500)]/40 transition-all">Contact Admissions</a>
            </div>
          </div>
        </div>
      </section>
    `;
  },
};
