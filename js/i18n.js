/**
 * TeamX Internationalization (i18n) & Language Switcher (Vanilla JavaScript ES6+)
 * Provides dictionary lookups for English, German, and Arabic.
 * Manages language switching, URL resolution, and persistence.
 */
(function () {
  'use strict';

  const LANG_STORAGE_KEY = 'teamx-lang';

  const translations = {
    en: {
      langCode: 'en',
      langName: 'English',
      dir: 'ltr',
      ariaChangeLang: 'Change language. Current language: English',
      details: 'Details',
      showLess: 'Show Less',
      playing: 'Playing',
      streaming: 'Streaming TeamX Showcase...',
      nameError: 'Please enter your name (at least 2 letters).',
      emailError: 'Please provide a valid email (e.g. name@example.com).',
      phoneError: 'Please provide a valid phone number.',
      messageError: 'Please tell us a bit more about your project (at least 10 characters).',
      formResolveError: 'Please resolve the highlighted fields above.',
      formUnavailable: 'Online inquiry delivery is not configured yet. Please use the contact method provided by TeamX.',
      formDeliveryError: 'We could not send your request. Please try again later or use TeamX’s direct contact method.',
      corsFileNote: 'Notice: Opening this page directly via file:// causes browsers to block form submissions due to CORS security policy. Please run a local web server (e.g. Live Server or http-server) or host the site to test form delivery.',
      sending: 'Sending...',
      sendRequest: 'Send Request',
      thankYou: 'Thank you!',
      thankYouMsg: 'Your message has been sent to TeamX. We will reach out within 24 hours.',
      noProjects: 'No Projects in this Category',
      noProjectsDesc: 'We are constantly uploading new work. Try selecting another filter above.',
      viewAllProjects: 'View All Projects',
      lightboxOf: 'of',
      backToTop: 'Scroll to top',
      searchPlaceholder: 'Search projects by title, category, or tag...',
      searchClear: 'Clear search',
      showingResults: 'Showing {count} of {total} projects',
      resetFilters: 'Reset all filters',
      noSearchResults: 'No matching projects found',
      noSearchDesc: 'Try adjusting your search terms or clearing category filters.',
      videoShowcase: 'TeamX Video Showcase',
      videoPlaying: 'Playing',
      videoPaused: 'Paused',
      videoClose: 'Close player',
      nextVideo: 'Next video',
      prevVideo: 'Previous video',
      quickPreview: 'Quick Preview',
      charCount: '{current} / {max} characters (min {min})',
      toastSuccessTitle: 'Inquiry Received!',
      toastSuccessMsg: 'Thank you! TeamX will review your project and get back to you within 24 hours.',
      menuToggle: 'Navigation Menu',
      menuClose: 'Close Navigation',
      discussProject: 'Discuss this project',
      needSomethingSimilar: 'Need something similar?',
      servicePreselected: 'Selected service',
      clientProject: 'Client Project',
      conceptProject: 'Concept Project',
      exploreService: 'Explore Service',
      serviceGroups: {
        visualization: '3D & Product Visualization',
        websites: 'Websites & UI/UX',
        branding: 'Branding & Creative Content',
        automation: 'Business Automation',
      },
      services: {
        '3d-scene-creation': '3D Scene Creation',
        'product-animation': 'Product Animation',
        'website-design-development': 'Website Design & Development',
        'ui-ux-design': 'UI/UX Design',
        'graphic-design-print': 'Graphic Design & Print',
        'video-editing-content-creation': 'Video Editing & Content Creation',
        'branding-identity': 'Branding & Identity',
        'uipath-process-automation': 'UiPath Process Automation',
      },
      categories: {
        all: 'All Projects',
        '3d': '3D & Blender',
        web: 'Web Design',
        graphic: 'Graphic Design',
        branding: 'Branding',
        video: 'Video & Motion',
        automation: 'Automation & RPA',
      },
    },
    de: {
      langCode: 'de',
      langName: 'Deutsch',
      dir: 'ltr',
      ariaChangeLang: 'Sprache ändern. Aktuelle Sprache: Deutsch',
      details: 'Details',
      showLess: 'Weniger anzeigen',
      playing: 'Wird abgespielt',
      streaming: 'TeamX Showcase wird geladen...',
      nameError: 'Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).',
      emailError: 'Bitte geben Sie eine gültige E-Mail-Adresse an (z. B. name@beispiel.de).',
      phoneError: 'Bitte geben Sie eine gültige Telefonnummer an.',
      messageError: 'Bitte beschreiben Sie Ihr Projekt etwas genauer (mindestens 10 Zeichen).',
      formResolveError: 'Bitte korrigieren Sie die markierten Felder oben.',
      formUnavailable: 'Die Online-Anfrage ist noch nicht eingerichtet. Bitte nutzen Sie den direkten Kontaktweg von TeamX.',
      formDeliveryError: 'Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder nutzen Sie den direkten Kontaktweg von TeamX.',
      corsFileNote: 'Hinweis: Wenn Sie diese Seite direkt über file:// öffnen, blockieren Webbrowser Anfragen aus Sicherheitsgründen (CORS). Bitte verwenden Sie einen lokalen Webserver (z. B. Live Server oder http-server) oder ein Webhosting zum Testen.',
      sending: 'Wird gesendet...',
      sendRequest: 'Anfrage senden',
      thankYou: 'Vielen Dank!',
      thankYouMsg: 'Ihre Nachricht wurde an TeamX gesendet. Wir melden uns innerhalb von 24 Stunden bei Ihnen.',
      noProjects: 'Keine Projekte in dieser Kategorie',
      noProjectsDesc: 'Wir laden laufend neue Arbeiten hoch. Bitte wählen Sie einen anderen Filter oben.',
      viewAllProjects: 'Alle Projekte anzeigen',
      lightboxOf: 'von',
      backToTop: 'Nach oben scrollen',
      searchPlaceholder: 'Projekte nach Titel, Kategorie oder Stichwort durchsuchen...',
      searchClear: 'Suche löschen',
      showingResults: 'Zeige {count} von {total} Projekten',
      resetFilters: 'Alle Filter zurücksetzen',
      noSearchResults: 'Keine passenden Projekte gefunden',
      noSearchDesc: 'Versuchen Sie andere Suchbegriffe oder setzen Sie den Filter zurück.',
      videoShowcase: 'TeamX Video-Präsentation',
      videoPlaying: 'Wird abgespielt',
      videoPaused: 'Pausiert',
      videoClose: 'Player schließen',
      nextVideo: 'Nächstes Video',
      prevVideo: 'Vorheriges Video',
      quickPreview: 'Schnellvorschau',
      charCount: '{current} / {max} Zeichen (mindestens {min})',
      toastSuccessTitle: 'Anfrage eingegangen!',
      toastSuccessMsg: 'Vielen Dank! TeamX prüft Ihre Projektdetails und meldet sich innerhalb von 24 Stunden.',
      menuToggle: 'Navigationsmenü',
      menuClose: 'Navigation schließen',
      discussProject: 'Projekt anfragen',
      needSomethingSimilar: 'Ähnliches Projekt geplant?',
      servicePreselected: 'Ausgewählte Leistung',
      clientProject: 'Kundenprojekt',
      conceptProject: 'Konzeptprojekt',
      exploreService: 'Leistung ansehen',
      serviceGroups: {
        visualization: '3D & Produktvisualisierung',
        websites: 'Websites & UI/UX',
        branding: 'Branding & Kreativ-Content',
        automation: 'Geschäftsprozess-Automatisierung',
      },
      services: {
        '3d-scene-creation': '3D-Szenenerstellung',
        'product-animation': 'Produktanimation',
        'website-design-development': 'Webdesign & -entwicklung',
        'ui-ux-design': 'UI/UX-Design',
        'graphic-design-print': 'Grafikdesign & Print',
        'video-editing-content-creation': 'Videoschnitt & Content-Erstellung',
        'branding-identity': 'Branding & Markenidentität',
        'uipath-process-automation': 'UiPath-Prozessautomatisierung',
      },
      categories: {
        all: 'Alle Projekte',
        '3d': '3D & Blender',
        web: 'Webdesign',
        graphic: 'Grafikdesign',
        branding: 'Branding & Identität',
        video: 'Video & Motion',
        automation: 'Automatisierung & RPA',
      },
    },
    ar: {
      langCode: 'ar',
      langName: 'العربية',
      dir: 'rtl',
      ariaChangeLang: 'تغيير اللغة. اللغة الحالية: العربية',
      details: 'تفاصيل',
      showLess: 'عرض أقل',
      playing: 'جاري التشغيل',
      streaming: 'جاري تحميل عرض أعمال TeamX...',
      nameError: 'يرجى إدخال اسمك الكامل (حرفان على الأقل).',
      emailError: 'يرجى تقديم بريد إلكتروني صالح (مثل name@example.com).',
      phoneError: 'يرجى تقديم رقم هاتف صالح.',
      messageError: 'يرجى إخبارنا بالمزيد عن تفاصيل مشروعك (10 أحرف على الأقل).',
      formResolveError: 'يرجى تصحيح الحقول المميزة أعلاه.',
      formUnavailable: 'لم يتم إعداد إرسال طلبات التواصل عبر الإنترنت بعد. يرجى استخدام وسيلة التواصل المباشر التي يوفرها TeamX.',
      formDeliveryError: 'تعذر إرسال طلبك. يرجى المحاولة لاحقاً أو استخدام وسيلة التواصل المباشر مع TeamX.',
      corsFileNote: 'ملاحظة: فتح هذه الصفحة مباشرة عبر بروتوكول file:// يجعل المتصفحات تحظر إرسال النماذج بسبب سياسة الأمان (CORS). يرجى تشغيل خادم محلي (مثل Live Server أو http-server) أو رفع الموقع على استضافة لتجربة إرسال النموذج بنجاح.',
      sending: 'جاري الإرسال...',
      sendRequest: 'إرسال الطلب',
      thankYou: 'شكراً جزيلاً!',
      thankYouMsg: 'تم إرسال رسالتك إلى TeamX بنجاح. سنتواصل معك في غضون 24 ساعة.',
      noProjects: 'لا توجد مشاريع في هذا القسم حالياً',
      noProjectsDesc: 'نحن نقوم برفع مشاريع إبداعية جديدة باستمرار. جرب اختيار تصنيف آخر أعلاه.',
      viewAllProjects: 'عرض كل المشاريع',
      lightboxOf: 'من',
      backToTop: 'الرجوع إلى الأعلى',
      searchPlaceholder: 'ابحث في المشاريع حسب العنوان، التصنيف، أو الكلمات الدلالية...',
      searchClear: 'مسح البحث',
      showingResults: 'عرض {count} من {total} مشاريع',
      resetFilters: 'إعادة ضبط كل التصفية',
      noSearchResults: 'لم يتم العثور على مشاريع مطابقة',
      noSearchDesc: 'جرب استخدام كلمات بحث مختلفة أو إعادة ضبط التصنيفات.',
      videoShowcase: 'معرض فيديو TeamX الإبداعي',
      videoPlaying: 'جاري التشغيل',
      videoPaused: 'متوقف مؤقتاً',
      videoClose: 'إغلاق المشغل',
      nextVideo: 'الفيديو التالي',
      prevVideo: 'الفيديو السابق',
      quickPreview: 'معاينة سريعة',
      charCount: '{current} / {max} حرف (الحد الأدنى {min})',
      toastSuccessTitle: 'تم استلام طلبك بنجاح!',
      toastSuccessMsg: 'شكراً جزيلاً! سيقوم فريق TeamX بمراجعة تفاصيل مشروعك والرد عليك في غضون 24 ساعة.',
      menuToggle: 'قائمة التنقل',
      menuClose: 'إغلاق القائمة',
      discussProject: 'طلب مناقشة هذا المشروع',
      needSomethingSimilar: 'هل تحتاج مشروعاً مشابهاً؟',
      servicePreselected: 'الخدمة المختارة',
      clientProject: 'مشروع عميل',
      conceptProject: 'مشروع تجريبي',
      exploreService: 'تفاصيل الخدمة',
      serviceGroups: {
        visualization: 'العوالم ثلاثية الأبعاد وتحريك المنتجات',
        websites: 'المواقع وتجربة المستخدم UI/UX',
        branding: 'الهويات البصرية والمحتوى الإبداعي',
        automation: 'أتمتة الأعمال والروبوتات',
      },
      services: {
        '3d-scene-creation': 'إنشاء المشاهد ثلاثية الأبعاد',
        'product-animation': 'تحريك المنتجات ثلاثي الأبعاد',
        'website-design-development': 'تصميم وتطوير المواقع',
        'ui-ux-design': 'تصميم واجهات وتجربة المستخدم UI/UX',
        'graphic-design-print': 'التصميم الجرافيكي والمطبوعات',
        'video-editing-content-creation': 'مونتاج الفيديو وصناعة المحتوى',
        'branding-identity': 'الهوية والعلامة التجارية',
        'uipath-process-automation': 'أتمتة العمليات مع UiPath',
      },
      categories: {
        all: 'كل المشاريع',
        '3d': 'ثلاثي الأبعاد وبلندر',
        web: 'تصميم المواقع',
        graphic: 'التصميم الجرافيكي',
        branding: 'الهوية البصرية',
        video: 'الفيديو والموشن',
        automation: 'الأتمتة وRPA',
      },
    },
  };

  function getCurrentLang() {
    const htmlLang = document.documentElement.getAttribute('lang');
    if (htmlLang && (htmlLang === 'de' || htmlLang === 'ar' || htmlLang === 'en')) {
      return htmlLang;
    }

    const path = window.location.pathname.toLowerCase();
    if (path.includes('/de/') || path.startsWith('/de')) return 'de';
    if (path.includes('/ar/') || path.startsWith('/ar')) return 'ar';
    return 'en';
  }

  function t(key, fallback) {
    const lang = getCurrentLang();
    const dict = translations[lang] || translations.en;
    if (key.includes('.')) {
      const parts = key.split('.');
      let obj = dict;
      for (let i = 0; i < parts.length; i++) {
        if (!obj || obj[parts[i]] === undefined) return fallback || key;
        obj = obj[parts[i]];
      }
      return obj;
    }
    return dict[key] !== undefined ? dict[key] : (fallback || key);
  }

  function getTargetUrl(targetLang) {
    const pathname = window.location.pathname;
    const search = window.location.search || '';
    const hash = window.location.hash || '';

    // Check if on a service page
    const isServicePage = pathname.includes('/services/');
    if (isServicePage) {
      const parts = pathname.split('/');
      const filename = parts[parts.length - 1] || '3d-scene-creation.html';
      // From /en/services/ or /de/services/ or /ar/services/
      const isLangSubdir = pathname.includes('/en/') || pathname.includes('/de/') || pathname.includes('/ar/');
      const prefix = isLangSubdir ? `../../${targetLang}/services/` : `../${targetLang}/services/`;
      return prefix + filename + search + hash;
    }

    // Standard pages: index.html or gallery.html
    let pageName = 'index.html';
    if (pathname.includes('gallery.html')) {
      pageName = 'gallery.html';
    }

    const isSubdir = pathname.includes('/de/') || pathname.includes('/ar/') || pathname.includes('/en/');
    let prefix;
    if (targetLang === 'en') {
      prefix = isSubdir ? '../' : './';
    } else {
      prefix = isSubdir ? `../${targetLang}/` : `./${targetLang}/`;
    }

    return prefix + pageName + search + hash;
  }

  function checkRootAutoRedirect() {
    const pathname = window.location.pathname;
    const isRoot = !pathname.includes('/en/') && !pathname.includes('/de/') && !pathname.includes('/ar/');
    if (isRoot) {
      try {
        const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
        if (savedLang === 'de' || savedLang === 'ar') {
          const pageName = pathname.includes('gallery.html') ? 'gallery.html' : 'index.html';
          const target = `./${savedLang}/${pageName}${window.location.search || ''}${window.location.hash || ''}`;
          window.location.replace(target);
        }
      } catch (e) {
        // Storage access may be blocked
      }
    }
  }

  function initLanguageSwitcher() {
    const switcher = document.getElementById('langSwitcher');
    const langBtn = document.getElementById('langBtn');
    const dropdown = document.getElementById('langDropdown');
    const options = document.querySelectorAll('.lang-option');

    if (!langBtn || !dropdown) return;

    function setOpen(isOpen) {
      langBtn.setAttribute('aria-expanded', String(isOpen));
      dropdown.classList.toggle('show', isOpen);
    }

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = langBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    document.addEventListener('click', function (e) {
      if (!switcher || !switcher.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && langBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        langBtn.focus();
      }
    });

    options.forEach(function (option) {
      const targetLang = option.getAttribute('data-lang');
      if (targetLang) {
        // Set dynamic URL preserving query params and hash
        option.href = getTargetUrl(targetLang);

        option.addEventListener('click', function (e) {
          try {
            localStorage.setItem(LANG_STORAGE_KEY, targetLang);
          } catch (err) {
            // Storage access might be restricted
          }
        });
      }
    });

    // Mark current active language
    const currentLang = getCurrentLang();
    options.forEach(function (opt) {
      const isCurrent = opt.getAttribute('data-lang') === currentLang;
      opt.classList.toggle('active', isCurrent);
      if (isCurrent) {
        opt.setAttribute('aria-current', 'true');
      } else {
        opt.removeAttribute('aria-current');
      }
    });

    const currentSpan = langBtn.querySelector('.lang-current');
    if (currentSpan && translations[currentLang]) {
      currentSpan.textContent = translations[currentLang].langName;
    }
    const currentCodeSpan = langBtn.querySelector('.lang-current-code');
    if (currentCodeSpan && translations[currentLang]) {
      currentCodeSpan.textContent = translations[currentLang].langCode.toUpperCase();
    }
    if (translations[currentLang] && translations[currentLang].ariaChangeLang) {
      langBtn.setAttribute('aria-label', translations[currentLang].ariaChangeLang);
    }
  }

  window.TeamXI18n = {
    t: t,
    getCurrentLang: getCurrentLang,
    getTargetUrl: getTargetUrl,
    translations: translations,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();
