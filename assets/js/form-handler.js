document.addEventListener("DOMContentLoaded", function () {
  const WELCOME_MODAL_CLOSED_UNTIL = "techvery_welcome_modal_closed_until";
  const WELCOME_MODAL_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
  const WHATSAPP_URL = "https://wa.me/971542817257?text=Hi%20Techvery%2C%20I%20would%20like%20to%20book%20a%20free%20strategy%20meeting.";

  function shouldShowWelcomeModal() {
    try {
      const closedUntil = Number(localStorage.getItem(WELCOME_MODAL_CLOSED_UNTIL));
      if (closedUntil > Date.now()) return false;
      if (closedUntil) localStorage.removeItem(WELCOME_MODAL_CLOSED_UNTIL);
    } catch (err) {
      console.warn("Unable to read welcome popup preference:", err);
    }
    return true;
  }

  function rememberWelcomeModalClose() {
    try {
      localStorage.setItem(WELCOME_MODAL_CLOSED_UNTIL, String(Date.now() + WELCOME_MODAL_COOLDOWN_MS));
    } catch (err) {
      console.warn("Unable to save welcome popup preference:", err);
    }
  }

  function getAssetsBasePath() {
    const scripts = document.querySelectorAll("script[src]");
    for (let i = 0; i < scripts.length; i++) {
      const src = scripts[i].getAttribute("src") || "";
      if (/assets\/js\/form-handler\.js(\?.*)?$/i.test(src)) {
        return src.replace(/js\/form-handler\.js(\?.*)?$/i, "");
      }
    }
    return "assets/";
  }

  function openWelcomeModal(options) {
    const forceOpen = options && options.force;
    const delayMs = options && typeof options.delayMs === "number" ? options.delayMs : 350;

    if (!forceOpen && !shouldShowWelcomeModal()) return;
    if (document.getElementById("tv-welcome-modal")) return;

    const assetsBase = getAssetsBasePath();
    const linkedInSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 23" fill="none" aria-hidden="true">' +
      '<path d="M22.2611 22.261V14.108C22.2611 10.101 21.3985 7.04016 16.7237 7.04016C14.4698 7.04016 12.9672 8.26451 12.355 9.4332H12.2993V7.4019H7.875V22.261H12.4941V14.8871C12.4941 12.9393 12.8559 11.0749 15.2489 11.0749C17.6141 11.0749 17.6419 13.2732 17.6419 14.9984V22.2332H22.2611V22.261Z" fill="currentColor"/>' +
      '<path d="M0.361328 7.40149H4.98045V22.2606H0.361328V7.40149Z" fill="currentColor"/>' +
      '<path d="M2.6713 0C1.19652 0 0 1.19652 0 2.6713C0 4.14608 1.19652 5.37043 2.6713 5.37043C4.14608 5.37043 5.3426 4.14608 5.3426 2.6713C5.3426 1.19652 4.14608 0 2.6713 0Z" fill="currentColor"/>' +
      "</svg>";

    const overlay = document.createElement("div");
    overlay.id = "tv-welcome-modal";
    overlay.className = "tv-wm-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "tv-wm-heading");

    overlay.innerHTML =
      '<div class="tv-wm-dialog">' +
      '<button type="button" id="tv-wm-close-btn" class="tv-wm-close-btn" aria-label="Close welcome popup">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="18" y1="6" x2="6" y2="18"></line>' +
      '<line x1="6" y1="6" x2="18" y2="18"></line>' +
      "</svg>" +
      "</button>" +
      '<div class="tv-wm-left">' +
      '<div class="tv-wm-left-top">' +
      '<div class="tv-wm-badge"><span class="tv-wm-badge-dot"></span><span>Dubai &amp; Virtual Meetings</span></div>' +
      '<h2 id="tv-wm-heading" class="tv-wm-left-title">Book a Free Strategy Meeting</h2>' +
      '<p class="tv-wm-left-desc">Talk to the Techvery team online today, or meet us in person at our Business Bay office in Dubai. Share a few details and we will confirm a time within one working day.</p>' +
      "</div>" +
      '<div class="tv-wm-founders">' +
      '<a href="https://www.linkedin.com/in/aliahgrace/" target="_blank" rel="noopener noreferrer" class="tv-wm-founder-card" aria-label="View Aliah Miranda on LinkedIn">' +
      '<div class="tv-wm-founder-img-wrap">' +
      '<img src="' + assetsBase + 'images/aliha.jpg" alt="Aliah Miranda" class="tv-wm-founder-img" />' +
      "</div>" +
      '<div class="tv-wm-founder-meta">' +
      '<div>' +
      '<div class="tv-wm-founder-name">Aliah Miranda</div>' +
      '<div class="tv-wm-founder-role">Co-Founder &amp; CTO</div>' +
      "</div>" +
      '<span class="tv-wm-linkedin-btn" aria-hidden="true">' +
      linkedInSvg +
      "</span>" +
      "</div>" +
      "</a>" +
      '<a href="https://www.linkedin.com/in/ankur-patel-804928b9/" target="_blank" rel="noopener noreferrer" class="tv-wm-founder-card" aria-label="View Ankur Patel on LinkedIn">' +
      '<div class="tv-wm-founder-img-wrap">' +
      '<img src="' + assetsBase + 'images/ankursir.png" alt="Ankur Patel" class="tv-wm-founder-img" />' +
      "</div>" +
      '<div class="tv-wm-founder-meta">' +
      '<div>' +
      '<div class="tv-wm-founder-name">Ankur Patel</div>' +
      '<div class="tv-wm-founder-role">Co-Founder &amp; CEO</div>' +
      "</div>" +
      '<span class="tv-wm-linkedin-btn" aria-hidden="true">' +
      linkedInSvg +
      "</span>" +
      "</div>" +
      "</a>" +
      "</div>" +
      '<div class="tv-wm-location">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="23 7 16 12 23 17 23 7"></polygon>' +
      '<rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>' +
      "</svg>" +
      "<span>Online today or in person in Dubai</span>" +
      "</div>" +
      "</div>" +
      '<div class="tv-wm-right">' +
      '<div class="tv-wm-form-header">' +
      '<h3 class="tv-wm-form-title">Schedule a Free Consultation</h3>' +
      '<p class="tv-wm-form-subtitle">Share your details to arrange a virtual meeting or an in-person meeting in Dubai.</p>' +
      "</div>" +
      '<div class="tv-wm-form-divider"></div>' +
      '<div class="tv-wm-form-wrapper">' +
      '<form id="tv-welcome-modal-form" name="welcome-dubai-form" data-name="Welcome Dubai Form" method="POST">' +
      '<input type="checkbox" name="botcheck" class="hidden" style="display: none;" tabindex="-1" autocomplete="off" />' +
      '<div class="tv-wm-fields">' +
      '<input class="tv-wm-input" maxlength="256" name="Full Name" data-name="CTA Name" placeholder="Full Name" type="text" id="tv-wm-name" required />' +
      '<input class="tv-wm-input" maxlength="256" name="Email" data-name="Email" placeholder="E-Mail" type="email" id="tv-wm-email" required />' +
      '<input class="tv-wm-input" maxlength="32" name="Phone" data-name="Phone / WhatsApp" placeholder="+971 5X XXX XXXX" type="tel" id="tv-wm-phone" />' +
      '<input class="tv-wm-input" maxlength="256" name="Company Name" data-name="Name" placeholder="Company Name" type="text" id="tv-wm-company" />' +
      '<select class="tv-wm-select" id="tv-wm-meeting-type" name="Meeting Type" data-name="Meeting Type" required>' +
      '<option value="Virtual Meeting" selected>Virtual Meeting</option>' +
      '<option value="In-Person Meeting (Dubai)">In-Person Meeting (Dubai)</option>' +
      "</select>" +
      '<textarea class="tv-wm-textarea" maxlength="5000" id="tv-wm-message" name="Message" data-name="Field" placeholder="Your Message"></textarea>' +
      "</div>" +
      '<input type="submit" data-wait="Please wait..." class="tv-wm-submit-btn" value="Submit" />' +
      '<a class="tv-wm-whatsapp-link" href="' + WHATSAPP_URL + '" target="_blank" rel="noopener noreferrer">Prefer WhatsApp? Chat with us now</a>' +
      "</form>" +
      '<div class="w-form-done">' +
      '<div class="tv-wm-status-icon tv-wm-status-icon--success">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="20 6 9 17 4 12"></polyline>' +
      "</svg>" +
      "</div>" +
      '<div class="tv-wm-status-text"></div>' +
      '<div class="tv-wm-status-subtext" style="display:none"></div>' +
      '<a class="tv-wm-whatsapp-success" href="' + WHATSAPP_URL + '" target="_blank" rel="noopener noreferrer" style="display:none">Chat on WhatsApp</a>' +
      "</div>" +
      '<div class="w-form-fail">' +
      '<div class="tv-wm-status-icon tv-wm-status-icon--error">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"></circle>' +
      '<line x1="12" y1="8" x2="12" y2="12"></line>' +
      '<line x1="12" y1="16" x2="12.01" y2="16"></line>' +
      "</svg>" +
      "</div>" +
      '<div class="tv-wm-status-text">Submission failed. Please try again in a moment.</div>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    document.body.appendChild(overlay);

    const modalForm = overlay.querySelector("#tv-welcome-modal-form");
    if (modalForm) {
      attachFormHandler(modalForm);
    }

    function closeModal() {
      rememberWelcomeModalClose();
      if ((window.location.hash || "").toLowerCase() === "#schedule" && window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      overlay.classList.remove("is-visible");
      document.body.classList.remove("tv-wm-locked");
      document.removeEventListener("keydown", onEscKey);
      setTimeout(function () {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 320);
    }

    function onEscKey(e) {
      if (e.key === "Escape") {
        closeModal();
      }
    }

    const closeBtn = overlay.querySelector("#tv-wm-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        closeModal();
      }
    });

    document.addEventListener("keydown", onEscKey);

    const revealModal = function () {
      if (!document.body.contains(overlay)) return;
      document.body.classList.add("tv-wm-locked");
      overlay.classList.add("is-visible");
    };

    if (delayMs <= 0) {
      requestAnimationFrame(function () {
        requestAnimationFrame(revealModal);
      });
    } else {
      setTimeout(revealModal, delayMs);
    }
  }

  function syncFloatingModalPosition() {
    const modalBtn = document.getElementById("tv-floating-modal-btn");
    if (!modalBtn) return;
    if (document.querySelector(".floating-whatsapp-btn")) {
      modalBtn.classList.remove("tv-floating-modal-btn--standalone");
    } else {
      modalBtn.classList.add("tv-floating-modal-btn--standalone");
    }
  }

  function initFloatingModalButton() {
    if (document.getElementById("tv-floating-modal-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "tv-floating-modal-btn";
    btn.className = "tv-floating-modal-btn";
    btn.setAttribute("aria-label", "Schedule a Consultation");
    btn.innerHTML =
      '<span class="tv-floating-modal-dot" aria-hidden="true"></span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="4" width="18" height="18" rx="3" ry="3"></rect>' +
      '<line x1="16" y1="2" x2="16" y2="6"></line>' +
      '<line x1="8" y1="2" x2="8" y2="6"></line>' +
      '<line x1="3" y1="10" x2="21" y2="10"></line>' +
      '<path d="M9 15l2 2 4-4"></path>' +
      "</svg>" +
      '<span class="tv-floating-modal-tooltip">Schedule a Meeting</span>';

    btn.addEventListener("click", function () {
      openWelcomeModal({ force: true, delayMs: 0 });
    });

    document.body.appendChild(btn);
    setTimeout(syncFloatingModalPosition, 0);
    window.addEventListener("load", syncFloatingModalPosition);
  }

  function isScheduleHash() {
    return (window.location.hash || "").toLowerCase() === "#schedule";
  }

  function initHeaderMeetingButton() {
    document.querySelectorAll(".hero-1-primary-button").forEach(function (contactLink) {
      const label = contactLink.querySelector(".primary-button-text.is-relative");
      if (!label || !/^LET[’']S TALK$/i.test(label.textContent.trim())) return;

      const headerActions = contactLink.closest(".nav-right-container");
      if (!headerActions || headerActions.querySelector(".tv-header-meeting-btn")) return;

      const meetingButton = document.createElement("a");
      meetingButton.className = "tv-header-meeting-btn";
      meetingButton.href = "#schedule";
      meetingButton.textContent = "Book a Free Meeting";
      meetingButton.addEventListener("click", function (event) {
        event.preventDefault();
        openWelcomeModal({ force: true, delayMs: 0 });
      });

      const contactButtonWrapper = contactLink.closest(".hero-1-button-wrapper") || contactLink;
      headerActions.insertBefore(meetingButton, contactButtonWrapper);
    });
  }

  initHeaderMeetingButton();
  initFloatingModalButton();
  if (isScheduleHash()) {
    openWelcomeModal({ force: true, delayMs: 0 });
  } else {
    let autoOpenTriggered = false;
    let autoOpenTimer;
    const cleanupAutoOpen = function () {
      window.clearTimeout(autoOpenTimer);
      window.removeEventListener("scroll", checkScrollForAutoOpen);
    };
    const triggerAutoOpen = function () {
      if (autoOpenTriggered) return;
      autoOpenTriggered = true;
      cleanupAutoOpen();
      openWelcomeModal({ delayMs: 0 });
    };
    const checkScrollForAutoOpen = function () {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight > 0 && window.scrollY / scrollableHeight >= 0.4) {
        triggerAutoOpen();
      }
    };

    if (shouldShowWelcomeModal()) {
      autoOpenTimer = window.setTimeout(triggerAutoOpen, 8000);
      window.addEventListener("scroll", checkScrollForAutoOpen, { passive: true });
    }
  }

  window.addEventListener("hashchange", function () {
    if (isScheduleHash()) {
      openWelcomeModal({ force: true, delayMs: 0 });
    }
  });

  document.addEventListener("click", function (event) {
    const link = event.target.closest ? event.target.closest("a") : null;
    if (!link) return;

    if (link.id === "hero-cta-discuss") {
      event.preventDefault();
      openWelcomeModal({ force: true, delayMs: 0 });
    }
  }, true);

  function initPhoneCountrySelectors() {
    const telInputs = document.querySelectorAll('input[type="tel"]');
    if (!telInputs.length) return;

    const countries = [
      ["ae", "United Arab Emirates", "+971", "50 123 4567"],
      ["in", "India", "+91", "98765 43210"],
      ["us", "United States", "+1", "(555) 123-4567"],
      ["gb", "United Kingdom", "+44", "7700 900077"],
      ["sa", "Saudi Arabia", "+966", "50 123 4567"],
      ["qa", "Qatar", "+974", "5512 3456"],
      ["kw", "Kuwait", "+965", "5012 3456"],
      ["bh", "Bahrain", "+973", "3612 3456"],
      ["om", "Oman", "+968", "9212 3456"],
      ["af", "Afghanistan", "+93"],
      ["al", "Albania", "+355"],
      ["dz", "Algeria", "+213"],
      ["ad", "Andorra", "+376"],
      ["ao", "Angola", "+244"],
      ["ag", "Antigua and Barbuda", "+1"],
      ["ar", "Argentina", "+54"],
      ["am", "Armenia", "+374"],
      ["au", "Australia", "+61"],
      ["at", "Austria", "+43"],
      ["az", "Azerbaijan", "+994"],
      ["bs", "Bahamas", "+1"],
      ["bd", "Bangladesh", "+880"],
      ["bb", "Barbados", "+1"],
      ["by", "Belarus", "+375"],
      ["be", "Belgium", "+32"],
      ["bz", "Belize", "+501"],
      ["bj", "Benin", "+229"],
      ["bt", "Bhutan", "+975"],
      ["bo", "Bolivia", "+591"],
      ["ba", "Bosnia and Herzegovina", "+387"],
      ["bw", "Botswana", "+267"],
      ["br", "Brazil", "+55"],
      ["bn", "Brunei", "+673"],
      ["bg", "Bulgaria", "+359"],
      ["bf", "Burkina Faso", "+226"],
      ["bi", "Burundi", "+257"],
      ["kh", "Cambodia", "+855"],
      ["cm", "Cameroon", "+237"],
      ["ca", "Canada", "+1"],
      ["cv", "Cape Verde", "+238"],
      ["cf", "Central African Republic", "+236"],
      ["td", "Chad", "+235"],
      ["cl", "Chile", "+56"],
      ["cn", "China", "+86"],
      ["co", "Colombia", "+57"],
      ["km", "Comoros", "+269"],
      ["cg", "Congo", "+242"],
      ["cd", "Congo (DRC)", "+243"],
      ["cr", "Costa Rica", "+506"],
      ["hr", "Croatia", "+385"],
      ["cu", "Cuba", "+53"],
      ["cy", "Cyprus", "+357"],
      ["cz", "Czech Republic", "+420"],
      ["dk", "Denmark", "+45"],
      ["dj", "Djibouti", "+253"],
      ["dm", "Dominica", "+1"],
      ["do", "Dominican Republic", "+1"],
      ["ec", "Ecuador", "+593"],
      ["eg", "Egypt", "+20"],
      ["sv", "El Salvador", "+503"],
      ["gq", "Equatorial Guinea", "+240"],
      ["er", "Eritrea", "+291"],
      ["ee", "Estonia", "+372"],
      ["sz", "Eswatini", "+268"],
      ["et", "Ethiopia", "+251"],
      ["fj", "Fiji", "+679"],
      ["fi", "Finland", "+358"],
      ["fr", "France", "+33"],
      ["ga", "Gabon", "+241"],
      ["gm", "Gambia", "+220"],
      ["ge", "Georgia", "+995"],
      ["de", "Germany", "+49"],
      ["gh", "Ghana", "+233"],
      ["gr", "Greece", "+30"],
      ["gd", "Grenada", "+1"],
      ["gt", "Guatemala", "+502"],
      ["gn", "Guinea", "+224"],
      ["gw", "Guinea-Bissau", "+245"],
      ["gy", "Guyana", "+592"],
      ["ht", "Haiti", "+509"],
      ["hn", "Honduras", "+504"],
      ["hk", "Hong Kong", "+852"],
      ["hu", "Hungary", "+36"],
      ["is", "Iceland", "+354"],
      ["id", "Indonesia", "+62"],
      ["ir", "Iran", "+98"],
      ["iq", "Iraq", "+964"],
      ["ie", "Ireland", "+353"],
      ["il", "Israel", "+972"],
      ["it", "Italy", "+39"],
      ["ci", "Ivory Coast", "+225"],
      ["jm", "Jamaica", "+1"],
      ["jp", "Japan", "+81"],
      ["jo", "Jordan", "+962"],
      ["kz", "Kazakhstan", "+7"],
      ["ke", "Kenya", "+254"],
      ["ki", "Kiribati", "+686"],
      ["xk", "Kosovo", "+383"],
      ["kg", "Kyrgyzstan", "+996"],
      ["la", "Laos", "+856"],
      ["lv", "Latvia", "+371"],
      ["lb", "Lebanon", "+961"],
      ["ls", "Lesotho", "+266"],
      ["lr", "Liberia", "+231"],
      ["ly", "Libya", "+218"],
      ["li", "Liechtenstein", "+423"],
      ["lt", "Lithuania", "+370"],
      ["lu", "Luxembourg", "+352"],
      ["mo", "Macau", "+853"],
      ["mg", "Madagascar", "+261"],
      ["mw", "Malawi", "+265"],
      ["my", "Malaysia", "+60"],
      ["mv", "Maldives", "+960"],
      ["ml", "Mali", "+223"],
      ["mt", "Malta", "+356"],
      ["mh", "Marshall Islands", "+692"],
      ["mr", "Mauritania", "+222"],
      ["mu", "Mauritius", "+230"],
      ["mx", "Mexico", "+52"],
      ["fm", "Micronesia", "+691"],
      ["md", "Moldova", "+373"],
      ["mc", "Monaco", "+377"],
      ["mn", "Mongolia", "+976"],
      ["me", "Montenegro", "+382"],
      ["ma", "Morocco", "+212"],
      ["mz", "Mozambique", "+258"],
      ["mm", "Myanmar", "+95"],
      ["na", "Namibia", "+264"],
      ["nr", "Nauru", "+674"],
      ["np", "Nepal", "+977"],
      ["nl", "Netherlands", "+31"],
      ["nz", "New Zealand", "+64"],
      ["ni", "Nicaragua", "+505"],
      ["ne", "Niger", "+227"],
      ["ng", "Nigeria", "+234"],
      ["mk", "North Macedonia", "+389"],
      ["no", "Norway", "+47"],
      ["pk", "Pakistan", "+92"],
      ["pw", "Palau", "+680"],
      ["ps", "Palestine", "+970"],
      ["pa", "Panama", "+507"],
      ["pg", "Papua New Guinea", "+675"],
      ["py", "Paraguay", "+595"],
      ["pe", "Peru", "+51"],
      ["ph", "Philippines", "+63"],
      ["pl", "Poland", "+48"],
      ["pt", "Portugal", "+351"],
      ["ro", "Romania", "+40"],
      ["ru", "Russia", "+7"],
      ["rw", "Rwanda", "+250"],
      ["kn", "Saint Kitts and Nevis", "+1"],
      ["lc", "Saint Lucia", "+1"],
      ["vc", "Saint Vincent and the Grenadines", "+1"],
      ["ws", "Samoa", "+685"],
      ["sm", "San Marino", "+378"],
      ["st", "Sao Tome and Principe", "+239"],
      ["sn", "Senegal", "+221"],
      ["rs", "Serbia", "+381"],
      ["sc", "Seychelles", "+248"],
      ["sl", "Sierra Leone", "+232"],
      ["sg", "Singapore", "+65"],
      ["sk", "Slovakia", "+421"],
      ["si", "Slovenia", "+386"],
      ["sb", "Solomon Islands", "+677"],
      ["so", "Somalia", "+252"],
      ["za", "South Africa", "+27"],
      ["kr", "South Korea", "+82"],
      ["ss", "South Sudan", "+211"],
      ["es", "Spain", "+34"],
      ["lk", "Sri Lanka", "+94"],
      ["sd", "Sudan", "+249"],
      ["sr", "Suriname", "+597"],
      ["se", "Sweden", "+46"],
      ["ch", "Switzerland", "+41"],
      ["sy", "Syria", "+963"],
      ["tw", "Taiwan", "+886"],
      ["tj", "Tajikistan", "+992"],
      ["tz", "Tanzania", "+255"],
      ["th", "Thailand", "+66"],
      ["tl", "Timor-Leste", "+670"],
      ["tg", "Togo", "+228"],
      ["to", "Tonga", "+676"],
      ["tt", "Trinidad and Tobago", "+1"],
      ["tn", "Tunisia", "+216"],
      ["tr", "Turkey", "+90"],
      ["tm", "Turkmenistan", "+993"],
      ["tv", "Tuvalu", "+688"],
      ["ug", "Uganda", "+256"],
      ["ua", "Ukraine", "+380"],
      ["uy", "Uruguay", "+598"],
      ["uz", "Uzbekistan", "+998"],
      ["vu", "Vanuatu", "+678"],
      ["va", "Vatican City", "+379"],
      ["ve", "Venezuela", "+58"],
      ["vn", "Vietnam", "+84"],
      ["ye", "Yemen", "+967"],
      ["zm", "Zambia", "+260"],
      ["zw", "Zimbabwe", "+263"]
    ];

    telInputs.forEach(function (input) {
      if (input.closest(".tv-phone-wrapper") || input.closest("#tv-welcome-modal")) return;

      let selected = countries[0]; // Default: United Arab Emirates (+971)

      const wrapper = document.createElement("div");
      wrapper.className = "tv-phone-wrapper";

      const countryBtn = document.createElement("button");
      countryBtn.type = "button";
      countryBtn.className = "tv-phone-country-btn";
      countryBtn.setAttribute("aria-haspopup", "listbox");
      countryBtn.setAttribute("aria-expanded", "false");
      countryBtn.setAttribute("aria-label", "Select country code");

      const flagImg = document.createElement("img");
      flagImg.className = "tv-phone-flag";
      flagImg.src = "https://flagcdn.com/w40/" + selected[0] + ".png";
      flagImg.alt = selected[1];

      const dialSpan = document.createElement("span");
      dialSpan.className = "tv-phone-dial";
      dialSpan.textContent = selected[2];

      const caretSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      caretSvg.setAttribute("class", "tv-phone-caret");
      caretSvg.setAttribute("viewBox", "0 0 24 24");
      caretSvg.setAttribute("fill", "none");
      caretSvg.setAttribute("stroke", "currentColor");
      caretSvg.setAttribute("stroke-width", "2.2");
      caretSvg.setAttribute("stroke-linecap", "round");
      caretSvg.setAttribute("stroke-linejoin", "round");
      caretSvg.innerHTML = '<polyline points="6 9 12 15 18 9"></polyline>';

      countryBtn.appendChild(flagImg);
      countryBtn.appendChild(dialSpan);
      countryBtn.appendChild(caretSvg);

      const dropdown = document.createElement("div");
      dropdown.className = "tv-phone-dropdown";
      dropdown.setAttribute("role", "listbox");

      const searchWrap = document.createElement("div");
      searchWrap.className = "tv-phone-search-wrap";

      const searchInput = document.createElement("input");
      searchInput.type = "search";
      searchInput.className = "tv-phone-search-input";
      searchInput.placeholder = "Search country or code...";
      searchInput.autocomplete = "off";
      searchWrap.appendChild(searchInput);

      const listEl = document.createElement("div");
      listEl.className = "tv-phone-list";

      dropdown.appendChild(searchWrap);
      dropdown.appendChild(listEl);

      input.parentNode.insertBefore(wrapper, input);
      wrapper.appendChild(countryBtn);
      wrapper.appendChild(input);
      wrapper.appendChild(dropdown);

      input.classList.add("tv-phone-input");
      input.setAttribute("inputmode", "tel");
      input.dataset.dialCode = selected[2];
      input.dataset.countryIso = selected[0];
      input.dataset.countryName = selected[1];
      if (selected[3]) {
        input.placeholder = selected[3];
      }

      function renderCountries(filterText) {
        const query = (filterText || "").trim().toLowerCase();
        listEl.innerHTML = "";
        let matchCount = 0;

        countries.forEach(function (country) {
          const iso = country[0];
          const name = country[1];
          const dial = country[2];

          if (
            query &&
            name.toLowerCase().indexOf(query) === -1 &&
            dial.indexOf(query) === -1 &&
            iso.indexOf(query) === -1
          ) {
            return;
          }

          matchCount++;
          const optBtn = document.createElement("button");
          optBtn.type = "button";
          optBtn.className = "tv-phone-option" + (iso === selected[0] ? " is-selected" : "");
          optBtn.setAttribute("role", "option");

          const left = document.createElement("span");
          left.className = "tv-phone-option-left";

          const optFlag = document.createElement("img");
          optFlag.className = "tv-phone-flag";
          optFlag.loading = "lazy";
          optFlag.src = "https://flagcdn.com/w40/" + iso + ".png";
          optFlag.alt = name;

          const optName = document.createElement("span");
          optName.className = "tv-phone-option-name";
          optName.textContent = name;

          left.appendChild(optFlag);
          left.appendChild(optName);

          const optDial = document.createElement("span");
          optDial.className = "tv-phone-option-dial";
          optDial.textContent = dial;

          optBtn.appendChild(left);
          optBtn.appendChild(optDial);

          optBtn.addEventListener("click", function () {
            selected = country;
            flagImg.src = "https://flagcdn.com/w40/" + iso + ".png";
            flagImg.alt = name;
            dialSpan.textContent = dial;
            input.dataset.dialCode = dial;
            input.dataset.countryIso = iso;
            input.dataset.countryName = name;
            input.placeholder = country[3] || "Phone number";
            closeDropdown();
            input.focus();
          });

          listEl.appendChild(optBtn);
        });

        if (matchCount === 0) {
          const emptyEl = document.createElement("div");
          emptyEl.className = "tv-phone-empty";
          emptyEl.textContent = "No matching country found";
          listEl.appendChild(emptyEl);
        }
      }

      function openDropdown() {
        document.querySelectorAll(".tv-phone-wrapper.is-open").forEach(function (el) {
          if (el !== wrapper) {
            el.classList.remove("is-open");
            const btn = el.querySelector(".tv-phone-country-btn");
            if (btn) btn.setAttribute("aria-expanded", "false");
          }
        });
        wrapper.classList.add("is-open");
        countryBtn.setAttribute("aria-expanded", "true");
        searchInput.value = "";
        renderCountries("");
        setTimeout(function () {
          searchInput.focus();
        }, 10);
      }

      function closeDropdown() {
        wrapper.classList.remove("is-open");
        countryBtn.setAttribute("aria-expanded", "false");
      }

      countryBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (wrapper.classList.contains("is-open")) {
          closeDropdown();
        } else {
          openDropdown();
        }
      });

      searchInput.addEventListener("input", function () {
        renderCountries(searchInput.value);
      });

      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          closeDropdown();
          countryBtn.focus();
        }
      });

      dropdown.addEventListener("click", function (e) {
        e.stopPropagation();
      });

      input.addEventListener("input", function () {
        input.setCustomValidity("");
      });

      document.addEventListener("click", function (e) {
        if (!wrapper.contains(e.target)) {
          closeDropdown();
        }
      });
    });
  }

  initPhoneCountrySelectors();

  function upgradeStandardStatusCards(formWrapper) {
    if (!formWrapper) return;
    const doneEl = formWrapper.querySelector(".w-form-done");
    const failEl = formWrapper.querySelector(".w-form-fail");
    if (doneEl) {
      doneEl.classList.add("tv-form-status-card");
      doneEl.innerHTML =
        '<div class="tv-wm-status-icon tv-wm-status-icon--success">' +
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="20 6 9 17 4 12"></polyline>' +
        "</svg>" +
        "</div>" +
        '<div class="tv-wm-status-text">Thank you! Your inquiry has been received.</div>' +
        '<div class="tv-wm-status-subtext">Our team will review your message and respond within one business day.</div>';
    }
    if (failEl) {
      failEl.classList.add("tv-form-status-card", "tv-form-status-card--error");
      failEl.innerHTML =
        '<div class="tv-wm-status-icon tv-wm-status-icon--error">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="10"></circle>' +
        '<line x1="12" y1="8" x2="12" y2="12"></line>' +
        '<line x1="12" y1="16" x2="12.01" y2="16"></line>' +
        "</svg>" +
        "</div>" +
        '<div class="tv-wm-status-text">Unable to submit your request at the moment.</div>' +
        '<div class="tv-wm-status-subtext">Please try again shortly or reach out to us directly via email.</div>';
    }
  }

  function attachFormHandler(form) {
    if (!form || form.dataset.tvFormBound === "true") return;
    form.dataset.tvFormBound = "true";

    if (form.id !== "tv-welcome-modal-form") {
      upgradeStandardStatusCards(form.closest(".w-form") || form.parentElement);
    }
    // Force method to POST and action to javascript:void(0); to prevent GET redirects
    form.setAttribute("method", "POST");
    form.setAttribute("action", "javascript:void(0);");

    // Ensure submit buttons are enabled and clickable
    const submitBtn = form.querySelector('input[type="submit"], button[type="submit"], .contact-button, .cta-buuton');
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.removeAttribute("disabled");
      submitBtn.classList.remove("w-form-loading");
      submitBtn.style.pointerEvents = "auto";
      submitBtn.style.cursor = "pointer";
    }

    let isSubmitting = false;

    function processSubmission(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      if (isSubmitting) return;

      // Validate phone number digit length if a tel field has a value
      form.querySelectorAll('input[type="tel"]').forEach(function (telInput) {
        const rawPhone = (telInput.value || "").trim();
        if (rawPhone) {
          const digitsOnly = rawPhone.replace(/\D/g, "");
          if (digitsOnly.length < 6 || digitsOnly.length > 15) {
            telInput.setCustomValidity("Please enter a valid phone number.");
          } else {
            telInput.setCustomValidity("");
          }
        } else {
          telInput.setCustomValidity("");
        }
      });

      // Check HTML5 input validity before submitting
      if (typeof form.checkValidity === "function" && !form.checkValidity()) {
        if (typeof form.reportValidity === "function") {
          form.reportValidity();
        }
        return;
      }

      isSubmitting = true;

      const formWrapper = form.closest(".w-form") || form.parentElement;
      const doneMessage = formWrapper ? formWrapper.querySelector(".w-form-done") : null;
      const failMessage = formWrapper ? formWrapper.querySelector(".w-form-fail") : null;

      const originalBtnValue = submitBtn ? (submitBtn.value || submitBtn.innerText) : "";
      if (submitBtn) {
        if (submitBtn.tagName === "INPUT") submitBtn.value = submitBtn.getAttribute("data-wait") || "Please wait...";
        else submitBtn.innerText = submitBtn.getAttribute("data-wait") || "Please wait...";
        submitBtn.disabled = true;
      }

      if (doneMessage) doneMessage.style.display = "none";
      if (failMessage) failMessage.style.display = "none";

      const payload = {
        page: window.location.pathname.split("/").pop() || "index.html",
        source: form.id === "tv-welcome-modal-form"
          ? ((document.title || "Techvery Website") + " - Meet in Dubai Modal")
          : (document.title || "Techvery Website")
      };

      // Extract all form inputs cleanly
      const allInputs = form.querySelectorAll("input, select, textarea");
      allInputs.forEach(function (input) {
        if (
          input.type === "submit" ||
          input.type === "button" ||
          input.type === "checkbox" ||
          input.type === "search" ||
          input.classList.contains("tv-phone-search-input") ||
          input.name === "botcheck"
        ) return;
        if (input.name && input.name.includes("turnstile")) return;

        const val = (input.value || "").trim();
        if (!val) return;

        const nameAttr = input.name || "";
        const placeholder = (input.getAttribute("placeholder") || "").toLowerCase();
        const idAttr = (input.id || "").toLowerCase();

        // 1. Full Name
        if (nameAttr === "CTA-Name" || placeholder.includes("full name") || idAttr === "cta-name" || nameAttr === "Full Name") {
          payload["Name"] = val;
        }
        // 2. Email
        else if (nameAttr.toLowerCase() === "email" || placeholder.includes("mail") || idAttr === "email") {
          payload["Email Address"] = val;
        }
        // 3. Company Name
        else if (placeholder.includes("company") || nameAttr === "Company Name" || (nameAttr === "name" && input.closest(".cta-form-field-wrapper"))) {
          payload["Company Name"] = val;
        }
        // 4. Phone
        else if (nameAttr === "Phone" || placeholder.includes("phone") || idAttr === "phone" || input.type === "tel") {
          const dialCode = input.dataset.dialCode || "";
          const normalized = val.replace(/\s+/g, " ").trim();
          if (dialCode && !normalized.startsWith("+")) {
            payload["Phone Number"] = dialCode + " " + normalized;
          } else {
            payload["Phone Number"] = normalized;
          }
          if (input.dataset.countryName) {
            payload["Country"] = input.dataset.countryName;
          }
        }
        // 4b. Meeting Type (Virtual / In-Person)
        else if (nameAttr === "Meeting Type" || idAttr === "tv-wm-meeting-type") {
          payload["Meeting Type"] = val;
        }
        // 5. Budget (Select or input)
        else if (nameAttr === "Budget" || placeholder.includes("budget") || input.tagName === "SELECT") {
          if (input.tagName === "SELECT") {
            const selectedOption = input.options[input.selectedIndex];
            const optVal = selectedOption ? (selectedOption.value || selectedOption.text).trim() : "";
            if (optVal && !optVal.toLowerCase().includes("select")) {
              payload["Budget"] = optVal;
            }
          } else {
            payload["Budget"] = val;
          }
        }
        // 6. Message
        else if (nameAttr === "Message" || nameAttr === "field" || placeholder.includes("message") || input.tagName === "TEXTAREA") {
          payload["Message"] = val;
        }
        // 7. Fallback for any other valid field
        else {
          payload[nameAttr || input.id] = val;
        }
      });

      function handleSuccess() {
        form.style.display = "none";
        if (doneMessage) {
          if (form.id === "tv-welcome-modal-form") {
            const titleEl = doneMessage.querySelector(".tv-wm-status-text");
            const whatsappLink = doneMessage.querySelector(".tv-wm-whatsapp-success");
            if (titleEl) titleEl.textContent = "Thank you, " + (payload["Name"] || "there") + ". We will reply within one working day by email or WhatsApp.";
            if (whatsappLink) whatsappLink.style.display = "inline-flex";
            doneMessage.style.display = "block";
          } else {
            upgradeStandardStatusCards(formWrapper);
            doneMessage.style.display = "block";
            setTimeout(function () {
              doneMessage.style.display = "none";
              if (typeof form.reset === "function") {
                form.reset();
              }
              form.querySelectorAll("input, select, textarea").forEach(function (el) {
                if (typeof el.setCustomValidity === "function") {
                  el.setCustomValidity("");
                }
              });
              form.style.display = "";
            }, 5000);
          }
        }
      }

      function handleFailure(err) {
        console.error("Email send error:", err);
        if (failMessage) {
          if (form.id !== "tv-welcome-modal-form") {
            upgradeStandardStatusCards(formWrapper);
          }
          failMessage.style.display = "block";
        }
      }

      function resetBtn() {
        isSubmitting = false;
        if (submitBtn) {
          if (submitBtn.tagName === "INPUT") submitBtn.value = originalBtnValue;
          else submitBtn.innerText = originalBtnValue;
          submitBtn.disabled = false;
          submitBtn.removeAttribute("disabled");
        }
      }

      // Send form data to the Cloudflare Worker, which relays it to Resend's REST API
      // const endpoint = "http://localhost:4011/api/v1/techvery/contact";
      const endpoint = "https://kretossadminapi.kretosstechnology.com/api/v1/techvery/contact";

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(async function (res) {
          const json = await res.json().catch(function () { return {}; });
          if (res.ok && json.success) {
            handleSuccess();
          } else {
            handleFailure(json);
          }
        })
        .catch(handleFailure)
        .finally(resetBtn);
    }

    form.addEventListener("submit", processSubmission, true);

    if (submitBtn) {
      submitBtn.addEventListener("click", function (e) {
        processSubmission(e);
      });
    }
  }

  document.querySelectorAll("form").forEach(attachFormHandler);

  // Service Accordion Interactive Click-Only Handler
  const serviceCards = document.querySelectorAll(".home-1-service-card");
  serviceCards.forEach(function (card) {
    card.addEventListener("click", function () {
      const parent = card.parentElement;
      if (parent) {
        parent.querySelectorAll(".home-1-service-card").forEach(function (c) {
          c.classList.remove("active");
        });
      }
      card.classList.add("active");
    });
  });

  // Guarantee Auto-play for local footer videos across all browsers and file:// protocols
  function initFooterVideos() {
    const footerVideos = document.querySelectorAll(".footer-custom-video");
    footerVideos.forEach(function (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("autoplay", "");
      video.setAttribute("loop", "");

      const tryPlay = function () {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(function (err) {
            console.log("Autoplay retry queued:", err);
          });
        }
      };

      tryPlay();
      video.addEventListener("loadedmetadata", tryPlay);
      video.addEventListener("canplay", tryPlay);

      const forcePlay = function () {
        tryPlay();
      };

      document.addEventListener("click", forcePlay, { once: true });
      document.addEventListener("touchstart", forcePlay, { once: true });
      document.addEventListener("scroll", forcePlay, { once: true });
      document.addEventListener("mousemove", forcePlay, { once: true });
    });
  }

  initFooterVideos();
  window.addEventListener("load", initFooterVideos);

  // Automatic Profile Card Rotation (Ankur Patel <-> Aliah Techvery every 5 seconds)
  // Animation: Outgoing profile slides UP & fades out; Incoming profile enters from DOWN & slides up into position smoothly.
  function initProfileRotator() {
    const navProfileCards = document.querySelectorAll(".nav-profile-card, .hero-1-profile-card-wrapper");
    if (!navProfileCards.length) return;

    const profiles = [
      {
        name: "Ankur Patel",
        title: "CEO",
        imageName: "ankursir.png"
      },
      {
        name: "Aliah Miranda",
        title: "CTO",
        imageName: "aliha.jpg"
      }
    ];

    // Preload both images immediately to ensure instantaneous swap with zero network delay
    ["ankursir.png", "aliha.jpg"].forEach(function (imgName) {
      const img1 = new Image();
      img1.src = "assets/images/" + imgName;
      const img2 = new Image();
      img2.src = "../assets/images/" + imgName;
    });

    let currentIndex = 0;

    navProfileCards.forEach(function (card) {
      card.style.transition = "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease";
      card.style.willChange = "transform, opacity";
      card.style.minWidth = "175px";
      card.style.boxSizing = "border-box";
    });

    setInterval(function () {
      currentIndex = (currentIndex + 1) % profiles.length;
      const nextProfile = profiles[currentIndex];

      navProfileCards.forEach(function (card) {
        // Step 1: Slide UP & fade OUT smoothly
        card.style.transition = "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease";
        card.style.transform = "translateY(-14px)";
        card.style.opacity = "0";

        setTimeout(function () {
          // Step 2: Update image & wait for decode while card is completely invisible (opacity: 0)
          const img = card.querySelector("img");

          const applyUpdatesAndReveal = function () {
            const nameEl = card.querySelector(".nav-profile-name, .hero-1-profile-text");
            if (nameEl) {
              nameEl.textContent = nextProfile.name;
            }

            const titleEl = card.querySelector(".nav-profile-title, .text-xsmall-medium, .hero-1-profile-subtitle");
            if (titleEl) {
              titleEl.textContent = nextProfile.title;
            }

            // Step 3: Move to bottom start position (+14px) instantly while hidden
            card.style.transition = "none";
            card.style.transform = "translateY(14px)";

            // Step 4: Force browser reflow so translateY(14px) takes effect before transition
            void card.offsetWidth;

            // Step 5: Animate back UP to normal position (0) & fade IN smoothly
            card.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease";
            card.style.transform = "translateY(0)";
            card.style.opacity = "1";
          };

          if (img) {
            const rawSrc = img.getAttribute("src") || img.src;
            if (rawSrc) {
              const newSrc = rawSrc.replace(/ankursir\.png|aliha\.jpg/g, nextProfile.imageName);
              img.setAttribute("src", newSrc);
              img.src = newSrc;
            }
            img.alt = nextProfile.name;

            // Wait for image decode to guarantee the browser NEVER paints the previous image frame during fade-in
            if (typeof img.decode === "function") {
              img.decode().then(applyUpdatesAndReveal).catch(applyUpdatesAndReveal);
            } else {
              applyUpdatesAndReveal();
            }
          } else {
            applyUpdatesAndReveal();
          }
        }, 360);
      });
    }, 5000);
  }

  initProfileRotator();

  // Intercept and disable clicks on the 4 right-side sub-service cards
  const subCards = document.querySelectorAll(
    ".service-1-holder, .service-1-card-holder, .service-card-content-wrapper, .service-solution-collectiuon-item, .service-solution-link-wrapper"
  );
  subCards.forEach(function (card) {
    card.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }, true);
  });
});

