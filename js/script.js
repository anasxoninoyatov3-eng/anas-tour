(() => {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const safeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch { }
    }
  };

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const themeToggle = document.querySelector("[data-theme-toggle]");
  const systemPrefersDark = () => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    safeStorage.set("theme", theme);
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  };

  const initialTheme = (() => {
    const saved = safeStorage.get("theme");
    if (saved === "light" || saved === "dark") return saved;
    return systemPrefersDark() ? "dark" : "light";
  })();
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.dataset.theme === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  const langRoot = document.querySelector("[data-lang]");
  const dictionary = {
    rus: {
      navDestinations: "Направления",
      navServices: "Сервисы",
      navTours: "Туры",
      navPrices: "Цены",
      navSponsors: "Спонсоры",
      navContacts: "Контакты",
      themeLabel: "Тема",
      ctaRequest: "Запросить тур",
      heroPill: "Премиальные туры • Консалтинг • Поддержка 24/7",
      heroTitle: "Путешествия, которые",
      heroAccent: "чувствуются",
      heroSubtitle: "Подбираем направления под ваш стиль: от семейного all inclusive до авторских маршрутов. Красиво, быстро и без лишней суеты.",
      heroPrimary: "Смотреть туры",
      heroSecondary: "Что мы делаем",
      destTitle: "Популярные направления",
  destSubtitle: "Карточки с аккуратными микродеталями.",
      servicesTitle: "Сервисы",
      servicesSubtitle: "Пакуем путешествие целиком: от идеи до посадочного талона.",
      toursTitle: "Идеи туров",
  toursSubtitle: "Коротко, по делу.",
      pricesTitle: "Google Tours & Hotels",
      pricesSubtitle: "Ориентиры по цене и готовые пакеты под ваш бюджет.",
      priceTag1: "Городские туры",
      priceTitle1: "Экскурсии и впечатления",
      priceText1: "Маршруты с гидом, билеты и трансферы.",
      priceLink1: "Смотреть на Tripster",
      priceTag2: "Отели 4–5★",
      priceTitle2: "Премиальные отели",
      priceText2: "Подбор по рейтингу, питанию и сервису.",
      priceLink2: "Получить подбор",
      priceTag3: "All inclusive",
      priceTitle3: "Пакеты отдыха",
      priceText3: "Перелёт, отель, трансфер и поддержка.",
      priceLink3: "Рассчитать стоимость",
      sponsorsTitle: "Доска спонсоров",
      sponsorsSubtitle: "Партнёрства, которые усиливают сервис и выбор.",
      footerMeta: "Туристические решения с аккуратным сервисом",
      footerDestinations: "Направления",
      footerServices: "Сервисы",
      footerSponsors: "Спонсоры",
      reviewsTitle: "Mijozlar Fikrlari",
      reviewsSubtitle: "Haqiqiy taassurotlar — xizmatimizning eng yaxshi ko‘rsatkichi.",
      regTitle: "Регистрация и отзыв",
      regSubtitle: "Оставьте заявку или поделитесь впечатлениями — мы ответим быстро.",
      regFormTitle: "Регистрация",
      regFormSubtitle: "Заполним данные и подготовим персональный подбор.",
      regName: "Имя",
      regPhone: "Телефон",
      regEmail: "Email",
      regSubmit: "Отправить заявку",
      reviewFormTitle: "Отзыв",
      reviewFormSubtitle: "Ваш отзыв помогает другим выбрать лучшее путешествие.",
      reviewName: "Имя",
      reviewRating: "Оценка",
      reviewText: "Отзыв",
      reviewSubmit: "Отправить отзыв",
      contactsTitle: "Соберём ваш тур",
      contactsSubtitle: "Оставьте контакты — уточним детали и предложим 2–3 варианта под ваш бюджет.",
      legalTitle: "Юридик манзил",
      legalAddress: "Кукон шахар Мавороуннахр кучаси 35",
      officeTitle: "Сотув офис манзил",
      officeAddress: "Кукон шахар Озодлик хиёбони 2 б Уй",
      formName: "Имя",
      formPhone: "Телефон",
      formWhere: "Куда хотите?",
      formWherePlaceholder: "Дубай / Египет / Турция…",
      formWhereSelectPlaceholder: "Выберите страну",
      countryUAE: "ОАЭ / Дубай",
      countryEgypt: "Египет",
      countryTurkey: "Турция",
      countrySaudi: "Саудовская Аравия",
      countryThailand: "Таиланд",
      countryMaldives: "Мальдивы",
      countryIndonesia: "Индонезия (Бали)",
      countryGeorgia: "Грузия",
      countryAzerbaijan: "Азербайджан",
      formSubmit: "Отправить",
      formHint: "Нажимая «Отправить», вы соглашаетесь на обработку данных.",
      formStatusThanks: "Спасибо! Мы свяжемся с вами."
    },
    eng: {
      navDestinations: "Destinations",
      navServices: "Services",
      navTours: "Tours",
      navPrices: "Prices",
      navSponsors: "Sponsors",
      navContacts: "Contacts",
      themeLabel: "Theme",
      ctaRequest: "Request a tour",
      heroPill: "Premium tours • Consulting • 24/7 support",
      heroTitle: "Trips that",
      heroAccent: "feel right",
      heroSubtitle: "We tailor trips to your style: from family all inclusive to curated routes. Beautiful, fast, and effortless.",
      heroPrimary: "View tours",
      heroSecondary: "What we do",
      destTitle: "Popular destinations",
  destSubtitle: "Cards with refined details.",
      servicesTitle: "Services",
      servicesSubtitle: "We package the entire journey: from idea to boarding pass.",
      toursTitle: "Tour ideas",
  toursSubtitle: "Short and clear.",
      pricesTitle: "Google Tours & Hotels",
      pricesSubtitle: "Price guidelines and ready packages for your budget.",
      priceTag1: "City tours",
      priceTitle1: "Experiences and tours",
      priceText1: "Guided routes, tickets, and transfers.",
      priceLink1: "View on Tripster",
      priceTag2: "Hotels 4–5★",
      priceTitle2: "Premium hotels",
      priceText2: "Selection by rating, meal plan, and service.",
      priceLink2: "Get selection",
      priceTag3: "All inclusive",
      priceTitle3: "Vacation packages",
      priceText3: "Flight, hotel, transfer, and support.",
      priceLink3: "Calculate price",
      sponsorsTitle: "Sponsors board",
      sponsorsSubtitle: "Partnerships that strengthen our service and choice.",
      footerMeta: "Travel solutions with refined service",
      footerDestinations: "Destinations",
      footerServices: "Services",
      footerSponsors: "Sponsors",
      reviewsTitle: "Client reviews",
      reviewsSubtitle: "Real feedback is the best proof of our service.",
      regTitle: "Registration & Review",
      regSubtitle: "Leave a request or share feedback — we respond fast.",
      regFormTitle: "Registration",
      regFormSubtitle: "We’ll gather details and prepare a tailored offer.",
      regName: "Name",
      regPhone: "Phone",
      regEmail: "Email",
      regSubmit: "Send request",
      reviewFormTitle: "Review",
      reviewFormSubtitle: "Your feedback helps others choose better trips.",
      reviewName: "Name",
      reviewRating: "Rating",
      reviewText: "Review",
      reviewSubmit: "Send review",
      contactsTitle: "We’ll build your tour",
      contactsSubtitle: "Leave contacts — we’ll clarify details and offer 2–3 options for your budget.",
      legalTitle: "Legal address",
      legalAddress: "Kokand city, Mavorounnahr street 35",
      officeTitle: "Sales office",
      officeAddress: "Kokand city, Ozodlik ave 2B",
      formName: "Name",
      formPhone: "Phone",
      formWhere: "Destination",
      formWherePlaceholder: "Dubai / Egypt / Turkey…",
      formWhereSelectPlaceholder: "Select a country",
      countryUAE: "UAE / Dubai",
      countryEgypt: "Egypt",
      countryTurkey: "Turkey",
      countrySaudi: "Saudi Arabia",
      countryThailand: "Thailand",
      countryMaldives: "Maldives",
      countryIndonesia: "Indonesia (Bali)",
      countryGeorgia: "Georgia",
      countryAzerbaijan: "Azerbaijan",
      formSubmit: "Send",
      formHint: "By clicking “Send”, you agree to data processing.",
      formStatusThanks: "Thanks! We will contact you."
    },
    uzb: {
      navDestinations: "Yo‘nalishlar",
      navServices: "Xizmatlar",
      navTours: "Turlar",
      navPrices: "Narxlar",
      navSponsors: "Homiylar",
      navContacts: "Aloqa",
      themeLabel: "Mavzu",
      ctaRequest: "Tur so‘rash",
      heroPill: "Premium turlar • Konsalting • 24/7 yordam",
      heroTitle: "His qilinadigan",
      heroAccent: "sayohatlar",
      heroSubtitle: "Yo‘nalishlarni uslubingizga mos tanlaymiz: oilaviy all inclusive va mualliflik marshrutlarigacha.",
      heroPrimary: "Turlarni ko‘rish",
      heroSecondary: "Nimalar qilamiz",
      destTitle: "Mashhur yo‘nalishlar",
  destSubtitle: "Nafis detalli kartalar.",
      servicesTitle: "Xizmatlar",
      servicesSubtitle: "Sayohatni boshidan oxirigacha to‘liq tayyorlaymiz.",
      toursTitle: "Tur g‘oyalari",
  toursSubtitle: "Qisqa va aniq.",
      pricesTitle: "Google Tours & Hotels",
      pricesSubtitle: "Budjetingiz uchun narx yo‘riqnomalari va paketlar.",
      priceTag1: "Shahar turlari",
      priceTitle1: "Ekskursiyalar va tajribalar",
      priceText1: "Gidli marshrutlar, biletlar va transferlar.",
      priceLink1: "Tripsterda ko‘rish",
      priceTag2: "Mehmonxonalar 4–5★",
      priceTitle2: "Premium mehmonxonalar",
      priceText2: "Reyting, ovqatlanish va servis bo‘yicha tanlov.",
      priceLink2: "Tanlov olish",
      priceTag3: "All inclusive",
      priceTitle3: "Dam olish paketlari",
      priceText3: "Parvoz, mehmonxona, transfer va yordam.",
      priceLink3: "Narxni hisoblash",
      sponsorsTitle: "Homiylar doskasi",
      sponsorsSubtitle: "Xizmat va tanlovni kuchaytiradigan hamkorliklar.",
      footerMeta: "Xizmatga mos sayohat yechimlari",
      footerDestinations: "Yo‘nalishlar",
      footerServices: "Xizmatlar",
      footerSponsors: "Homiylar",
      reviewsTitle: "Mijozlar fikrlari",
      reviewsSubtitle: "Haqiqiy taassurotlar — xizmatimizning eng yaxshi ko‘rsatkichi.",
      regTitle: "Ro‘yxatdan o‘tish va fikr",
      regSubtitle: "Ariza qoldiring yoki fikr yozing — tez javob beramiz.",
      regFormTitle: "Ro‘yxatdan o‘tish",
      regFormSubtitle: "Ma’lumotlarni olib, shaxsiy taklif tayyorlaymiz.",
      regName: "Ism",
      regPhone: "Telefon",
      regEmail: "Email",
      regSubmit: "Ariza yuborish",
      reviewFormTitle: "Fikr",
      reviewFormSubtitle: "Fikringiz boshqalarga yaxshi sayohat tanlashga yordam beradi.",
      reviewName: "Ism",
      reviewRating: "Baholash",
      reviewText: "Fikr",
      reviewSubmit: "Fikr yuborish",
      contactsTitle: "Turingizni tayyorlaymiz",
      contactsSubtitle: "Aloqa qoldiring — tafsilotlarni aniqlab, 2–3 variant taklif qilamiz.",
      legalTitle: "Yuridik manzil",
      legalAddress: "Kukon shahar Mavrounnahr ko‘chasi 35",
      officeTitle: "Sotuv ofisi manzili",
      officeAddress: "Kukon shahar Ozodlik xiyoboni 2B",
      formName: "Ism",
      formPhone: "Telefon",
      formWhere: "Qayerga?",
      formWherePlaceholder: "Dubay / Misr / Turkiya…",
      formWhereSelectPlaceholder: "Mamlakatni tanlang",
      countryUAE: "BAA / Dubay",
      countryEgypt: "Misr",
      countryTurkey: "Turkiya",
      countrySaudi: "Saudiya Arabistoni",
      countryThailand: "Tailand",
      countryMaldives: "Maldiv orollari",
      countryIndonesia: "Indoneziya (Bali)",
      countryGeorgia: "Gruziya",
      countryAzerbaijan: "Ozarbayjon",
      formSubmit: "Yuborish",
      formHint: "“Yuborish” tugmasini bosib, ma’lumotlar qayta ishlanishiga rozilik berasiz.",
      formStatusThanks: "Rahmat! Tez orada bog‘lanamiz."
    }
  };

  if (langRoot) {
    const btn = langRoot.querySelector("[data-lang-toggle]");
    const label = langRoot.querySelector("[data-lang-label]");
    const menu = langRoot.querySelector("[data-lang-menu]");
    const items = Array.from(langRoot.querySelectorAll("[data-lang-value]"));

    const normalizeLang = (value) => {
      const v = String(value || "").toLowerCase();
      if (v === "eng") return "eng";
      if (v === "uzb") return "uzb";
      return "rus";
    };

    const htmlLang = (value) => {
      if (value === "eng") return "en";
      if (value === "uzb") return "uz";
      return "ru";
    };

    const setLang = (value) => {
      const v = normalizeLang(value);
      safeStorage.set("lang", v);
      if (label) label.textContent = v.toUpperCase();
      root.setAttribute("lang", htmlLang(v));
      const dict = dictionary[v];
      if (dict) {
        document.querySelectorAll("[data-i18n]").forEach((el) => {
          const key = el.getAttribute("data-i18n");
          if (key && dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
          const key = el.getAttribute("data-i18n-placeholder");
          if (key && dict[key]) el.setAttribute("placeholder", dict[key]);
        });
      }
    };

    const openMenu = () => {
      langRoot.dataset.open = "true";
      if (btn) btn.setAttribute("aria-expanded", "true");
    };

    const closeMenu = () => {
      delete langRoot.dataset.open;
      if (btn) btn.setAttribute("aria-expanded", "false");
    };

    const toggleMenu = () => {
      if (langRoot.dataset.open === "true") closeMenu();
      else openMenu();
    };

    setLang(safeStorage.get("lang"));

    if (btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMenu();
      });
    }

    if (menu) {
      menu.addEventListener("click", (e) => {
        const target = e.target instanceof HTMLElement ? e.target.closest("[data-lang-value]") : null;
        if (!target) return;
        setLang(target.getAttribute("data-lang-value"));
        closeMenu();
      });
    }

    document.addEventListener("click", () => closeMenu());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    items.forEach((item) => {
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setLang(item.getAttribute("data-lang-value"));
          closeMenu();
        }
      });
    });
  }

  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if (revealEls.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  const counters = Array.from(document.querySelectorAll("[data-count-to]"));
  if (counters.length) {
    const animateCount = (el, to) => {
      const start = performance.now();
      const from = 0;
      const duration = 900;

      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = Math.round(from + (to - from) * eased);
        el.textContent = String(value);
        if (t < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counters.forEach((el) => {
        const to = Number(el.getAttribute("data-count-to") || "0") || 0;
        el.textContent = String(to);
      });
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const to = Number(el.getAttribute("data-count-to") || "0") || 0;
            animateCount(el, to);
            io.unobserve(el);
          });
        },
        { threshold: 0.45 }
      );
      counters.forEach((el) => io.observe(el));
    }
  }

  const parallax = document.querySelector("[data-parallax]");
  if (parallax && !prefersReducedMotion) {
    const max = 10;

    const onMove = (e) => {
      // Only calculate if hovering over the parallax container
      if (!parallax.matches(':hover')) return;

      const rect = parallax.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      // Calculate delta relative to center of the element
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      
      // Rotate based on mouse position relative to center
      const rx = (-dy * max).toFixed(2);
      const ry = (dx * max).toFixed(2);
      
      parallax.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const onLeave = () => {
      parallax.style.transform = "rotateX(0deg) rotateY(0deg)";
    };

    // Attach to window to catch movements outside if needed, 
    // but here we check :hover inside onMove for precision 
    // or just listen on the element itself.
    // Better: listen on the element to avoid global listeners.
    parallax.addEventListener("mousemove", onMove);
    parallax.addEventListener("mouseleave", onLeave);
  }

  const track = document.querySelector("[data-sponsors-track]");
  if (track && !track.dataset.cloned) {
    const children = Array.from(track.children);
    children.forEach((node) => {
      const clone = node.cloneNode(true);
      track.appendChild(clone);
    });
    track.dataset.cloned = "true";
  }

  const handleForm = (form) => {
    const status = form.querySelector("[data-form-status]");
    const lang = safeStorage.get("lang") || "rus";
    const dict = dictionary[lang] || dictionary.rus;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (status) status.textContent = dict.formStatusThanks;
      form.reset();
      setTimeout(() => {
        if (status) status.textContent = "";
      }, 3200);
    });
  };

  document.querySelectorAll("[data-form-register], [data-form-review], #contacts form").forEach((form) => {
    handleForm(form);
  });

  // Rating modal logic
  const ratingModal = document.getElementById("rating-modal");
  const ratingStars = Array.from(document.querySelectorAll("[data-rating] .rating__star"));
  const ratingMessage = document.querySelector("[data-rating-message]");
  const modalSubmit = document.querySelector("[data-modal-submit]");
  const modalClose = document.querySelector("[data-modal-close]");
  const modalCancel = document.querySelector("[data-modal-cancel]");

  let selectedRating = 0;

  const openRatingModal = () => {
    if (!ratingModal) return;
    ratingModal.setAttribute("aria-hidden", "false");
    // trap focus simply by focusing panel
    const panel = ratingModal.querySelector(".modal__panel");
    if (panel) panel.focus();
  };

  const closeRatingModal = () => {
    if (!ratingModal) return;
    ratingModal.setAttribute("aria-hidden", "true");
    selectedRating = 0;
    ratingStars.forEach((s) => s.classList.remove("is-selected"));
    if (ratingMessage) ratingMessage.value = "";
  };

  // Show modal when any .post__link is clicked (example hook)
  document.querySelectorAll('.post__link, .post__title, .review').forEach((el) => {
    el.addEventListener('click', (e) => {
      // If link has href anchor to contacts allow default; otherwise open modal
      const href = el.getAttribute('href');
      if (href && href.startsWith('#')) return;
      e.preventDefault();
      openRatingModal();
    });
  });

  const updateStarUI = (value) => {
    ratingStars.forEach((s) => {
      const v = Number(s.getAttribute('data-value')) || 0;
      if (v <= value) s.classList.add('is-selected');
      else s.classList.remove('is-selected');
    });
  };

  ratingStars.forEach((star) => {
    star.addEventListener('click', (e) => {
      const v = Number(star.getAttribute('data-value')) || 0;
      selectedRating = v;
      updateStarUI(selectedRating);
    });
    star.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const v = Number(star.getAttribute('data-value')) || 0;
        selectedRating = v;
        updateStarUI(selectedRating);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeRatingModal);
  if (modalCancel) modalCancel.addEventListener('click', closeRatingModal);

  // send rating to backend endpoint
  const sendRating = async () => {
    if (!selectedRating) {
      alert('Пожалуйста, выберите оценку.');
      return;
    }

    const payload = {
      rating: selectedRating,
      message: ratingMessage ? ratingMessage.value.trim() : ''
    };

    try {
      // server should be running at same origin or adjust URL
      const res = await fetch('/api/rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Network response was not ok');
      // show tiny success
      const panel = ratingModal.querySelector('.modal__panel');
      const toast = document.createElement('div');
      toast.className = 'modal__toast';
      toast.textContent = 'Спасибо! Ваша оценка принята.';
      panel.appendChild(toast);
      setTimeout(() => {
        closeRatingModal();
        toast.remove();
      }, 1800);
    } catch (err) {
      console.error('Send rating failed', err);
      alert('Не удалось отправить оценку. Попробуйте позже.');
    }
  };

  if (modalSubmit) modalSubmit.addEventListener('click', sendRating);

  // close modal on overlay click or esc
  const overlay = document.querySelector('[data-modal-overlay]');
  if (overlay) overlay.addEventListener('click', closeRatingModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ratingModal && ratingModal.getAttribute('aria-hidden') === 'false') closeRatingModal();
  });
})();
