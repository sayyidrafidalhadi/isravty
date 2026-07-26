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
          <span class="hero-badge">Welcome to Excellence</span>
          <h1 class="hero-title-ref">ISRA CAMPUS<br><span>VATANAPPALLY</span></h1>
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

  renderAchievementsCarousel() {
    const slides = [
      { img: 'images/portraits/1.webp', link: 'https://www.instagram.com/p/DQ61XfHD5kk/' },
      { img: 'images/portraits/2.webp', link: 'https://www.instagram.com/p/DQM9nhyErfT/' },
      { img: 'images/portraits/3.jpg', link: 'https://www.instagram.com/p/DOBr_JqEhgi/' },
      { img: 'images/portraits/4.webp', link: 'https://www.instagram.com/p/DNQzDP2vmtu/' },
      { img: 'images/portraits/5.webp', link: 'https://www.instagram.com/p/DNQzjHNPNDb/' },
      { img: 'images/portraits/6.webp', link: 'https://www.instagram.com/p/DNH3zDsSlis/' },
      { img: 'images/portraits/7.webp', link: 'https://www.instagram.com/reel/DKQ0eC0yD6t/' },
      { img: 'images/portraits/8.jpg', link: 'https://www.instagram.com/p/DHFSb6BCZtY/' },
      { img: 'images/portraits/9.jpg', link: 'https://www.instagram.com/p/DHFSApQCDhZ/' },
      { img: 'images/portraits/10.webp', link: 'https://www.instagram.com/p/DGpyfZCyhAw/' },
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
            <span class="section-tag">About Us</span>
            <h2>A Legacy of <span>Knowledge & Wisdom</span></h2>
            <p class="lead">Isra Vatanappally is a premier educational institution dedicated to fostering intellectual growth, moral integrity, and social responsibility.</p>
            <p>Inspired by the esteemed ideals of institutions like Jamia Madeenathunnoor, we provide an environment that balances traditional values with contemporary educational needs. Our goal is to nurture students who are not only academically proficient but also ethically grounded.</p>
            <ul class="feature-list">
              <li><span class="check">✓</span> Comprehensive Curriculum</li>
              <li><span class="check">✓</span> Experienced Faculty</li>
              <li><span class="check">✓</span> Advanced Facilities</li>
              <li><span class="check">✓</span> Focus on Moral Development</li>
            </ul>
            <a href="#/enquiry" class="btn-primary-ref mt-4">Contact Us</a>
          </div>
        </div>
      </section>
    `;
  },

  renderStats() {
    const stats = [
      { target: 15, label: 'International Institutes' },
      { target: 11, label: 'Mudarris' },
      { target: 89, label: 'Faculties' },
      { target: 743, label: 'Islamic Scholars' },
      { target: 647, label: 'Social Activists' },
      { target: 69, label: 'Administrators & HR' },
      { target: 23, label: 'Post Graduates' },
      { target: 33, label: 'Hafiz Scholars' },
      { target: 15, label: 'Technocrats' },
      { target: 4, label: 'Lawyers' },
      { target: 200, label: 'Social Workers' },
      { target: 150, label: 'Current Students' },
    ];

    return `
      <section class="stats-section-ref">
        <div class="container">
          <div class="section-header text-center">
            <h2>Our <span>Impact in</span> Numbers</h2>
            <p>Milestones that reflect our commitment to growth and community impact.</p>
          </div>
          <div class="stats-grid-ref">
            ${stats.map(s => `
              <div class="stat-card-ref">
                <div class="stat-number-ref" data-target="${s.target}">0</div>
                <div class="stat-label-ref">${s.label}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderAlumni() {
    const staticLogos = [
      'images/alumni/static/1.jpg', 'images/alumni/static/10.jpg',
      'images/alumni/static/12.png', 'images/alumni/static/2.png',
      'images/alumni/static/3.png', 'images/alumni/static/5.jpg',
      'images/alumni/static/8.png', 'images/alumni/static/9.jpg'
    ];
    const dynamicLogos = [
      ['images/alumni/dynamic/1.ico', 'images/alumni/dynamic/2.png', 'images/alumni/dynamic/3.jpg'],
      ['images/alumni/dynamic/4.png', 'images/alumni/dynamic/5.jpg', 'images/alumni/dynamic/6.png'],
      ['images/alumni/dynamic/7.png', 'images/alumni/dynamic/8.jpg', 'images/alumni/dynamic/9.png'],
      ['images/alumni/dynamic/10.jpg', 'images/alumni/dynamic/11.png', 'images/alumni/dynamic/12.jpg'],
      ['images/alumni/dynamic/13.jpg', 'images/alumni/dynamic/14.png', 'images/alumni/dynamic/15.jpg'],
      ['images/alumni/dynamic/16.png', 'images/alumni/dynamic/17.png', 'images/alumni/dynamic/a.png'],
      ['images/alumni/dynamic/b.png', 'images/alumni/dynamic/c.jpg', 'images/alumni/dynamic/1.ico'],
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
    return `
      <section class="isra-activities-section-ref" id="activities">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag">Life at Isra</span>
            <h2>Why <span>Isra ?</span></h2>
            <p>Beyond the classroom — vibrant events, celebrations, and experiences that define the Isra spirit.</p>
          </div>
          <div class="activities-grid">
            <div class="activity-card activity-featured">
              <div class="activity-card-bg">
                <img src="public/hero/Hero1.png" alt="Brainiacs 3.0">
              </div>
              <div class="activity-card-overlay"></div>
              <div class="activity-card-content">
                <span class="activity-badge">🔬 Science Fest</span>
                <h3>Brainiacs 3.0</h3>
                <p>The most awaited science fest — thrilling competitions, mind-blowing workshops, and endless opportunities to showcase talent in technology, innovation, and creativity.</p>
                <div class="activity-meta">
                  <span class="activity-date-chip">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    April 28 – 30, 2026
                  </span>
                </div>
              </div>
            </div>
            <div class="activity-card activity-upcoming">
              <div class="activity-upcoming-header">
                <h3>Upcoming Events</h3>
                <span class="activity-count">3 Events</span>
              </div>
              <div class="activity-upcoming-list">
                <div class="upcoming-item">
                  <div class="upcoming-date">
                    <span class="upcoming-month">MAY</span>
                    <span class="upcoming-day">29</span>
                  </div>
                  <div class="upcoming-info">
                    <h4>Ice Break</h4>
                    <p>The most thrilling freshers' welcome — games, performances, and bonding moments for the new batch.</p>
                  </div>
                  <div class="upcoming-icon">🎉</div>
                </div>
                <div class="upcoming-item">
                  <div class="upcoming-date">
                    <span class="upcoming-month">AUG</span>
                    <span class="upcoming-day">14</span>
                  </div>
                  <div class="upcoming-info">
                    <h4>Vulidal Habeeb</h4>
                    <p>A sacred day to honor and remember the life and teachings of Prophet Muhammad ﷺ through gatherings and remembrance.</p>
                  </div>
                  <div class="upcoming-icon">🌙</div>
                </div>
                <div class="upcoming-item">
                  <div class="upcoming-date">
                    <span class="upcoming-month">SEP</span>
                    <span class="upcoming-day">22</span>
                  </div>
                  <div class="upcoming-info">
                    <h4>Rendezvous</h4>
                    <p>The ultimate celebration of talent — arts, debates, sports, and cultural competitions under one grand festival.</p>
                  </div>
                  <div class="upcoming-icon">🏆</div>
                </div>
              </div>
            </div>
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
    return `
      <footer class="main-footer-ref" id="contact">
        <div class="container footer-container-ref">
          <div class="footer-col brand-col">
            <a href="#" class="logo footer-logo" style="display:inline-block;margin-bottom:1.5rem;">
              <span style="font-size:1.5rem;font-weight:800;color:white;font-family:var(--font-heading);">ISRA</span>
            </a>
            <p>An institution of excellence nurturing minds and shaping futures with comprehensive learning.</p>
            <div class="social-links">
              <a href="https://www.facebook.com/isra.vatanappally" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
              <a href="https://www.instagram.com/isra_vatanappally" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="https://www.youtube.com/@isra_media" aria-label="YouTube"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg></a>
            </div>
          </div>
          <div class="footer-col links-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#/home">Home</a></li>
              <li><a href="#/about">About</a></li>
              <li><a href="#/programmes">Programmes</a></li>
              <li><a href="#/achievements">Achievements</a></li>
              <li><a href="#/donate">Support Us</a></li>
              <li><a href="#/news">News</a></li>
              <li><a href="#/enquiry">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col contact-col">
            <h3>Contact Us</h3>
            <ul>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> Isra Campus, Vatanappally, Thrissur, Kerala, India - 680614</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> +91 90722 02949</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> info@isravatanappally.com</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container">
            <p>&copy; ${new Date().getFullYear()} Isra Vatanappally. All rights reserved.</p>
            <div class="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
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
      <a href="#/showcase" class="floating-btn" title="Student Showcase">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
        <span>Showcase</span>
      </a>
    `;
  },
};
