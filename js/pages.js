const OFFICE_BEARERS = [
  { name: 'Dr. Muhammed Abdul Hakeem Azhari', designation: 'Chief Patron', category: 'Patrons', image: 'public/office-bearers/patrons-01-02.jpg' },
  { name: 'Sayyid Sharafudheen Jamalullaili', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-01-03.jpg' },
  { name: 'Bava Darimi', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-01.jpg' },
  { name: 'Abdul Jabbar (Hotpack)', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-02.jpg' },
  { name: 'Asif Aluva', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-03.jpg' },
  { name: 'Haris Haji (Bismi)', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-04.jpg' },
  { name: 'Jaleel Haji Guruvayoor', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-05.jpg' },
  { name: 'Saleem Chuloor', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-06.jpg' },
  { name: 'Shanavas Mangad', designation: 'Patron', category: 'Patrons', image: 'public/office-bearers/patrons-02-07.jpg' },
  { name: 'Bava Haji', designation: 'Patron', category: 'Patrons', image: '' },
  { name: 'Khader Jalal Enamavu', designation: 'Chairman', category: 'Chairman and President', image: 'public/office-bearers/leadership-01.jpg' },
  { name: 'Basheer Rahmani', designation: 'President', category: 'Chairman and President', image: 'public/office-bearers/leadership-02.jpg' },
  { name: 'Sayyid Hussein Thangal Vadannappally', designation: 'General Secretary', category: 'General Secretary', image: 'public/office-bearers/hussain-thangal.jpeg' },
  { name: 'Hamza Haji P. M.', designation: 'Treasurer', category: 'Treasurer and CEO', image: 'public/office-bearers/leadership-04.jpg' },
  { name: 'Abdunnasar Kallayil', designation: 'CEO', category: 'Treasurer and CEO', image: 'public/office-bearers/leadership-05.jpg' },
  { name: 'Abdul Majid Haji', designation: 'Vice Chairman', category: 'Vice Chairmen', image: 'public/office-bearers/office-01.jpg' },
  { name: 'Abubacker Saqafi', designation: 'Vice Chairman', category: 'Vice Chairmen', image: '' },
  { name: 'Haneefa Haji P. U.', designation: 'Vice President', category: 'Vice Presidents', image: 'public/office-bearers/office-03.jpg' },
  { name: 'Kasim Thangal', designation: 'Vice President', category: 'Vice Presidents', image: 'public/office-bearers/office-04.jpg' },
  { name: 'Ahmad Haji', designation: 'Vice President', category: 'Vice Presidents', image: '' },
  { name: 'P. S. Muhammed Ali', designation: 'Secretary', category: 'Secretaries', image: 'public/office-bearers/office-06.jpg' },
  { name: 'Uvais R. A.', designation: 'Secretary', category: 'Secretaries', image: 'public/office-bearers/office-07.jpg' },
  { name: 'R. K. Muhammed Ali', designation: 'Secretary', category: 'Secretaries', image: 'public/office-bearers/office-08.jpg' },
  { name: 'A. M. Usman', designation: 'Secretary', category: 'Secretaries', image: 'public/office-bearers/office-09.jpg' },
  { name: 'Basheer Besto', designation: 'Secretary', category: 'Secretaries', image: 'public/office-bearers/office-10.jpg' },
  { name: 'RK Muhammad Ali', designation: 'Admin Secretary', category: 'Admin Staffs', image: 'public/office-bearers/admin-01.jpg' },
  { name: 'Yousuf Saqafi', designation: 'Finance Secratry', category: 'Admin Staffs', image: 'public/office-bearers/admin-02.jpg' },
  { name: 'Sayyid Muneeb Mueeni', designation: 'Transportation Officer', category: 'Admin Staffs', image: '' },
  { name: 'Rafi Saquafi', designation: 'Dean', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-a-01.jpg' },
  { name: 'Junaid Nurani Assaquafi', designation: 'Coordinator, Jamia Madeenathunnoor', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-a-02.jpg' },
  { name: 'Abdu Rahman Sidheeqi Kamil Saquafi', designation: 'HOD, High School', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-a-03.jpg' },
  { name: 'Yousuf Saquafi', designation: '', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-a-04.jpg' },
  { name: 'Ubaid Noorani Assaquafi', designation: '', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-a-05.jpg' },
  { name: 'Hafiz Faisal Rahmani', designation: 'HOD, Hifz', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-a-06.jpg' },
  { name: 'Fathihi', designation: '', category: 'ISRA Main Campus', image: '' },
  { name: 'Ali Hyder Saquafi', designation: '', category: 'ISRA Main Campus', image: 'public/office-bearers/campus-b-07.jpg' },
  { name: 'Anas Ahsani', designation: '', category: 'ISRA Main Campus', image: '' },
];

function officeBearerPhoto(member) {
  if (member.image) {
    return `<div class="ob-photo"><img src="${member.image}" alt="Portrait of ${escapeHtml(member.name)}" loading="lazy"></div>`;
  }
  return `
    <div class="ob-photo ob-photo-placeholder" role="img" aria-label="Photograph not available">
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <circle cx="60" cy="44" r="23"></circle>
        <path d="M16 110c4.5-25 23.5-37 44-37s39.5 12 44 37"></path>
      </svg>
    </div>`;
}

function officeBearerProfile(member, options = {}) {
  const classes = ['ob-profile'];
  if (options.featured) classes.push('ob-profile-featured');
  if (options.pill) classes.push('ob-profile-pill');
  return `
    <div class="${classes.join(' ')}">
      ${officeBearerPhoto(member)}
      <div class="ob-identity">
        <p class="ob-name">${escapeHtml(member.name)}</p>
        ${member.designation ? `<p class="ob-role">${escapeHtml(member.designation)}</p>` : ''}
      </div>
    </div>`;
}

function officeBearerGrid(members, layout = 'auto') {
  return `<div class="ob-grid ob-grid-${layout}">${members.map(member => officeBearerProfile(member)).join('')}</div>`;
}

function officeBearerSection(title, members, options = {}) {
  return `
    <section class="ob-section ${options.className || ''}">
      <h2 class="ob-section-title">${title}</h2>
      ${options.intro ? `<p class="ob-section-intro">${options.intro}</p>` : ''}
      ${officeBearerGrid(members, options.layout || 'auto')}
    </section>`;
}

const Pages = {
  home() {
    const hero = Sections.renderHero();
    const heroHtml = hero.outerHTML;
    return heroHtml + Sections.renderGeneralSecretaryCta() + Sections.renderAchievementsCarousel() + Sections.renderAbout() + Sections.renderStats() + Sections.renderAlumni() + Sections.renderProgramsBanner() + Sections.renderActivities() + Sections.renderNews() + Sections.renderDonate() + Sections.renderEnquiry() + Sections.renderDonationModal() + Sections.renderFloatingBtn();
  },

  about() {
    const values = [
      { label: 'Faith', desc: 'Rooted in Islamic principles and spiritual values', icon: 'Heart' },
      { label: 'Knowledge', desc: 'Commitment to academic and spiritual learning', icon: 'BookOpen' },
      { label: 'Service', desc: 'Dedicated to community welfare and social development', icon: 'Users' },
      { label: 'Excellence', desc: 'Striving for the highest standards in all endeavors', icon: 'Award' },
    ];
    const timeline = [
      { year: '2009', event: 'ISRA registered under Indian Trust Act', desc: 'Founded with a vision to create holistic educational opportunities blending contemporary and Islamic knowledge.' },
      { year: '2010', event: 'First educational programs launched', desc: 'Began offering foundational Islamic and academic programs to the local community.' },
      { year: '2012', event: 'Residential madrassa and higher secondary', desc: 'Expanded with residential facilities and higher secondary education programmes.' },
      { year: '2020', event: 'Vision 2030 and major expansions', desc: 'Civil Service Training Centre, Tech at School, and multiple new initiatives launched.' },
      { year: '2023', event: '16 development projects unveiled', desc: 'ISRA Vision 2050 roadmap established with 16 major projects for comprehensive development.' },
    ];

    return `
      <div class="min-h-screen bg-[var(--clr-bg-light)] dark:bg-[var(--navy-900)]">
        <section class="premium-section pb-0">
          <div class="premium-container pt-28 md:pt-36">
            <div class="max-w-4xl">
              <span class="section-label mb-4">About ISRA</span>
              <h1 class="heading-xl text-balance mb-6">Islamic Service <span class="gradient-text-emerald">&amp; Research Academy</span></h1>
              <p class="text-lg md:text-xl text-[var(--navy-400)] leading-relaxed max-w-3xl text-pretty mb-4">A multi-institutional educational and charitable organization located in Vatanappally, Thrissur District, Kerala — dedicated to shaping well-rounded individuals intellectually, spiritually, and socially since 2009.</p>
              <p class="text-base text-[var(--navy-300)] dark:text-[var(--navy-400)] leading-relaxed max-w-2xl text-pretty">ISRA has grown beyond the boundaries of education to become a comprehensive social and humanitarian movement, providing diverse educational opportunities from foundational to advanced levels while engaging in numerous social welfare projects.</p>
            </div>
          </div>
        </section>

        <section class="premium-section">
          <div class="premium-container">
            <div class="max-w-4xl mx-auto">
              <div class="relative p-8 md:p-12 rounded-2xl bg-gradient-to-br from-gray-100 to-white dark:to-black border border-gray-200">
                ${Components.icon('Quote', 'size-10 text-black/5 dark:text-white/10 absolute top-6 left-6').outerHTML}
                <div class="relative z-10">
                  <span class="section-label mb-4">Leadership</span>
                  <h2 class="heading-lg mb-6">Message from the General Secretary</h2>
                  <div class="space-y-4">
                    <p class="text-base text-gray-500 leading-relaxed italic">&ldquo;It gives me great pleasure to present this institution to you. ISRA has grown from a humble beginning into a vibrant educational and humanitarian movement. Our journey has been one of faith, dedication, and tireless service to humanity. Every student who passes through our institutions carries with them not just knowledge, but a deep sense of responsibility towards society.</p>
                    <p class="text-base text-gray-500 leading-relaxed italic">Our Vision 2050 aims at establishing ISRA as a globally recognized center of educational excellence while remaining deeply rooted in our Islamic values and cultural heritage. I invite you to join us in this noble mission of shaping generations and transforming lives.&rdquo;</p>
                  </div>
                  <div class="flex items-center gap-4 mt-8 pt-6 border-t border-gray-200">
                    <div class="size-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
                      <img src="public/office-bearers/hussain-thangal.jpeg" alt="Sayyid Hussein Thangal Vadannappally" class="w-full h-full object-cover">
                    </div>
                    <div>
                      <p class="text-sm font-semibold text-gray-900 dark:text-gray-200">Sayyid Hussein Thangal Vadannappally</p>
                      <p class="text-xs text-gray-400 dark:text-gray-500">General Secretary, ISRA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="premium-section bg-[var(--navy-50)] dark:bg-[var(--navy-800)]">
          <div class="premium-container">
            <div class="max-w-6xl mx-auto">
              <div class="max-w-xl mb-12">
                <span class="section-label mb-4">Our Values</span>
                <h2 class="heading-lg text-balance mb-4">Principles that guide us</h2>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                ${values.map(v => `
                  <div class="card-value">
                    <div class="icon-box">${Components.icon(v.icon, 'size-4').outerHTML}</div>
                    <h3>${v.label}</h3>
                    <p>${v.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </section>

        <section class="premium-section">
          <div class="premium-container">
            <div class="max-w-4xl mx-auto">
              <div class="max-w-xl mb-12">
                <span class="section-label mb-4">Our Journey</span>
                <h2 class="heading-lg text-balance mb-4">A legacy of growth</h2>
              </div>
              <div class="space-y-0">
                ${timeline.map((item, i) => `
                  <div class="flex gap-6 group">
                    <div class="flex flex-col items-center">
                      <div class="size-4 rounded-full bg-black dark:bg-white ring-4 ring-white dark:ring-black shrink-0"></div>
                      ${i < timeline.length - 1 ? '<div class="w-px flex-1 bg-gradient-to-b from-black/15 dark:from-white/15 to-transparent"></div>' : ''}
                    </div>
                    <div class="pb-8 -mt-1">
                      <span class="text-xs font-bold text-black uppercase tracking-wider">${item.year}</span>
                      <h3 class="text-base font-semibold text-gray-900 dark:text-gray-200 mt-1 mb-1">${item.event}</h3>
                      <p class="text-sm text-gray-400 dark:text-gray-500 leading-relaxed">${item.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </section>

        <section class="premium-section bg-gradient-to-br from-black to-black dark:from-gray-900 dark:to-gray-950">
          <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-1/3 left-1/4 w-72 h-72 bg-black/5 dark:bg-white/10 rounded-full blur-[100px]"></div>
          </div>
          <div class="premium-container relative z-10">
            <div class="max-w-3xl mx-auto text-center">
              <span class="section-label section-label-dark mb-4">Vision 2050</span>
              <h2 class="heading-xl text-white text-balance mb-6">Shaping the next generation</h2>
              <p class="text-base md:text-lg text-white/60 leading-relaxed mb-8 max-w-2xl mx-auto">ISRA Vision 2050 aims at establishing the institution as a globally recognized center of educational excellence while remaining deeply rooted in Islamic values and cultural heritage.</p>
              <a href="#/admissions" class="btn-primary inline-flex text-sm">Be Part of Our Future ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  programmes() {
    const programmes = [
      {
        title: "Mazharul Qura'n Academy", tag: 'Academic Campus', number: '01',
        img: 'public/programmes/mazharul-quran.png',
        lead: 'Comprehensive Islamic studies programme blending classical scholarship with modern curriculum.',
        desc: 'Established as a premier institution, Mazharul Qura\'n Academy offers a transformative educational experience rooted in Quranic sciences and jurisprudence. Students embark on a journey that nurtures their religious, academic, and personal development under the guidance of expert scholars and qualified educators.',
        highlights: ['Complete Quranic Sciences Programme', 'Integrated Academic Curriculum', 'Expert Scholars & Qualified Teachers', 'Tajweed & Qira\'at Training'],
      },
      {
        title: 'Imam Gazzali Model Academy', tag: 'Academic Campus', number: '02',
        img: 'public/programmes/imam-gazzali.png',
        lead: 'Model academy program integrating Islamic values with modern learning and academic excellence.',
        desc: 'Named after the legendary Islamic scholar Imam Abu Hamid al-Ghazali, this academy embodies his philosophy of harmonizing sacred knowledge with worldly learning. The curriculum is thoughtfully designed to cultivate students who are intellectually sharp, morally upright, and spiritually grounded.',
        highlights: ['Values-Driven Academic Curriculum', 'Modern Science & Technology Integration', 'Character Building & Leadership Training', 'Extracurricular Development Programmes'],
      },
      {
        title: 'Kulliyya Madeenathunnoor Campus', tag: 'Higher Education Campus', number: '03',
        img: 'public/programmes/kulliyya-madeenathunnoor.jpg',
        lead: 'Advanced campus for higher Islamic studies and research, affiliated with Jamia Madeenathunnoor.',
        desc: 'ISRA Vatanappally serves as a prestigious off-campus center of Jamia Madeenathunnoor, integrating sacred Islamic values with modern academic learning. This collaboration emphasizes moral virtues alongside intellectual growth, creating a nurturing environment for students to excel.',
        highlights: ['Affiliated with Jamia Madeenathunnoor', 'Advanced Islamic Higher Studies', 'Arabic Language & Literature Mastery', 'Pathway to Post-Graduate Studies'],
      },
      {
        title: "Thanzeelul Quran Hifz College", tag: "Women's Campus", number: '04',
        img: 'public/programmes/hifz-quran.png',
        lead: 'Specialized Quran memorization programme for women in a supportive environment.',
        desc: 'Thanzeelul Quran Hifz College provides a dedicated space for women to memorize the Holy Quran with proper Tajweed and Tarteel. The programme combines spiritual devotion with academic rigor, ensuring students emerge as accomplished Hafizat.',
        highlights: ['Complete Quran Memorization (Hifz)', 'Tajweed & Tarteel Training', 'Supportive All-Women Environment', 'Integrated Academic Studies'],
      },
      {
        title: "Khadeejathul Kubra Model Academy for Women", tag: "Women's Campus", number: '05',
        img: 'public/programmes/women-library.jpg',
        lead: "Specialized academy dedicated to women's Islamic education and holistic development.",
        desc: "Named after Khadeejathul Kubra (RA), this academy empowers women through comprehensive Islamic education blended with contemporary knowledge. The curriculum nurtures intellectual growth, spiritual depth, and leadership qualities.",
        highlights: ["Women's Comprehensive Islamic Education", 'Holistic Personality Development', 'Leadership & Life Skills Training', 'Community Engagement Programs'],
      },
      {
        title: 'Hadiya Higher Secondary Campus', tag: "Women's Campus", number: '06',
        img: 'public/programmes/hadiya-students.jpeg',
        lead: 'Higher secondary education with integrated Islamic studies for women.',
        desc: 'Hadiya Higher Secondary Campus offers a unique educational pathway where students pursue their higher secondary education while simultaneously engaging in structured Islamic learning. This dual-track approach ensures graduates are well-prepared for both worldly success and spiritual fulfillment.',
        highlights: ['Higher Secondary with Islamic Studies', 'Science & Humanities Streams', 'Qualified Faculty & Mentors', 'College Preparation & Guidance'],
      },
      {
        title: 'Hadiya Diploma Campus', tag: "Women's Campus", number: '07',
        img: 'public/programmes/hadiya-calendar.jpg',
        lead: 'Specialized diploma programmes for women with integrated Islamic studies for professional development.',
        desc: 'Hadiya Diploma Campus offers focused one-year diploma programmes designed to equip women with practical skills and Islamic knowledge. These programmes prepare students for meaningful careers while maintaining strong Islamic values.',
        highlights: ['Professional Diploma Programmes', 'Islamic Studies Integration', 'Skill-Based Practical Training', 'Career Guidance & Support'],
      },
      {
        title: 'Alima Course with UG', tag: "Women's Campus", number: '08',
        img: 'public/programmes/women-library-2.jpg',
        lead: 'Undergraduate degree integrated with the Alima Islamic studies programme for comprehensive learning.',
        desc: 'This pioneering four-year programme allows women to earn an undergraduate degree while simultaneously completing the prestigious Alima (Islamic scholarship) course. Graduates emerge with dual qualifications, ready to excel in both academic and religious spheres.',
        highlights: ['UG Degree + Alima Qualification', 'Four-Year Integrated Programme', 'Dual Accreditation Pathway', 'Advanced Islamic Scholarship'],
      },
      {
        title: 'Mubashira Course with PG', tag: "Women's Campus", number: '09',
        img: 'public/programmes/hadiya-classroom.jpeg',
        lead: 'Postgraduate degree integrated with the Mubashira Islamic studies programme.',
        desc: 'This postgraduate-level programme offers advanced Islamic studies for women seeking deeper scholarly development. Integrated with a postgraduate degree, it prepares graduates for leadership roles in education, community service, and Islamic scholarship.',
        highlights: ['PG Degree + Mubashira Qualification', 'Advanced Islamic Research', 'Academic & Spiritual Excellence', 'Leadership Development'],
      },
      {
        title: "Adawiyya Course", tag: "Women's Campus", number: '10',
        img: 'public/programmes/women-quran.jpeg',
        lead: 'A specialized course uniquely designed for advanced Islamic scholarship among women.',
        desc: 'The Adawiyya Course is a unique one-year intensive programme designed for women who wish to deepen their Islamic knowledge and emerge as community leaders. It focuses on advanced Islamic jurisprudence, Quranic exegesis, and leadership training.',
        highlights: ['Advanced Islamic Jurisprudence', 'Quranic Exegesis & Tafsir', 'Community Leadership Training', 'One-Year Intensive Programme'],
      },
      {
        title: 'ISRA Humanitarian Relief', heading: 'ISRA <span>Humanitarian Relief</span>', tag: 'Social Welfare', number: '11',
        img: 'public/programmes/humanitarian-relief.jpeg',
        lead: 'ISRA Humanitarian Relief is the compassionate arm of Isra Vatanappally, responding swiftly and effectively to crises and human suffering.',
        desc: "From natural disaster response to ongoing support for vulnerable communities, ISRA Humanitarian Relief mobilizes volunteers, resources, and expertise to provide immediate aid — including food, shelter, medical assistance, and rehabilitation support. The wing operates with a deep commitment to the Islamic principle of Ihsan (excellence in doing good) and has responded to floods, pandemics, and other emergencies across Kerala and beyond.",
        extra: ['The programme also runs regular blood donation drives, free medical camps, and welfare distribution events that serve thousands annually.'],
        highlights: ['Natural Disaster Response & Relief', 'Medical Camps & Blood Donation Drives', 'Food & Shelter Distribution', 'Community Rehabilitation Support'],
      },
      {
        title: 'ISRA Media', heading: 'ISRA <span>Media</span>', tag: 'Media &amp; Communications', number: '12',
        img: 'public/programmes/isra-media.png',
        lead: 'ISRA Media is the digital and creative communications wing of Isra Vatanappally, harnessing the power of modern media to educate, inspire, and connect.',
        desc: "Equipped with professional-grade production facilities, ISRA Media produces high-quality video content, documentaries, live event broadcasts, and social media campaigns that showcase the institution's achievements, amplify educational content, and engage a global audience. The team consists of talented young professionals and students trained in videography, graphic design, content writing, and digital marketing.",
        extra: ['From campus event coverage to compelling educational series, ISRA Media serves as the voice and visual identity of the institution in the digital landscape.'],
        highlights: ['Professional Video & Documentary Production', 'Social Media & Digital Campaigns', 'Live Event Broadcasting', 'Student Media Training Programme'],
      },
      {
        title: 'Voluntary Service Initiatives', heading: 'Voluntary <span>Service Initiatives</span>', tag: 'Community Service', number: '13',
        img: '',
        lead: "ISRA's Voluntary Service Initiatives cultivate a spirit of selfless service among students and alumni, embedding social responsibility into the institution's DNA.",
        desc: 'From organizing neighbourhood clean-up drives and environmental conservation projects to conducting free tutoring sessions and elderly care visits, ISRA volunteers are a force for positive change in the community. The programme instills values of empathy, teamwork, and civic duty, ensuring that every graduate carries with them a lifelong commitment to serving humanity.',
        extra: ["Regular campaigns such as tree plantation drives, public health awareness programmes, and community development projects make ISRA's voluntary wing one of the most active and impactful student-led service bodies in the region."],
        highlights: ['Environmental Conservation Projects', 'Community Clean-Up & Development', 'Elderly Care & Social Welfare Visits', 'Public Health Awareness Campaigns'],
      },
      {
        title: 'SYNAPTICS', heading: 'SYNAPTICS <span>Technology Initiative</span>', tag: 'Technology & Innovation', number: '14',
        img: 'public/programmes/synaptics.jpeg',
        lead: 'SYNAPTICS is the technology initiative of ISRA Vatanappally, nurturing technical curiosity, digital skills, and a culture of innovation among students and the wider community.',
        desc: 'Bringing together students, mentors, and industry professionals, SYNAPTICS hosts workshops, hackathons, tech talks, and hands-on project labs across emerging fields such as artificial intelligence, robotics, programming, design, and digital media. The initiative bridges classical scholarship with modern technology, preparing learners to build purposeful solutions for society.',
        extra: ['From beginner-friendly coding sessions to collaborative innovation challenges, SYNAPTICS gives every learner the confidence and tools to explore, experiment, and create responsibly.'],
        highlights: ['AI, Robotics & Emerging Tech Workshops', 'Hackathons & Project-Based Learning', 'Industry Talks & Mentorship', 'Digital Skills for Community Impact'],
      },
    ];

    return `
      <div>
        <section class="prog-hero" style="background-image: url('public/hero/Hero2.png');">
          <div class="prog-hero-overlay"></div>
          <div class="container prog-hero-content">
            <h1 class="prog-hero-title">Our <span>Programmes</span> &amp; Campuses</h1>
            <p class="prog-hero-sub">Comprehensive academic and spiritual development pathways rooted in tradition, embracing the future.</p>
          </div>
        </section>

        ${programmes.map((prog, i) => `
          <section class="prog-detail-section ${i % 2 === 1 ? 'prog-alt' : ''}">
            <div class="container prog-detail-grid ${i % 2 === 1 ? 'prog-detail-grid-reverse' : ''}">
              <div class="prog-detail-img-wrap">
                <img src="${prog.img}" alt="${prog.title}" class="prog-detail-img">
                <div class="prog-number-badge">${prog.number}</div>
              </div>
              <div class="prog-detail-content">
                <span class="section-tag">${prog.tag}</span>
                <h2>${prog.heading || `${prog.title.split(' ').slice(0, -1).join(' ')} <span>${prog.title.split(' ').pop()}</span>`}</h2>
                <p class="lead">${prog.lead}</p>
                ${[prog.desc, ...(prog.extra || [])].map(p => `<p>${p}</p>`).join('')}
                <ul class="prog-highlights">
                  ${prog.highlights.map(h => `
                    <li><span class="check">✓</span> ${h}</li>
                  `).join('')}
                </ul>
              </div>
            </div>
          </section>
        `).join('')}
        <a href="#/admissions" class="admission-badge" title="Click to Get Admission">Click to Get Admission</a>
      </div>
    `;
  },

  events() {
    return `
      <main class="min-h-screen pt-24 pb-16 bg-white dark:bg-[var(--navy-900)]">
        <div class="container mx-auto px-4">
          <div class="text-center mb-8">
            <span class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--navy-700)] bg-[var(--navy-100)] dark:bg-[var(--navy-700)]/20 dark:text-[var(--emerald-400)] px-3 py-1 rounded-full mb-3">${Components.icon('CalendarX2', 'size-3.5').outerHTML} ISRA Events</span>
            <h1 class="text-4xl md:text-5xl font-display font-bold text-[var(--navy-800)] dark:text-[var(--emerald-200)] mb-3">Events &amp; Updates</h1>
            <p class="text-lg text-[var(--navy-400)] max-w-2xl mx-auto">Stay connected with live and upcoming events</p>
          </div>
          <div class="max-w-md mx-auto mt-16 text-center">
            <div class="inline-flex items-center justify-center size-20 rounded-2xl bg-[var(--navy-100)] dark:bg-[var(--navy-700)] mb-6">${Components.icon('CalendarX2', 'size-9 text-[var(--navy-400)] dark:text-[var(--emerald-400)]').outerHTML}</div>
            <h2 class="text-2xl font-display font-semibold text-[var(--navy-800)] dark:text-[var(--emerald-200)] mb-2">No Ongoing Events</h2>
            <p class="text-[var(--navy-400)] leading-relaxed">There are no events scheduled at the moment. Please check back later for upcoming programmes, workshops, and community gatherings.</p>
          </div>
        </div>
      </main>
    `;
  },

  news() {
    const newsItems = [
      { title: 'ISRA Scholars Win National Competition', category: 'General News', date: '2024-12-10', excerpt: 'ISRA students demonstrated exceptional knowledge and skills at the national Islamic studies competition.' },
      { title: 'Brainiacs Study Tips: Effective Learning Strategies', category: 'Brainiacs (Study)', date: '2024-12-08', excerpt: 'Discover proven study techniques and learning strategies from top ISRA students.' },
      { title: 'New Research Center Inaugurated', category: 'General News', date: '2024-12-05', excerpt: 'ISRA opens new state-of-the-art research center for Islamic studies.' },
      { title: 'Student Achievement Recognition Day', category: 'General News', date: '2024-11-28', excerpt: 'Annual ceremony honoring outstanding student achievements across all programs.' },
      { title: 'Brainiacs Resource Guide Released', category: 'Brainiacs (Study)', date: '2024-11-20', excerpt: 'Comprehensive study resource guide now available for all ISRA students.' },
      { title: 'Community Outreach Program Success', category: 'General News', date: '2024-11-15', excerpt: 'ISRA community outreach program reaches thousands with educational support.' },
    ];

    const items = JSON.stringify(newsItems);

    return `
      <main class="min-h-screen pt-24 pb-16">
        <div class="container mx-auto px-4">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-gray-200 mb-4 text-center">ISRA News &amp; Brainiacs</h1>
          <p class="text-lg text-gray-500 mb-8 text-center max-w-2xl mx-auto">Stay informed with the latest institutional news and study resources</p>
          <div class="flex flex-wrap gap-3 justify-center mb-10" id="news-filters">
            <button class="px-4 py-2 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black" data-cat="All">All</button>
            <button class="px-4 py-2 rounded-full text-sm font-medium border-2 border-black/20 text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10" data-cat="General News">General News</button>
            <button class="px-4 py-2 rounded-full text-sm font-medium border-2 border-black/20 text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10" data-cat="Brainiacs (Study)">Brainiacs (Study)</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="news-grid">
            ${newsItems.map(article => `
              <div class="p-6 rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10 hover:shadow-lg transition-all duration-300 group" data-category="${article.category}">
                <div class="flex justify-between items-start mb-3">
                  <h3 class="text-lg font-semibold font-display text-gray-900 dark:text-gray-200 line-clamp-2 group-hover:text-black transition-colors">${article.title}</h3>
                  <span class="inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-3 py-0.5 text-xs font-medium whitespace-nowrap transition-all ${article.category === 'Brainiacs (Study)' ? 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-gray-900 dark:text-gray-400 dark:border-gray-800' : 'bg-black text-white border-transparent dark:bg-white dark:text-black'} shrink-0 ml-2">${article.category}</span>
                </div>
                <p class="text-gray-500 text-sm mb-4 line-clamp-3">${article.excerpt}</p>
                <div class="flex justify-between items-center">
                  <span class="text-xs text-gray-500">${new Date(article.date).toLocaleDateString()}</span>
                  <a href="#" class="text-black dark:text-white underline-offset-4 hover:underline text-sm">Read More →</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </main>
    `;
  },

  brainiacs() {
    const tips = [
      { icon: 'BookOpen', title: 'Effective Memorization', desc: 'Use spaced repetition and active recall techniques for better retention.' },
      { icon: 'Clock', title: 'Time Management', desc: 'Create a study schedule, prioritize tasks, and take regular breaks.' },
      { icon: 'FileText', title: 'Note-Taking Methods', desc: 'Try the Cornell method or mind mapping for better organization.' },
      { icon: 'Target', title: 'Exam Preparation', desc: 'Start early, practice past papers, and form study groups.' },
      { icon: 'Lightbulb', title: 'Active Learning', desc: 'Engage with material through discussion, teaching others, and application.' },
      { icon: 'Heart', title: 'Balance & Wellness', desc: 'Maintain a healthy balance between studies, worship, and rest.' },
    ];

    return `
      <main class="min-h-screen pt-24 pb-16">
        <div class="container mx-auto px-4">
          <div class="text-center mb-4">
            <span class="inline-flex items-center gap-1.5 text-sm font-semibold tracking-widest uppercase text-black mb-3">${Components.icon('Lightbulb', 'size-3.5').outerHTML} Brainiacs Study Section</span>
          </div>
          <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-gray-200 mb-4 text-center">Study Tips &amp; Resources</h1>
          <p class="text-lg text-gray-500 mb-10 text-center max-w-2xl mx-auto">A dedicated space for study-related content, tips, resources, and academic achievements</p>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            ${tips.map(tip => `
              <div class="p-6 rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div class="size-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center mb-4 group-hover:bg-black/10 dark:group-hover:bg-white/10 transition-colors">${Components.icon(tip.icon, 'size-5 text-black').outerHTML}</div>
                <h3 class="text-lg font-semibold font-display text-gray-900 dark:text-gray-200 mb-2 group-hover:text-black transition-colors">${tip.title}</h3>
                <p class="text-sm text-gray-500 leading-relaxed">${tip.desc}</p>
              </div>
            `).join('')}
          </div>
          <div class="max-w-3xl mx-auto p-8 bg-gray-100 dark:bg-black rounded-xl">
            <h2 class="text-2xl font-semibold font-display text-gray-900 dark:text-gray-200 mb-6 text-center">Downloadable Resources</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${[{ name: 'Study Guide PDF', icon: 'FileText' }, { name: 'Practice Tests', icon: 'ClipboardCheck' }, { name: 'Reference Materials', icon: 'BookOpen' }, { name: 'Video Tutorials', icon: 'ExternalLink' }].map(r => `
                <button class="inline-flex items-center gap-2 rounded-xl text-sm font-medium transition-all duration-200 h-auto py-4 rounded-xl border-2 border-black/20 text-black hover:bg-black/5 hover:border-black/40 dark:border-white/20 dark:text-white dark:hover:bg-white/10 dark:hover:border-white/40 active:scale-[0.97]">${Components.icon(r.icon, 'size-4').outerHTML} ${r.name}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </main>
    `;
  },

  admissions() {
    return `
      <div>
        <section class="prog-hero" style="background: var(--clr-bg-light);">
          <div class="container prog-hero-content">
            <h1 class="prog-hero-title">Begin your journey <span>with ISRA</span></h1>
            <p class="prog-hero-sub">Join a community dedicated to academic excellence, spiritual growth, and meaningful impact. We welcome students who are eager to pursue knowledge and make a difference.</p>
            <div class="prog-hero-actions">
              <a href="#/apply" class="btn-primary-ref">Start Your Application</a>
              <a href="tel:+919946134424" class="btn-outline-ref">Speak with Admissions</a>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  admissionForm() {
    return `
      <div class="adm-page">
        <div class="adm-shell">
          <header class="adm-page-header">
            <div class="adm-header-row">
              <a href="#/admissions" class="adm-back" aria-label="Back to admissions">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
              </a>
              <h1 class="adm-page-title">Admission Form</h1>
              <span class="adm-header-spacer" aria-hidden="true"></span>
            </div>
            <p class="adm-page-subtitle">Please complete all fields to apply for admission</p>
          </header>
        </div>

        <div class="adm-progress">
          <div class="adm-shell">
            <div class="adm-progress-head">
              <span>Application progress</span>
              <span id="admProgressText">0%</span>
            </div>
            <div class="adm-progress-track" id="admProgressBar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="adm-progress-fill" id="admProgressFill"></div>
            </div>
          </div>
        </div>

        <div class="adm-shell">
          <form class="adm-form" id="admissionForm" novalidate>
            <section class="adm-card">
              <h2 class="adm-section-title">Student Information</h2>
              <div class="adm-grid">
                <div class="adm-field">
                  <label for="adm-student-name">Student Full Name <span class="adm-req">*</span></label>
                  <input type="text" id="adm-student-name" name="studentName" class="adm-input" placeholder="Enter full name" autocomplete="name" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-dob">Date of Birth <span class="adm-req">*</span></label>
                  <input type="date" id="adm-dob" name="dateOfBirth" class="adm-input" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-gender">Gender <span class="adm-req">*</span></label>
                  <select id="adm-gender" name="gender" class="adm-input" required data-adm-required>
                    <option value="">Select gender</option>
                    <option value="Boy">Boy</option>
                    <option value="Girl">Girl</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div class="adm-field">
                  <label for="adm-place-of-birth">Place of Birth <span class="adm-req">*</span></label>
                  <input type="text" id="adm-place-of-birth" name="placeOfBirth" class="adm-input" placeholder="City or town of birth" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-state">State <span class="adm-req">*</span></label>
                  <input type="text" id="adm-state" name="state" class="adm-input" placeholder="e.g. Kerala" autocomplete="address-level1" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-mother-tongue">Mother Tongue <span class="adm-req">*</span></label>
                  <input type="text" id="adm-mother-tongue" name="motherTongue" class="adm-input" placeholder="e.g. Malayalam" required data-adm-required>
                </div>
                <div class="adm-field adm-field-full">
                  <label for="adm-address">Address <span class="adm-req">*</span></label>
                  <textarea id="adm-address" name="address" class="adm-input" rows="3" placeholder="House name, street, village, district and PIN code" autocomplete="street-address" required data-adm-required></textarea>
                </div>
                <div class="adm-field">
                  <label for="adm-previous-school">Name of Previous School <span class="adm-req">*</span></label>
                  <input type="text" id="adm-previous-school" name="previousSchool" class="adm-input" placeholder="Previous school or institution" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-grade-completed">Grade / Class Completed <span class="adm-req">*</span></label>
                  <input type="text" id="adm-grade-completed" name="gradeCompleted" class="adm-input" placeholder="e.g. Class 10" required data-adm-required>
                </div>
              </div>
            </section>

            <section class="adm-card">
              <h2 class="adm-section-title">Parent / Guardian Information</h2>
              <div class="adm-grid">
                <div class="adm-field">
                  <label for="adm-parent-name">Parent / Guardian Name <span class="adm-req">*</span></label>
                  <input type="text" id="adm-parent-name" name="parentName" class="adm-input" placeholder="Enter full name" autocomplete="name" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-relationship">Relationship to Student <span class="adm-req">*</span></label>
                  <input type="text" id="adm-relationship" name="relationship" class="adm-input" placeholder="e.g. Father, Mother, Guardian" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-email">Email <span class="adm-req">*</span></label>
                  <input type="email" id="adm-email" name="email" class="adm-input" placeholder="name@example.com" autocomplete="email" required data-adm-required>
                </div>
                <div class="adm-field">
                  <label for="adm-contact">Preferred Contact Number <span class="adm-req">*</span></label>
                  <input type="tel" id="adm-contact" name="contactNumber" class="adm-input" placeholder="+91 00000 00000" autocomplete="tel" required data-adm-required>
                </div>
              </div>
            </section>

            <section class="adm-card">
              <h2 class="adm-section-title">Admission Details</h2>
              <div class="adm-grid">
                <div class="adm-field">
                  <label for="adm-institution">Institution Seeking Admission <span class="adm-req">*</span></label>
                  <select id="adm-institution" name="institution" class="adm-input" required data-adm-required disabled>
                    <option value="">Select gender first</option>
                  </select>
                </div>
                <div class="adm-field">
                  <label for="adm-grade-applied">Grade / Class Applied For <span class="adm-req">*</span></label>
                  <select id="adm-grade-applied" name="gradeApplied" class="adm-input" required data-adm-required>
                    <option value="">Select grade</option>
                    <option value="Class 1">Class 1</option>
                    <option value="Class 2">Class 2</option>
                    <option value="Class 3">Class 3</option>
                    <option value="Class 4">Class 4</option>
                    <option value="Class 5">Class 5</option>
                    <option value="Class 6">Class 6</option>
                    <option value="Class 7">Class 7</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Plus One (Class 11)">Plus One (Class 11)</option>
                    <option value="Plus Two (Class 12)">Plus Two (Class 12)</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Diploma">Diploma</option>
                  </select>
                </div>
                <div class="adm-field adm-field-full">
                  <label for="adm-reason">Reason for Choosing Us <span class="adm-req">*</span></label>
                  <textarea id="adm-reason" name="reason" class="adm-input" rows="5" placeholder="Tell us why you would like to join ISRA..." required data-adm-required></textarea>
                </div>
              </div>
            </section>

            <div class="adm-confirm">
              <label class="adm-check" for="adm-confirm">
                <input type="checkbox" id="adm-confirm">
                <span class="adm-check-label">I confirm that all information provided is accurate and complete.</span>
              </label>
            </div>

            <button type="submit" id="admSubmit" class="adm-submit" disabled>Submit Application</button>
            <p id="admFormStatus" class="adm-form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    `;
  },

  donate() {
    const phoneNumber = '90722 02949';
    const categories = [
      {
        title: 'FOOD',
        intro: 'Nourish students and families with daily meals, Ramadan iftar kits, and essential grocery support.',
        cta: 'Support Food',
        rows: [
          { icon: 'Heart', label: 'Daily student meals', tag: 'Daily' },
          { icon: 'Sparkles', label: 'Ramadan iftar kits', tag: 'Seasonal' },
          { icon: 'Users', label: 'Monthly grocery kits', tag: 'Monthly' },
          { icon: 'HandHeart', label: 'Special food packs', tag: 'Need-based' },
        ],
      },
      {
        title: 'STUDENT SPONSOR',
        intro: 'Open doors to education by sponsoring a student\u2019s tuition, books, hostel, and daily needs.',
        cta: 'Sponsor a Student',
        rows: [
          { icon: 'GraduationCap', label: 'Full-year sponsorship', tag: 'Annual' },
          { icon: 'BookOpen', label: 'Books & study materials', tag: 'Kit' },
          { icon: 'School', label: 'Hostel & boarding support', tag: 'Residential' },
          { icon: 'Award', label: 'Merit scholarships', tag: 'Merit' },
        ],
      },
      {
        title: 'Construction',
        intro: 'Help us build classrooms, prayer spaces, and learning facilities for the next generation.',
        cta: 'Support Construction',
        rows: [
          { icon: 'Building', label: 'Classroom blocks', tag: 'Phase 1' },
          { icon: 'Landmark', label: 'Prayer hall & library', tag: 'Ongoing' },
          { icon: 'School', label: 'Labs & learning spaces', tag: 'Planned' },
          { icon: 'MapPin', label: 'Campus infrastructure', tag: 'Development' },
        ],
      },
    ];

    return `
      <div class="donate-page">
        <div class="donate-shell">
          <header class="donate-banner">
            <span class="section-label mb-4">Donate Us</span>
            <h1>Support <span>ISRA</span></h1>
            <p>Your contribution sustains education, nourishment, and opportunity for every student we serve. Choose a cause and become part of the change.</p>
          </header>

          <div class="donate-cards">
            ${categories.map(category => `
              <article class="donate-card">
                <div class="donate-card-head">
                  <h2>${category.title}</h2>
                  <p>${category.intro}</p>
                </div>
                <div class="donate-rows">
                  ${category.rows.map(row => `
                    <div class="donate-row">
                      <span class="donate-row-label">
                        <span class="donate-row-icon">${Components.icon(row.icon, 'size-4').outerHTML}</span>
                        <span>${row.label}</span>
                      </span>
                      <span class="donate-row-tag">${row.tag}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="donate-card-footer">
                  <a href="#/enquiry" class="donate-card-link">${category.cta} ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
                </div>
              </article>
            `).join('')}
          </div>

          <section class="donate-family">
            <div class="donate-family-glow" aria-hidden="true"></div>
            <h2 class="donate-family-heading"><span>Join</span><span>Badr Family</span></h2>
            <div class="donate-family-body">
              <p>Become part of a community that gives with intention, grows together, and uplifts one another. For bank transfer or UPI assistance, reach us at <a href="tel:+91${phoneNumber.replace(/\s/g, '')}">${phoneNumber}</a>.</p>
              <a href="#/enquiry" class="donate-family-cta">Join the Family ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
            </div>
          </section>
        </div>
      </div>
    `;
  },

  officeBearers() {
    const byCategory = (category) => OFFICE_BEARERS.filter(member => member.category === category);
    const patrons = byCategory('Patrons');
    const highlightedPatrons = patrons.slice(0, 2);
    const remainingPatrons = patrons.slice(2);

    return `
      <div class="ob-page">
        <div class="ob-shell">
          <header class="ob-hero">
            <span class="section-label">Leadership</span>
            <h1 class="ob-title">Office Bearers</h1>
            <p class="ob-subtitle">The patrons, office bearers, administrators, and campus leaders who guide ISRA\u2019s mission with vision, service, and integrity.</p>
          </header>

          <section class="ob-section ob-patrons-section">
            <div class="ob-inspiration">
              <div class="ob-inspiration-photo">
                <img src="public/office-bearers/patrons-01-01.jpg" alt="Our source of inspiration" loading="lazy">
              </div>
              <p class="ob-inspiration-text" lang="ml">\u0d1e\u0d19\u0d4d\u0d19\u0d33\u0d41\u0d1f\u0d46 \u0d2a\u0d4d\u0d30\u0d1a\u0d4b\u0d26\u0d28\u0d24\u0d4d\u0d24\u0d3f\u0d28\u0d4d\u0d31\u0d46\u0d2f\u0d41\u0d02 \u0d06\u0d36\u0d4d\u0d30\u0d2f\u0d24\u0d4d\u0d24\u0d3f\u0d28\u0d4d\u0d31\u0d46\u0d2f\u0d41\u0d02 \u0d15\u0d47\u0d30\u0d33 \u0d15\u0d47\u0d28\u0d4d\u0d26\u0d4d\u0d30</p>
            </div>
            <h2 class="ob-section-title">Patrons</h2>
            <div class="ob-patron-highlights">
              ${highlightedPatrons.map((member, index) => officeBearerProfile(member, { pill: true, featured: index === 0 })).join('')}
            </div>
            <div class="ob-patron-rest">
              ${officeBearerGrid(remainingPatrons, 'three')}
            </div>
          </section>

          ${officeBearerSection('Chairman and President', byCategory('Chairman and President'), { layout: 'two' })}
          ${officeBearerSection('General Secretary', byCategory('General Secretary'), { layout: 'one' })}
          ${officeBearerSection('Treasurer and CEO', byCategory('Treasurer and CEO'), { layout: 'two' })}
          ${officeBearerSection('Vice Chairmen', byCategory('Vice Chairmen'), { layout: 'two' })}
          ${officeBearerSection('Vice Presidents', byCategory('Vice Presidents'), { layout: 'three' })}
          ${officeBearerSection('Secretaries', byCategory('Secretaries'), { layout: 'three' })}
          ${officeBearerSection('Admin Staffs', byCategory('Admin Staffs'), { layout: 'three' })}
          <div class="ob-cta-wrap">
            <a href="#/faculties" class="ob-cta-btn">View Faculties</a>
          </div>
        </div>
      </div>
    `;
  },

  faculties() {
    const byCategory = (category) => OFFICE_BEARERS.filter(member => member.category === category);

    return `
      <div class="ob-page">
        <div class="ob-shell">
          <header class="ob-hero">
            <span class="section-label">Our Team</span>
            <h1 class="ob-title">Faculties</h1>
            <p class="ob-subtitle">Meet the faculty members and campus leaders of ISRA Main Campus.</p>
          </header>
          ${officeBearerSection('ISRA Main Campus', byCategory('ISRA Main Campus'), { layout: 'three' })}
          <div class="ob-cta-wrap">
            <a href="#/office-bearers" class="ob-cta-btn ob-cta-btn-outline">Back to Office Bearers</a>
          </div>
        </div>
      </div>
    `;
  },

  generalSecretary() {
    return `
      <div class="ob-page gs-page">
        <div class="ob-shell">
          <header class="ob-hero">
            <span class="section-label">Leadership</span>
            <h1 class="ob-title">General Secretary</h1>
            <p class="ob-subtitle">Biography of the General Secretary of ISRA Vatanappally.</p>
          </header>
          <section class="gs-profile">
            <div class="gs-photo">
              <img src="public/office-bearers/hussain-thangal.jpeg" alt="Sayyid Hussein Thangal Vadannappally" loading="lazy">
            </div>
            <div class="gs-profile-body">
              <h2 class="gs-name">Sayyid Hussein Thangal Vadannappally</h2>
              <p class="gs-role">General Secretary, ISRA Vatanappally</p>
              <p>Sayyid Hussein Thangal Vadannappally is a respected Islamic scholar, educator, and community leader who serves as the General Secretary of ISRA (Islamic Service and Research Association), Vatanappally. He has been a guiding force behind the institution's growth into a multi-institutional educational and charitable organization.</p>
              <p>Under his leadership, ISRA has expanded its educational mission from foundational Islamic studies to advanced scholarship, while building programmes that integrate classical Islamic knowledge with contemporary learning. He is committed to nurturing students who are intellectually capable, spiritually grounded, and socially responsible.</p>
              <p>His vision extends beyond the classroom to humanitarian relief, community welfare, and initiatives that support the vulnerable. Through his guidance, ISRA continues to work towards Vision 2050 — establishing itself as a globally recognized center of educational excellence rooted in Islamic values and cultural heritage.</p>
            </div>
          </section>
          <section class="gs-message">
            <span class="section-label">Message</span>
            <h2>From the General Secretary</h2>
            <blockquote>
              <p>&ldquo;It gives me great pleasure to present this institution to you. ISRA has grown from a humble beginning into a vibrant educational and humanitarian movement. Our journey has been one of faith, dedication, and tireless service to humanity. Every student who passes through our institutions carries with them not just knowledge, but a deep sense of responsibility towards society.&rdquo;</p>
              <p>&ldquo;Our Vision 2050 aims at establishing ISRA as a globally recognized center of educational excellence while remaining deeply rooted in our Islamic values and cultural heritage. I invite you to join us in this noble mission of shaping generations and transforming lives.&rdquo;</p>
            </blockquote>
          </section>
          <div class="ob-cta-wrap">
            <a href="#/office-bearers" class="ob-cta-btn ob-cta-btn-outline">Back to Office Bearers</a>
          </div>
        </div>
      </div>
    `;
  },

  achievements() {
    const maleScholars = [
      { label: 'Nuran Scholars', value: 52, icon: 'BookOpen' },
      { label: 'Al-Hadi Graduates', value: 65, icon: 'GraduationCap' },
      { label: 'Saquafi Scholars', value: 7, icon: 'BookOpen' },
      { label: 'Rabbani Graduates', value: 12, icon: 'GraduationCap' },
      { label: 'Central University Students', value: 10, icon: 'Users' },
      { label: 'Jamia Al Azhar, Egypt', value: 4, icon: 'Landmark' },
      { label: 'Engineering Students', value: 5, icon: 'Users' },
      { label: 'Mudaris Scholars', value: 11, icon: 'BookOpen' },
      { label: 'Administration & HR', value: 52, icon: 'Users' },
      { label: 'Teachers', value: 15, icon: 'GraduationCap' },
      { label: 'Educational Activists', value: 22, icon: 'Heart' },
      { label: 'Lawyers', value: 4, icon: 'Landmark' },
    ];
    const womenScholars = [
      { label: 'Hadiya Women Scholars', value: 475, icon: 'BookOpen' },
      { label: 'Alima Women Scholars', value: 132, icon: 'GraduationCap' },
      { label: 'Adawiyya Women Scholars', value: 4, icon: 'BookOpen' },
      { label: 'Moral Teachers at International Schools', value: 7, icon: 'Users' },
      { label: 'Online Tutors', value: 37, icon: 'Users' },
      { label: 'Islamic Tutors in Schools & Colleges', value: 71, icon: 'BookOpen' },
      { label: 'Zeeque & Thibyan Teachers', value: 19, icon: 'GraduationCap' },
      { label: 'Administration, Finance & HR', value: 13, icon: 'Users' },
      { label: 'Islamic Leaders and Social Activists', value: 27, icon: 'Heart' },
      { label: 'Family Management Professionals', value: 625, icon: 'Heart' },
    ];

    return `
      <div class="min-h-screen bg-[var(--clr-bg-light)] dark:bg-[var(--navy-900)]">
        <section class="premium-section">
          <div class="premium-container pt-28 md:pt-36">
            <div class="max-w-6xl mx-auto">
              <div class="max-w-2xl mb-16">
                <span class="section-label mb-4">${Components.icon('Trophy', 'size-3.5').outerHTML} Achievements</span>
                <h1 class="heading-xl text-balance mb-4">Our scholars, <span class="gradient-text">our pride</span></h1>
                <p class="text-lg text-gray-500 leading-relaxed">With ISRA's continuous contribution of well-trained young scholars and leaders to society, the institution has reached several remarkable milestones. Graduates from ISRA's different educational institutions have made significant contributions across academia, management, science, service industry, and the corporate world.</p>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
                <div class="p-6 md:p-8 rounded-2xl bg-gray-100 border border-gray-200/60 dark:border-gray-800/60">
                  <h2 class="text-lg font-semibold font-display text-gray-900 dark:text-gray-200 mb-6 flex items-center gap-2">${Components.icon('GraduationCap', 'size-5').outerHTML} Male Scholars</h2>
                  <div class="space-y-1">
                    ${maleScholars.map(item => `
                      <div class="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/60 dark:hover:bg-black/60 transition-colors">
                        <div class="flex items-center gap-2.5">${Components.icon(item.icon, 'size-3.5 text-black/50 dark:text-white/50').outerHTML}<span class="text-sm text-gray-500">${item.label}</span></div>
                        <span class="text-sm font-bold text-black dark:text-white">${item.value}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
                <div class="p-6 md:p-8 rounded-2xl bg-gray-100 border border-gray-200/60 dark:border-gray-800/60">
                  <h2 class="text-lg font-semibold font-display text-gray-900 dark:text-gray-200 mb-6 flex items-center gap-2">${Components.icon('Heart', 'size-5').outerHTML} Women Scholars &amp; Social Impact</h2>
                  <div class="space-y-1">
                    ${womenScholars.map(item => `
                      <div class="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/60 dark:hover:bg-black/60 transition-colors">
                        <div class="flex items-center gap-2.5">${Components.icon(item.icon, 'size-3.5 text-black/50 dark:text-white/50').outerHTML}<span class="text-sm text-gray-500">${item.label}</span></div>
                        <span class="text-sm font-bold text-black dark:text-white">${item.value}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
              <div class="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-black to-black dark:from-gray-900 dark:to-gray-950 text-white">
                <h3 class="text-base font-semibold mb-6 flex items-center gap-2">${Components.icon('Heart', 'size-5').outerHTML} Social Welfare Impact</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                  ${[{ value: '1400+', label: 'Employment' }, { value: '13000+', label: 'Food Kits' }, { value: '8000+', label: 'Ramadan Support' }, { value: '100+', label: 'Medical Support' }, { value: '160+', label: 'Wedding Assistance' }, { value: '150+', label: 'Housing Support' }, { value: '20+', label: 'Pensions' }].map(item => `
                    <div class="text-center p-4 rounded-xl bg-white/5">
                      <div class="text-xl font-bold font-display text-black dark:text-white">${item.value}</div>
                      <div class="text-xs text-white/50 uppercase tracking-wider mt-0.5">${item.label}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="text-center mt-12">
                <a href="#/admissions" class="btn-primary text-sm">Begin Your Journey ${Components.icon('ArrowRight', 'size-4').outerHTML}</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  showcase() {
    const showcases = [
      { title: 'Quran Recitation Competition', year: '2026', category: 'Academic', image: 'from-amber-400 to-orange-500' },
      { title: 'Science Exhibition', year: '2026', category: 'Science', image: 'from-cyan-400 to-blue-500' },
      { title: 'Debate Championship', year: '2025', category: 'Literary', image: 'from-purple-400 to-pink-500' },
      { title: 'Sports Meet', year: '2025', category: 'Sports', image: 'from-green-400 to-emerald-500' },
      { title: 'Cultural Fest Rendezvous', year: '2025', category: 'Cultural', image: 'from-rose-400 to-red-500' },
      { title: 'Alumni Meet', year: '2025', category: 'Events', image: 'from-indigo-400 to-violet-500' },
      { title: 'Art & Calligraphy Expo', year: '2024', category: 'Arts', image: 'from-teal-400 to-cyan-500' },
      { title: 'Community Service Drive', year: '2024', category: 'Social', image: 'from-lime-400 to-green-500' },
    ];

    return `
      <main class="min-h-screen pt-24 pb-16 bg-gray-100 dark:bg-black">
        <div class="container mx-auto px-4">
          <div class="text-center mb-4">
            <span class="inline-flex items-center gap-1.5 text-sm font-medium text-black bg-black/10 dark:bg-white/10 px-3 py-1 rounded-full mb-3">${Components.icon('Sparkles', 'size-3.5').outerHTML} Student Showcase</span>
            <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-gray-200 mb-3">ISRA Student Showcase</h1>
            <p class="text-lg text-gray-500 max-w-2xl mx-auto">Celebrating the talents, achievements, and creative works of our students.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            ${showcases.map(item => `
              <div class="group cursor-pointer rounded-xl overflow-hidden bg-card text-card-foreground ring-1 ring-foreground/10 hover:shadow-lg transition-all duration-300">
                <div class="h-44 bg-gradient-to-br ${item.image} relative overflow-hidden">
                  <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <div class="absolute bottom-3 left-3"><span class="inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-3 py-0.5 text-xs font-medium bg-white/90 text-gray-900 dark:bg-black/90 dark:text-gray-200 border-0">${item.year}</span></div>
                  <div class="absolute top-3 right-3"><span class="inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-3 py-0.5 text-xs font-medium border-white/40 text-white dark:border-black/40 dark:text-black bg-transparent">${item.category}</span></div>
                  <div class="absolute inset-0 flex items-center justify-center">${Components.icon('ImageIcon', 'size-10 text-white/40').outerHTML}</div>
                </div>
                <div class="p-4">
                  <h3 class="text-sm font-semibold text-gray-900 dark:text-gray-200 group-hover:text-black transition-colors">${item.title}</h3>
                  <div class="flex items-center gap-1 mt-2">
                    ${[1,2,3,4,5].map(i => `<span class="size-3 text-black dark:text-white ${i < 5 ? 'fill-current' : 'opacity-50'}">${Components.icon('Star', 'size-3').outerHTML.replace('<span', `<span style="color: ${i < 5 ? 'currentColor' : 'inherit'}"`)}</span>`).join('')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="text-center mt-12">
            <button class="inline-flex shrink-0 items-center justify-center rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 h-11 px-6 gap-2 text-base bg-black hover:bg-black text-white dark:bg-white dark:hover:bg-white dark:text-black px-8 rounded-xl">View All Galleries ${Components.icon('ArrowRight', 'size-4').outerHTML}</button>
          </div>
        </div>
      </main>
    `;
  },

  subscribe() {
    return `
      <main class="min-h-screen pt-24 pb-16">
        <div class="container mx-auto px-4">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-gray-200 mb-4 text-center">Subscribe to ISRA Updates</h1>
          <p class="text-lg text-gray-500 mb-10 text-center max-w-2xl mx-auto">Subscribe via WhatsApp to receive programme and event updates directly</p>
          <div class="max-w-lg mx-auto p-8 bg-gray-100 dark:bg-black rounded-xl">
            <div class="text-center mb-6">
              <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                ${Components.icon('MessageCircle', 'size-8 text-white').outerHTML}
              </div>
              <h2 class="text-2xl font-display font-semibold text-gray-900 dark:text-gray-200 mb-2">WhatsApp Subscription</h2>
              <p class="text-sm text-gray-500">Get instant updates about programmes, events, and announcements</p>
            </div>
            <form class="space-y-4" id="subscribe-form">
              <input type="text" placeholder="Your full name" class="h-10 w-full min-w-0 rounded-full border border-gray-200 dark:border-gray-800 bg-white dark:bg-black px-3.5 py-2 text-sm outline-none focus-visible:border-black dark:focus-visible:border-white">
              <input type="tel" placeholder="+91 99461 34424" class="h-10 w-full min-w-0 rounded-full border border-gray-200 dark:border-gray-800 bg-white dark:bg-black px-3.5 py-2 text-sm outline-none focus-visible:border-black dark:focus-visible:border-white">
              <button type="submit" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 w-full bg-green-600 hover:bg-green-700 text-white rounded-full py-6 h-auto">${Components.icon('MessageCircle', 'size-4').outerHTML} Subscribe via WhatsApp</button>
            </form>
          </div>
        </div>
      </main>
    `;
  },

  adminLogin() {
    return `
      <div class="min-h-screen bg-gradient-to-br from-black via-black to-gray-900 dark:from-gray-900 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
        <div class="w-full max-w-md rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10 bg-white dark:bg-black overflow-hidden">
          <div class="p-8">
            <div class="text-center mb-8">
              <div class="inline-flex items-center justify-center size-14 rounded-2xl bg-black dark:bg-white mb-4">${Components.icon('ShieldAlert', 'size-7 text-white dark:text-black').outerHTML}</div>
              <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-200 mb-1">ISRA Admin</h1>
              <p class="text-sm text-gray-500">Sign in to access the admin dashboard</p>
            </div>
            <div id="admin-login-error" class="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-6 hidden items-center gap-2"><span class="size-1.5 bg-red-500 rounded-full shrink-0"></span><span id="admin-login-error-text"></span></div>
            <form id="admin-login-form" class="space-y-5">
              <div class="space-y-1.5">
                <label class="text-sm font-medium text-gray-900 dark:text-gray-200">Email</label>
                <input type="email" id="login-email" placeholder="admin@isravty.com" required class="h-10 w-full min-w-0 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black px-3.5 py-2 text-sm outline-none focus-visible:border-black dark:focus-visible:border-white">
              </div>
              <div class="space-y-1.5">
                <label class="text-sm font-medium text-gray-900 dark:text-gray-200">Password</label>
                <div class="relative">
                  <input type="password" id="login-password" placeholder="Enter your password" required class="h-10 w-full min-w-0 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black px-3.5 py-2 text-sm pr-10 outline-none focus-visible:border-black dark:focus-visible:border-white">
                  <button type="button" id="toggle-password" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 dark:hover:text-gray-200 transition-colors">${Components.icon('Eye', 'size-4').outerHTML}</button>
                </div>
              </div>
              <button type="submit" id="admin-login-submit" class="inline-flex shrink-0 items-center justify-center rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 w-full h-10 bg-black hover:bg-black text-white dark:bg-white dark:hover:bg-white dark:text-black gap-2">
                ${Components.icon('LogIn', 'size-4').outerHTML}
                Sign In
              </button>
            </form>
          </div>
          <div class="px-8 py-4 bg-gray-100 dark:bg-black border-t border-gray-200 dark:border-gray-800">
            <p class="text-xs text-center text-gray-500">&copy; ${new Date().getFullYear()} ISRA Admin Panel. All rights reserved.</p>
          </div>
        </div>
      </div>
    `;
  },

  admin() {
    const sections = [
      { title: 'Events CMS', desc: 'Create, edit, and delete events', icon: '📅', color: 'bg-blue-50' },
      { title: 'News CMS', desc: 'Create and publish news articles', icon: '📰', color: 'bg-purple-50' },
      { title: 'Applications Manager', desc: 'View and update admission applications', icon: '📋', color: 'bg-green-50' },
      { title: 'Subscriber List', desc: 'View and manage WhatsApp subscribers', icon: '📱', color: 'bg-yellow-50' },
      { title: 'Donation Records', desc: 'View and filter donation records', icon: '💰', color: 'bg-red-50' },
      { title: 'Achievements Manager', desc: 'Add and edit student achievements', icon: '🏆', color: 'bg-indigo-50' },
    ];

    return `
      <div class="min-h-screen pt-24 pb-16 dark:bg-black">
        <div class="container mx-auto px-4">
          <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-gray-200 mb-4 text-center">Admin Dashboard</h1>
          <p class="text-lg text-gray-500 mb-10 text-center">Manage all aspects of the ISRA platform</p>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${sections.map(s => `
              <div class="p-6 rounded-xl ${s.color} dark:bg-gray-900 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div class="text-4xl mb-4">${s.icon}</div>
                <h3 class="text-xl font-semibold font-display text-gray-900 dark:text-gray-200 mb-2">${s.title}</h3>
                <p class="text-sm text-gray-500 mb-4">${s.desc}</p>
                <button class="inline-flex shrink-0 items-center justify-center rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 h-8 px-3 gap-1.5 text-xs rounded-lg bg-black hover:bg-black text-white dark:bg-white dark:hover:bg-white dark:text-black rounded-full">Manage</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },
};
