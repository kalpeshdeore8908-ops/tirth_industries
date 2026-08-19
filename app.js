/**
 * TIRTH INDUSTRIES — Interactive Web Logic
 * Brands: VINVALLEY | AQUA
 * Headquarters: Sinnar, Nashik, Maharashtra
 * WhatsApp Helpdesk: +91 7972348073
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Maharashtra Locations Data Dictionary (13 Locations) ---
  const locationsData = {
    'sinnar': {
      name: 'Sinnar (Headquarters)',
      region: 'CENTRAL HUB • NASHIK DISTRICT',
      desc: 'Primary manufacturing, multi-stage water purification & high-speed packaging facility of TIRTH INDUSTRIES. Central distribution hub with daily dispatch across Maharashtra.',
      status: 'Manufacturing Plant & Dispatch',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I am interested in dealership for Sinnar / Nashik central area. Please share details.'
    },
    'nashik-city': {
      name: 'Nashik City',
      region: 'URBAN RETAIL & HOSPITALITY HUB',
      desc: 'High demand market for premium dining, cafes, corporate offices, hotels, and retail stores for VINVALLEY mineral water and high-turnover AQUA packaged water.',
      status: 'Active Distribution Territory',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to apply for packaged drinking water dealership in Nashik City. Please share dealership details.'
    },
    'nashik-rural': {
      name: 'Nashik Rural',
      region: 'REGIONAL DISTRIBUTION CORRIDOR',
      desc: 'Expanding retail coverage across rural talukas, agricultural trading hubs, roadside restaurants, and commercial markets.',
      status: 'Territory Open for Dealership',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to apply for dealership for Nashik Rural territory. Please share details.'
    },
    'malegaon': {
      name: 'Malegaon',
      region: 'MAJOR COMMERCIAL & TEXTILE CENTER',
      desc: 'High-density commercial demand for packaged water in retail counters, trading markets, transport hubs, and food service joints.',
      status: 'High Growth Territory',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I am interested in dealership opportunities in Malegaon. Please share supply terms.'
    },
    'sambhajinagar': {
      name: 'Chhatrapati Sambhajinagar',
      region: 'MARATHWADA INDUSTRIAL CAPITAL',
      desc: 'Key regional expansion center connecting Marathwada. Massive demand across tourism hubs, industrial belts (Waluj/Shendra), and urban retail.',
      status: 'Priority Expansion Territory',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to apply for VINVALLEY & AQUA dealership in Chhatrapati Sambhajinagar. Please share details.'
    },
    'shahada': {
      name: 'Shahada',
      region: 'NANDURBAR / NORTH MAHARASHTRA',
      desc: 'Gateway market for North Maharashtra agricultural towns and transit points. Strong potential for bulk commercial carton supply.',
      status: 'Dealership Open',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I am interested in dealership for Shahada / Nandurbar belt. Please share details.'
    },
    'satana': {
      name: 'Satana (Baglan)',
      region: 'NORTH NASHIK TRADE BELT',
      desc: 'Thriving agricultural marketplace with high daily consumer transit and established retail grocery networks.',
      status: 'Dealership Open',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I am interested in dealership for Satana. Please share available terms.'
    },
    'niphad': {
      name: 'Niphad',
      region: 'NASHIK AGRICULTURAL HUB',
      desc: 'Prime agricultural and highway junction market between Nashik and Yeola/Shirdi. Ideal for fast distributor route coverage.',
      status: 'Active Expansion Route',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to enquire about dealership in Niphad. Please share details.'
    },
    'pune': {
      name: 'Pune',
      region: 'WESTERN MAHARASHTRA METROPOLIS',
      desc: 'Major high-volume metropolitan market for premium packaged drinking water, events, restaurant chains, catering services, and supermarket supply.',
      status: 'High Volume Target Market',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to apply for VINVALLEY / AQUA dealership or distributorship in Pune. Please share details.'
    },
    'deola': {
      name: 'Deola',
      region: 'NORTH NASHIK BELT',
      desc: 'Growing local trading center with expanding grocery, hotel, and travel refreshment demand.',
      status: 'Dealership Open',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I am looking for dealership in Deola. Please share details.'
    },
    'yeola': {
      name: 'Yeola',
      region: 'HISTORIC TEXTILE & TRADE HUB',
      desc: 'Key tourist, artisan, and commercial highway junction connecting Nashik, Kopargaon, and Aurangabad highways.',
      status: 'Active Distribution Route',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to apply for water dealership in Yeola. Please share details.'
    },
    'sangamner': {
      name: 'Sangamner',
      region: 'AHMEDNAGAR / HIGHWAY CORRIDOR',
      desc: 'Located right on the Nashik-Pune National Highway, minutes from Sinnar. High footfall transit nodes and commercial establishments.',
      status: 'Fast-Transit Route',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I am interested in dealership in Sangamner. Please share details.'
    },
    'dhule': {
      name: 'Dhule',
      region: 'KHANDESH TRANSPORT CROSSROADS',
      desc: 'Major transport hub connecting NH-52 and NH-53. Huge daily demand for packaged drinking water in highway plazas, bus stations, and local markets.',
      status: 'Key Regional Hub',
      brands: 'VINVALLEY & AQUA',
      skus: '500 ML & 1 Litre',
      waMessage: 'Hello TIRTH INDUSTRIES, I want to apply for dealership in Dhule. Please share dealership details.'
    }
  };

  // --- 2. Interactive Maharashtra Map Logic ---
  const mapNodes = document.querySelectorAll('.map-marker-node');
  const cityPills = document.querySelectorAll('.city-pill');
  
  const cardRegionTag = document.getElementById('card-region-tag');
  const cardCityName = document.getElementById('card-city-name');
  const cardCityDesc = document.getElementById('card-city-desc');
  const cardCityStatus = document.getElementById('card-city-status');
  const cardCityBrands = document.getElementById('card-city-brands');
  const cardCitySkus = document.getElementById('card-city-skus');
  const btnCityWhatsapp = document.getElementById('btn-city-whatsapp');
  const cardBtnText = document.getElementById('card-btn-text');

  function updateCityCard(cityKey) {
    const data = locationsData[cityKey];
    if (!data) return;

    // Update active UI states
    cityPills.forEach(pill => {
      if (pill.getAttribute('data-city') === cityKey) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    mapNodes.forEach(node => {
      if (node.getAttribute('data-city') === cityKey) {
        node.style.filter = 'drop-shadow(0 0 10px #38bdf8)';
      } else {
        node.style.filter = 'none';
      }
    });

    // Animate and update content
    if (cardCityName) {
      cardCityName.textContent = data.name;
      cardRegionTag.textContent = data.region;
      cardCityDesc.textContent = data.desc;
      cardCityStatus.textContent = data.status;
      cardCityBrands.textContent = data.brands;
      cardCitySkus.textContent = data.skus;
      cardBtnText.textContent = `Enquire Dealership for ${data.name.replace(' (Headquarters)', '')}`;
      
      const encodedMsg = encodeURIComponent(data.waMessage);
      btnCityWhatsapp.href = `https://wa.me/917972348073?text=${encodedMsg}`;
    }
  }

  // Bind map click events
  mapNodes.forEach(node => {
    node.addEventListener('click', () => {
      const cityKey = node.getAttribute('data-city');
      updateCityCard(cityKey);
    });
  });

  // Bind pill click events
  cityPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cityKey = pill.getAttribute('data-city');
      updateCityCard(cityKey);
    });
  });

  // --- 3. Dealership Enquiry Form Submission via WhatsApp ---
  const enquiryForm = document.getElementById('dealership-inquiry-form');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  function showToast(message, duration = 4000) {
    if (!toast) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Fields
      const fullNameInput = document.getElementById('fullName');
      const mobileInput = document.getElementById('mobileNumber');
      const cityInput = document.getElementById('cityDistrict');
      const brandInput = document.getElementById('interestedBrand');
      const requirementInput = document.getElementById('requirement');
      const messageInput = document.getElementById('userMessage');

      // Validation
      const fullNameGroup = fullNameInput.closest('.form-group');
      if (!fullNameInput.value.trim()) {
        fullNameGroup.classList.add('has-error');
        isValid = false;
      } else {
        fullNameGroup.classList.remove('has-error');
      }

      const mobileGroup = mobileInput.closest('.form-group');
      const mobileVal = mobileInput.value.trim().replace(/\D/g, '');
      if (mobileVal.length < 10) {
        mobileGroup.classList.add('has-error');
        isValid = false;
      } else {
        mobileGroup.classList.remove('has-error');
      }

      const cityGroup = cityInput.closest('.form-group');
      if (!cityInput.value.trim()) {
        cityGroup.classList.add('has-error');
        isValid = false;
      } else {
        cityGroup.classList.remove('has-error');
      }

      const brandGroup = brandInput.closest('.form-group');
      if (!brandInput.value) {
        brandGroup.classList.add('has-error');
        isValid = false;
      } else {
        brandGroup.classList.remove('has-error');
      }

      const reqGroup = requirementInput.closest('.form-group');
      if (!requirementInput.value) {
        reqGroup.classList.add('has-error');
        isValid = false;
      } else {
        reqGroup.classList.remove('has-error');
      }

      if (!isValid) {
        showToast('⚠️ Please fill in all required fields marked with *');
        return;
      }

      // Build structured WhatsApp message exactly as requested
      const fullName = fullNameInput.value.trim();
      const mobile = mobileVal;
      const city = cityInput.value.trim();
      const brand = brandInput.value;
      const requirement = requirementInput.value;
      const userMsg = messageInput.value.trim() || 'Please share the dealership terms and margin structure.';

      const structuredMsg = 
`Hello TIRTH INDUSTRIES,
I am interested in dealership.
Name: ${fullName}
Mobile: ${mobile}
City/District: ${city}
Brand: ${brand}
Requirement: ${requirement}
Message: ${userMsg}`;

      const waUrl = `https://wa.me/917972348073?text=${encodeURIComponent(structuredMsg)}`;

      showToast('🚀 Opening WhatsApp to submit your dealership enquiry to TIRTH INDUSTRIES...');

      // Open WhatsApp in new tab / app
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 500);
    });

    // Real-time input error clearing
    enquiryForm.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group && group.classList.contains('has-error')) {
          group.classList.remove('has-error');
        }
      });
    });
  }

  // --- 4. Mobile Navigation Drawer Toggle ---
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggleBtn.classList.toggle('is-active', isOpen);
      mobileToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.classList.remove('is-active');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // --- 5. Active Nav Highlighting on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-menu .nav-link');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset + 120;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        desktopNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // --- 6. Smooth Header Shrink On Scroll ---
  const mainHeader = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader.style.paddingTop = '0px';
      mainHeader.style.paddingBottom = '0px';
      mainHeader.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
      mainHeader.style.boxShadow = 'none';
    }
  }, { passive: true });

});
