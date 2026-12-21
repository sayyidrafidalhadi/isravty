const Sections = {
  heroImages: [
    'public/hero/Hero1.png',
    'public/hero/Hero2.png',
    'public/hero/Hero3.png',
    'public/hero/Hero4.png',
    'public/hero/Hero5.jpg'
  ],

  renderHero() {
    const section = document.createElement('section');
    section.className = 'hero-section-ref';
    section.id = 'home';
    section.style.backgroundImage = `url('${this.heroImages[0]}')`;

    section.innerHTML = `
      <div class="container hero-container-ref">
        <div class="hero-content">
          <h1 class="hero-title-ref">ISRA <br><span>VATANAPPALLY</span></h1>
          <p class="hero-subtitle">Creating leaders of tomorrow</p>
          <div class="hero-actions">
            <a href="#/programmes" class="btn-primary-ref">Explore Programmes</a>
            <a href="#/about" class="btn-outline-light-ref">Our Story</a>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <span>Scroll Down</span>
        <div class="mouse">
          <div class="wheel"></div>
        </div>
      </div>
    `;

    return section;
  },

  renderGeneralSecretaryCta() {
    return `
      <div class="home-gs-cta">
        <a href="#/general-secretary" class="btn-primary-ref">Know our General Secretary</a>
      </div>
    `;
  },

  renderAchievementsCarousel() {
    const slides = [
      { img: 'public/milestones/ssf-dawa-selection.jpeg', link: 'https://www.instagram.com/isra_vatanappally/p/DHFSb6BCZtY/' },
      { img: 'public/milestones/kerala-sahityotsav.jpeg', link: 'https://www.instagram.com/isra_vatanappally/p/DHFSApQCDhZ/' },
      { img: 'public/milestones/muhammed-ali.jpeg', link: 'https://www.instagram.com/isra_vatanappally/p/DbcuA5xz5RP/?hl=en' },
      { img: 'public/milestones/hamid-sinan.jpeg', link: 'https://www.instagram.com/isra_vatanappally/p/DZavweMTm9F/?hl=en' },
      { img: 'public/milestones/higher-secondary-winners.jpg', link: 'https://www.instagram.com/isra_vatanappally/p/DZCLCxFzP_x/?hl=en' },
      { img: 'public/milestones/instagram-DQ61XfHD5kk.webp', link: 'https://www.instagram.com/isra_vty/p/DQ61XfHD5kk/?hl=en' },
      { img: 'public/milestones/instagram-DGpyfZCyhAw.webp', link: 'https://www.instagram.com/isra_vatanappally/p/DGpyfZCyhAw/' },
      { img: 'public/milestones/instagram-DQM9nhyErfT.webp', link: 'https://www.instagram.com/isra_vatanappally/p/DQM9nhyErfT/?hl=en' },
      { img: 'public/milestones/instagram-DEU_iatv9O0.jpg', link: 'https://www.instagram.com/isra_vty/p/DEU_iatv9O0/?hl=en' },
      { img: 'public/milestones/instagram-DNH3zDsSlis.webp', link: 'https://www.instagram.com/isra_vatanappally/p/DNH3zDsSlis/?hl=en' },
      { img: 'public/milestones/instagram-DOBr_JqEhgi.webp', link: 'https://www.instagram.com/ayyoobi_students_union/p/DOBr_JqEhgi/?hl=en' },
    ];

    return `
      <section id="achievements" class="achievements-section-ref">
        <div class="container">
          <div class="section-header text-center">
            <h2>Recent <span>Milestones</span></h2>
            <p>Celebrating excellence across academics and extracurricular activities.</p>
          </div>
          <div class="carousel-container-ref" id="achievementCarousel">
            <div class="carousel-track-ref" id="achievementTrack">
              ${slides.map(s => `
                <a href="${s.link}" target="_blank" draggable="false" class="carousel-slide-ref poster-slide">
                  <div class="achievement-card-ref">
                    <div class="achievement-img-ref" style="background-image: url('${s.img}');"></div>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderAbout() {
    return `
      <section id="about" class="about-section-ref">
        <div class="container about-container-ref">
          <div class="about-image-wrapper">
            <div class="image-placeholder isra-about-photo" style="background-image: url('public/hero/Hero1.png'); background-size: cover; background-position: center;"></div>
            <div class="experience-badge">
              <span class="number">15+</span>
              <span class="text">Years of<br>Excellence</span>
            </div>
          </div>
          <div class="about-content">
            <h2>A Legacy of <span>Knowledge & Wisdom</span></h2>
            <p class="lead">Isra Vatanappally is a premier educational institution dedicated to fostering intellectual growth, moral integrity, and social responsibility.</p>
            <p>Inspired by the esteemed ideals of institutions like Jamia Madeenathunnoor, we provide an environment that balances traditional values with contemporary educational needs. Our goal is to nurture students who are not only academically proficient but also ethically grounded.</p>
            <ul class="feature-list">
              <li><span class="check">✓</span> Comprehensive Curriculum</li>
              <li><span class="check">✓</span> Experienced Faculty</li>
              <li><span class="check">✓</span> Advanced Facilities</li>
              <li><span class="check">✓</span> Focus on Moral Development</li>
            </ul>
          </div>
        </div>
      </section>
    `;
  },

  renderStats() {
    const stats = [
      { target: 11, label: 'Patrons' },
      { target: 101, label: 'COUNCIL MEMBERS' },
      { target: 47, label: 'Staff' },
      { target: 743, label: 'Islamic Scholars' },
      { target: 1000, label: 'Workers' },
      { target: 52, label: 'Administrators & HR' },
      { target: 40, label: 'Post Graduates' },
      { target: 33, label: 'Hafiz Scholars' },
      { target: 15, label: 'Technocrats' },
      { target: 4, label: 'Lawyers' },
      { target: 200, label: 'Social Workers' },
      { target: 418, label: 'Current Students' },
      { target: 50000, label: 'Followers' },
      { target: 475, label: 'HADIYA WOMEN SCHOLARS' },
      { target: 132, label: 'ALIMA WOMEN SCHOLARS' },
      { target: 4, label: 'ADAWIYYA WOMEN SCHOLARS' },
      { target: 7, label: 'MORAL TEACHERS AT INTERNATIONAL SCHOOLS' },
      { target: 37, label: 'ONLINE TUTORS' },
      { target: 11, label: 'ISLAMIC TUTORS IN SCHOOLS & WOMEN COLLEGES' },
      { target: 19, label: 'ZEEQUE & THIBYAN TEACHERS' },
      { target: 13, label: 'ADMINISTRATION, FINANCE & HR PROFESSIONALS' },
      { target: 27, label: 'ISLAMIC LEADERS AND SOCIAL ACTIVISTS' },
      { target: 625, label: 'FAMILY MANAGEMENT PROFESSIONALS' },
      { target: 1400, label: 'EMPLOYMENT' },
      { target: 13000, label: 'FOOD KIT' },
      { target: 8000, label: 'RAMADAN SUPPORT KIT' },
      { target: 100, label: 'MEDICAL SUPPORT' },
      { target: 160, label: 'WEDDING ASSISTANCE' },
      { target: 150, label: 'HOME CONSTRUCTION SUPPORT' },
      { target: 20, label: 'PENSIONS' },
      { target: 52, label: 'NURANI SCHOLARS' },
      { target: 65, label: 'AL-HADI GRADUATES' },
      { target: 7, label: 'SAQUAFI SCHOLARS' },
      { target: 12, label: 'RABBANI GRADUATES' },
      { target: 10, label: 'CENTRAL UNIVERSITY STUDENTS' },
      { target: 4, label: 'STUDENTS AT JAMIA AL AZHAR, EGYPT' },
      { target: 1, label: 'STUDENT AT UNITED KINGDOM' },
      { target: 20, label: 'ISLAMIC HIGHER STUDIES STUDENTS' },
      { target: 3, label: 'ENGINEERING STUDENTS' },
      { target: 11, label: 'MUDARIS SCHOLARS' },
      { target: 15, label: 'TEACHERS' },
      { target: 22, label: 'EDUCATIONAL ACTIVISTS' },
      { target: 11, label: 'IT PROFESSIONALS' },
    ];

    return `
      <section class="stats-section-ref">
        <div class="container">
          <div class="section-header text-center">
            <h2>Our <span>Impact in</span> Numbers</h2>
            <p>Milestones that reflect our commitment to growth and community impact.</p>
          </div>
          <div class="stats-grid">
            ${stats.map(s => `
              <div class="stat-card">
                <div class="stat-number" data-target="${s.target}">0</div>
                <div class="stat-label">${s.label}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderAlumni() {
    const base = 'https://isra-website.vercel.app/images/alumni';
    const staticLogos = [
      `${base}/static/1.jpg`, `${base}/static/2.png`,
      `${base}/static/3.png`, `${base}/static/5.jpg`,
      `${base}/static/8.png`, `${base}/static/9.jpg`,
      `${base}/static/10.jpg`, `${base}/static/12.png`
    ];
    const dynamicLogos = [
      [`${base}/dynamic/1.ico`, `${base}/dynamic/2.png`, `${base}/dynamic/3.jpg`],
      [`${base}/dynamic/4.png`, `${base}/dynamic/5.jpg`, `${base}/dynamic/6.png`],
      [`${base}/dynamic/7.png`, `${base}/dynamic/8.jpg`, `${base}/dynamic/9.png`],
      [`${base}/dynamic/10.jpg`, `${base}/dynamic/11.png`, `${base}/dynamic/12.jpg`],
      [`${base}/dynamic/13.jpg`, `${base}/dynamic/14.png`, `${base}/dynamic/15.jpg`],
      [`${base}/dynamic/16.png`, `${base}/dynamic/17.png`, `${base}/dynamic/a.png`],
      [`${base}/dynamic/b.png`, `${base}/dynamic/c.jpg`, `${base}/dynamic/1.ico`],
    ];

    return `
      <section id="graduates" class="graduates-section-ref">
        <div class="container">
          <div class="section-header text-center" style="margin-bottom: 4rem;">
            <h2>Alumni <span>Destinations</span></h2>
          </div>
          <div class="alumni-split-layout">
            <div class="alumni-static-side">
              <div class="static-logos-grid">
                ${staticLogos.map(src => `
                  <div class="alumni-logo-wrapper static-logo"><img src="${src}" alt=""></div>
                `).join('')}
              </div>
            </div>
            <div class="alumni-moving-side">
              <div class="moving-logos-viewport" id="movingLogosViewport">
                <div class="moving-logos-track" id="movingLogosTrack">
                  ${dynamicLogos.map(row => `
                    <div class="moving-logo-row">
                      ${row.map(src => `
                        <div class="alumni-logo-wrapper moving-logo"><img src="${src}" alt=""></div>
                      `).join('')}
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderProgramsBanner() {
    return `
      <section id="programmes" class="position-relative overflow-hidden" style="background: linear-gradient(rgba(15,40,84,0.85), rgba(46,80,119,0.85)), url('public/hero/Hero1.png'); background-size: cover; background-position: center; background-attachment: fixed; padding: 120px 0;">
        <div class="container position-relative z-1 text-center">
          <div class="section-header text-center" style="margin-bottom: 3rem;">
            <h2 style="color: var(--clr-white);">Main <span style="color: var(--clr-sand);">Programmes</span> & Campuses</h2>
            <p style="color: rgba(255,255,255,0.9); font-size: 1.2rem; max-width: 600px; margin: 0 auto;">Explore our core academic offerings tailored for comprehensive development.</p>
          </div>
          <a href="#/programmes" class="btn-primary-ref" style="padding: 1rem 3rem; font-size: 1.15rem; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 10px 25px rgba(0,0,0,0.3);">Discover Our Programmes</a>
        </div>
      </section>
    `;
  },

  renderActivities() {
    const activities = [
      {
        title: 'Brainiacs 3.0',
        desc: 'The most awaited science fest — thrilling competitions, mind-blowing workshops, and endless opportunities to showcase talent in technology, innovation, and creativity.',
        images: [
          'public/activities/brainiacs-poster.jpeg',
          'public/activities/brainx-poster.jpeg',
          'public/activities/brainiacs-panel.jpeg',
          'public/activities/brainiacs-expo.jpeg',
          'public/activities/brainiacs-stage.jpeg',
          'public/activities/brainiacs-speaker.jpeg',
          'public/activities/brainiacs-guest.jpeg'
        ]
      },
      {
        title: "Rendezvous'26",
        desc: 'The ultimate celebration of talent — arts, debates, sports, and cultural competitions under one grand festival.',
        images: [
          'public/activities/rendezvous/rendezvous-01.jpeg',
          'public/activities/rendezvous/rendezvous-02.jpeg',
          'public/activities/rendezvous/rendezvous-03.jpeg',
          'public/activities/rendezvous/rendezvous-04.jpeg',
          'public/activities/rendezvous/rendezvous-05.jpeg',
          'public/activities/rendezvous/rendezvous-06.jpeg',
          'public/activities/rendezvous/rendezvous-07.jpeg',
          'public/activities/rendezvous/rendezvous-08.jpeg',
          'public/activities/rendezvous/rendezvous-09.jpeg',
          'public/activities/rendezvous/rendezvous-10.jpeg',
          'public/activities/rendezvous/rendezvous-11.jpeg',
          'public/activities/rendezvous/rendezvous-12.jpeg',
          'public/activities/rendezvous/rendezvous-13.jpeg',
          'public/activities/rendezvous/rendezvous-14.jpeg',
          'public/activities/rendezvous/rendezvous-15.jpeg',
          'public/activities/rendezvous/rendezvous-16.jpeg',
          'public/activities/rendezvous/rendezvous-17.jpeg',
          'public/activities/rendezvous/rendezvous-18.jpeg',
          'public/activities/rendezvous/rendezvous-19.jpeg',
          'public/activities/rendezvous/rendezvous-20.jpeg',
          'public/activities/rendezvous/rendezvous-21.jpeg',
          'public/activities/rendezvous/rendezvous-22.jpeg',
          'public/activities/rendezvous/rendezvous-23.jpeg',
          'public/activities/rendezvous/rendezvous-24.jpeg',
          'public/activities/rendezvous/rendezvous-25.jpeg',
          'public/activities/rendezvous/rendezvous-26.jpeg',
          'public/activities/rendezvous/rendezvous-27.jpeg'
        ]
      },
      {
        title: 'Spiritual Gathering',
        desc: "The most thrilling freshers' welcome — games, performances, and bonding moments for the new batch.",
        images: [
          'public/activities/spiritual-gathering/spiritual-gathering-01.jpeg',
          'public/activities/spiritual-gathering/spiritual-gathering-02.jpeg',
          'public/activities/spiritual-gathering/spiritual-gathering-03.jpeg',
          'public/activities/spiritual-gathering/spiritual-gathering-04.jpeg',
          'public/activities/spiritual-gathering/spiritual-gathering-05.jpeg',
          'public/activities/spiritual-gathering/spiritual-gathering-06.jpeg',
          'public/activities/spiritual-gathering/spiritual-gathering-07.jpeg'
        ]
      },
      {
        title: 'Delights of Rabee al-awwal',
        desc: 'A sacred day to honor and remember the life and teachings of Prophet Muhammad ﷺ through gatherings and remembrance.',
        images: [
          'public/activities/rabee-al-awwal/rabee-al-awwal-01.jpeg',
          'public/activities/rabee-al-awwal/rabee-al-awwal-02.jpeg',
          'public/activities/rabee-al-awwal/rabee-al-awwal-03.jpeg',
          'public/activities/rabee-al-awwal/rabee-al-awwal-04.jpeg',
          'public/activities/rabee-al-awwal/rabee-al-awwal-05.jpeg'
        ]
      }
    ];

    return `
      <section class="isra-activities-section-ref" id="activities">
        <div class="container">
          <div class="section-header text-center">
            <h2>Why <span>Isra ?</span></h2>
            <p>Beyond the classroom — vibrant events, celebrations, and experiences that define the Isra spirit.</p>
          </div>
          <div class="activities-grid">
            ${activities.map(activity => `
              <div class="activity-card activity-featured">
                <div class="activity-card-bg" data-slideshow>
                  ${activity.images.map((img, index) => `
                    <img src="${img}" alt="${activity.title}" class="activity-bg-img${index === 0 ? ' is-active' : ''}">
                  `).join('')}
                </div>
                <div class="activity-card-overlay"></div>
                <div class="activity-card-content">
                  <h3>${activity.title}</h3>
                  <p>${activity.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="activity-highlights">
            <div class="highlight-chip"><span class="highlight-icon">📚</span><span class="highlight-text">Academic Expos</span></div>
            <div class="highlight-chip"><span class="highlight-icon">🎭</span><span class="highlight-text">Cultural Meets</span></div>
            <div class="highlight-chip"><span class="highlight-icon">⚽</span><span class="highlight-text">Sports Events</span></div>
            <div class="highlight-chip"><span class="highlight-icon">🤝</span><span class="highlight-text">Community Service</span></div>
            <div class="highlight-chip"><span class="highlight-icon">🎤</span><span class="highlight-text">Public Speaking</span></div>
            <div class="highlight-chip"><span class="highlight-icon">💡</span><span class="highlight-text">Innovation Labs</span></div>
          </div>
        </div>
      </section>
    `;
  },

  renderNews() {
    const newsItems = [
      { img: 'images/BN.png', date: 'April 28, 2026', title: 'Isra Science Festival Brainiacs', desc: 'The upcoming ISRA Science Festival, titled Brainiacs, is set to take place on April 28, 29, and 30, 2026, at ISRA Vatanappally.' },
      { img: 'images/alumni/AN.png', date: 'January 10, 2026', title: 'Isra Grand Alumni Meet Announced For January 2026', desc: 'ISRA has officially announced its much-anticipated Grand Alumni Meet, scheduled to take place on January 9, 2026, at 2 PM.' },
      { img: 'images/DN.webp', date: 'October 26, 2025', title: 'ISRA Wins Championship for the Third Consecutive Year at Thrissur Da\'irah Mahrajan', desc: 'ISRA emerged as champions for the third consecutive year at the Mahrajan Academic Fest.' },
      { img: 'images/RN.jpg', date: 'September 24, 2025', title: 'ISRA Vatanappally Hosts "Rendezvous Silver Edition"', desc: 'ISRA Vatanappally successfully organized the Rendezvous Silver Edition under the theme "Transcending Illusions."' },
    ];

    return `
      <section id="news" class="news-section-ref">
        <div class="container">
          <div class="news-header">
            <h2>Latest <span>News</span></h2>
            <div class="news-nav">
              <button class="nav-btn" id="prevNews" aria-label="Previous News">←</button>
              <button class="nav-btn" id="nextNews" aria-label="Next News">→</button>
            </div>
          </div>
          <div class="news-slider-container">
            <div class="news-track" id="newsTrack">
              ${newsItems.map(item => `
                <div class="news-card">
                  <div class="news-img"><img src="${item.img}" alt="${item.title}"></div>
                  <div class="news-content">
                    <span class="news-date">${item.date}</span>
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                    <a href="#" class="read-more">Read More</a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderDonate() {
    return `
      <section id="donate" class="donate-section-ref">
        <div class="container donate-container-ref">
          <div class="donate-content">
            <h2>Support Our <span>Mission</span></h2>
            <p>Your contributions help us provide scholarships, improve infrastructure, and maintain high educational standards. Be a part of our journey to empower the next generation.</p>
            <div class="donate-options">
              <div class="donate-box">
                <h3>Bank Transfer</h3>
                <p>A/C Name: Islamic Service And Research Association<br>A/C No: 0317073000042431<br>IFSC: SIBL0000317<br>Branch: South Indian Bank, Vatanappally</p>
              </div>
              <div class="donate-box">
                <h3>UPI / Digital</h3>
                <p>Scan the QR code or use the Mobile Number: 9072202949</p>
                <a href="#" id="upiBtn" class="btn-outline-ref mt-3">Donate via UPI</a>
              </div>
            </div>
          </div>
          <div class="donate-image">
            <div class="image-placeholder isra-donate-photo">
              <div class="placeholder-text">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <img src="public/hero/Hero1.png" alt="Donate" style="width:100%;height:100%;object-fit:cover;">
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderEnquiry() {
    return `
      <section id="enquiry" class="enquiry-section-ref">
        <div class="container enquiry-container-ref">
          <div class="enquiry-info">
            <span class="section-tag">Contact Us</span>
            <h2>Have any <span>Questions?</span></h2>
            <p>Whether you're looking for admission details, programme information, or just want to say hello, we're here to help.</p>
            <div class="contact-methods">
              <div class="contact-item">
                <div class="contact-icon">📍</div>
                <div class="contact-text">
                  <h4>Our Campus</h4>
                  <p>Isra Campus, Vatanappally, Thrissur</p>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">📞</div>
                <div class="contact-text">
                  <h4>Phone Number</h4>
                  <p>+91 90722 02949</p>
                </div>
              </div>
            </div>
          </div>
          <div class="enquiry-form-wrapper glass-card">
            <form id="enquiryForm" class="enquiry-form">
              <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" placeholder="Enter your full name" required>
              </div>
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required>
              </div>
              <div class="form-group">
                <label for="address">Address</label>
                <textarea id="address" name="address" rows="3" placeholder="Enter your address" required></textarea>
              </div>
              <button type="submit" class="btn-primary-ref w-100">Send Enquiry</button>
              <div id="formStatus" class="form-status"></div>
            </form>
          </div>
        </div>
      </section>
    `;
  },

  renderFooter() {
    const footerLinks = [
      { title: 'Explore', links: [
        { label: 'About ISRA', href: '/about' },
        { label: 'Programmes', href: '/programmes' },
        { label: 'Admissions', href: '/admissions' },
        { label: 'Events', href: '/events' },
        { label: 'News', href: '/news' },
      ]},
      { title: 'Community', links: [
        { label: 'Achievements', href: '/achievements' },
        { label: 'Showcase', href: '/showcase' },
        { label: 'Brainiacs', href: '/brainiacs' },
        { label: 'Subscribe', href: '/subscribe' },
      ]},
      { title: 'Support', links: [
        { label: 'Donate', href: '/donate' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Use', href: '/terms' },
      ]},
    ];
    const contactDetails = [
      { icon: 'MapPin', label: 'Umarkhadi Nagar, Beach Road, Vatanappally, Thrissur District, Kerala, India – 680614' },
      { icon: 'Phone', label: '+91 9645 222 427' },
      { icon: 'Phone', label: '+91 487 2600193' },
      { icon: 'Phone', label: '+91 9946 134 424' },
      { icon: 'Mail', label: 'isravty@gmail.com' },
    ];

    return `
      <footer class="relative bg-gray-900 dark:bg-black overflow-hidden">
        <div class="absolute top-0 left-1/4 w-96 h-96 bg-black/5 dark:bg-white/[0.03] rounded-full blur-[120px]"></div>
        <div class="absolute bottom-0 right-1/4 w-64 h-64 bg-black/3 dark:bg-white/[0.02] rounded-full blur-[80px]"></div>
        <div class="premium-container relative z-10 pt-20 pb-8">
          <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
            <div class="lg:col-span-2">
              <div class="mb-5">
                <span class="text-xl font-bold font-display text-white tracking-tight">ISRA</span>
              </div>
              <p class="text-gray-500 text-sm leading-relaxed max-w-sm">
                Islamic Service and Research Academy — a multi-institutional educational and
                charitable organization dedicated to shaping leaders and transforming lives
                through holistic education, social welfare, and community development.
              </p>
              <p class="text-gray-600 text-xs mt-4">Reg. No: R-524/09</p>
            </div>
            ${footerLinks.map(group => `
              <div>
                <h4 class="text-white text-xs font-semibold uppercase tracking-[0.12em] mb-4">${group.title}</h4>
                <ul class="space-y-2.5">
                  ${group.links.map(link => `
                    <li>
                      <a href="#${link.href}" class="text-gray-500 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group">
                        ${link.label}
                        <span class="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all"><span class="inline-block size-3"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg></span></span>
                      </a>
                    </li>
                  `).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
          <div class="border-t border-white/5 pt-8 flex flex-col lg:flex-row gap-8 lg:gap-0 lg:items-end justify-between">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              ${contactDetails.map(item => `
                <div class="flex items-start gap-2.5">
                  <span class="mt-0.5 shrink-0 text-gray-600"><span class="inline-block size-3.5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon === 'MapPin' ? '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>' : item.icon === 'Phone' ? '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>' : '<rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>'}
                  </svg></span></span>
                  <span class="text-gray-500 text-xs leading-relaxed">${item.label}</span>
                </div>
              `).join('')}
            </div>
            <p class="text-gray-600 text-xs shrink-0">&copy; ${new Date().getFullYear()} ISRA Educational and Charitable Society.</p>
          </div>
        </div>
      </footer>
    `;
  },

  renderDonationModal() {
    return `
      <div class="donation-modal-overlay" id="upiModal">
        <div class="donation-modal-content glass-card">
          <button class="modal-close" id="closeModal">&times;</button>
          <h3>Scan to Donate</h3>
          <div class="qr-container">
            <img src="images/Payment.png" alt="UPI QR Code">
          </div>
          <p>Scan this QR code using any UPI app (GPay, PhonePe, Paytm, etc.) to support our mission.</p>
        </div>
      </div>
    `;
  },

  renderFloatingBtn() {
    return `
      <a href="#/donate" class="floating-btn" title="Support Us - Donate">
        <span>Donate</span>
      </a>
    `;
  },
};
