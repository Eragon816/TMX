(function () {
  "use strict";

  // 1. EDITABLE PROJECT GALLERIES DATA STORE
  const projectGalleries = {
    // Service 1: 3D Scene Creation
    "estee-lauder": {
      title: {
        en: "Estée Lauder",
        de: "Estée Lauder",
        ar: "Estée Lauder",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "assets/Services/3d Scene Creation/estee Lauder/estee-lauder-cover.webp",
        "assets/Services/3d Scene Creation/estee Lauder/estee-lauder-gallery-2.webp",
      ],
    },

    "giorgio-armani": {
      title: {
        en: "Giorgio Armani",
        de: "Giorgio Armani",
        ar: "Giorgio Armani",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "../assets/Services/3d Scene Creation/giorgo armani/giorgio-armani-cover.webp",
        "../assets/Services/3d Scene Creation/giorgo armani/giorgio-armani-gallery-1.webp",
        "../assets/Services/3d Scene Creation/giorgo armani/giorgio-armani-gallery-2.webp",
      ],
    },

    "givenchy-sans-merci": {
      title: {
        en: "Givenchy Sans Merci",
        de: "Givenchy Sans Merci",
        ar: "Givenchy Sans Merci",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "../assets/Services/3d Scene Creation/givenchy sans/givenchy-sans-merci-cover.webp",
        "../assets/Services/3d Scene Creation/givenchy sans/givenchy-sans-merci-gallery-1.webp",
        "../assets/Services/3d Scene Creation/givenchy sans/givenchy-sans-merci-gallery-2.webp",
      ],
    },

    "laverne-fragrance": {
      title: {
        en: "Laverne Fragrance",
        de: "Laverne Fragrance",
        ar: "Laverne Fragrance",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "../assets/Services/3d Scene Creation/laverne fragrance/laverne-fragrance-cover.webp",
        "../assets/Services/3d Scene Creation/laverne fragrance/laverne-fragrance-gallery-1.webp",
        "../assets/Services/3d Scene Creation/laverne fragrance/laverne-fragrance-gallery-2.webp",
      ],
    },

    "leica-m3": {
      title: {
        en: "Leica M3",
        de: "Leica M3",
        ar: "Leica M3",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "../assets/Services/3d Scene Creation/leica m3/leica-m3-cover.webp",
        "../assets/Services/3d Scene Creation/leica m3/leica-m3-gallery-1.webp",
        "../assets/Services/3d Scene Creation/leica m3/leica-m3-gallery-2.webp",
      ],
    },

    "vatention-fragrance": {
      title: {
        en: "Vatention Fragrance",
        de: "Vatention Fragrance",
        ar: "Vatention Fragrance",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "../assets/Services/3d Scene Creation/vatention fragrance/valentino-fragrance-cover.webp",
        "../assets/Services/3d Scene Creation/vatention fragrance/valentino-fragrance-gallery-1.webp",
        "../assets/Services/3d Scene Creation/vatention fragrance/valentino-fragrance-gallery-2.webp",
      ],
    },

    "venom-extrait": {
      title: {
        en: "Venom Extrait",
        de: "Venom Extrait",
        ar: "Venom Extrait",
      },
      category: {
        en: "3D Scene Creation • Concept Project",
        de: "3D-Szenenerstellung • Konzeptprojekt",
        ar: "تصميم بيئات 3D • دراسة مفهوم",
      },
      images: [
        "../assets/Services/3d Scene Creation/venom extrait/venom-extrait-de-parfum-cover.webp",
        "../assets/Services/3d Scene Creation/venom extrait/venom-extrait-de-parfum-gallery-1.webp",
        "../assets/Services/3d Scene Creation/venom extrait/venom-extrait-de-parfum-gallery-2.webp",
      ],
    },

    // Service 2: Product Animation
    "giorgio-armani-video": {
      title: {
        en: "Giorgio Armani Video",
        de: "Giorgio Armani Video",
        ar: "فيديو Giorgio Armani",
      },
      category: {
        en: "Product Animation • Commercial Project",
        de: "Produktanimation • Kommerzielles Projekt",
        ar: "أنيميشن المنتجات 3D • مشروع تجاري",
      },
      video: [
        "../assets/Services/Product Animation/Giorgio Armani Video/3D Product Visualization & CGI Portfolio - Ayman Alhariri.mp4",
      ],
    },

    "laverne-fragrance-video": {
      title: {
        en: "Laverne Fragrance Video",
        de: "Laverne Fragrance Video",
        ar: "فيديو Laverne Fragrance",
      },
      category: {
        en: "Product Animation • Concept Project",
        de: "Produktanimation • Konzeptprojekt",
        ar: "أنيميشن المنتجات 3D • دراسة مفهوم",
      },
      video: [
        "../assets/Services/Product Animation/Laverne Fragrance/3D Product Visualization & CGI Portfolio - Ayman Alhariri_2.mp4",
      ],
    },

    "valentino-fragrance-video": {
      title: {
        en: "Valentino Fragrance Video",
        de: "Valentino Fragrance Video",
        ar: "فيديو Valentino Fragrance",
      },
      category: {
        en: "Product Animation • Concept Project",
        de: "Produktanimation • Konzeptprojekt",
        ar: "أنيميشن المنتجات 3D • دراسة مفهوم",
      },
      video: [
        "../assets/Services/Product Animation/Valentino Fragrance Video/3D Product Visualization & CGI Portfolio - Ayman Alhariri_3.mp4",
      ],
    },

    "nars-lipstick-video": {
      title: {
        en: "nars-lipstick-video",
        de: "nars-lipstick-video",
        ar: "فيديو nars-lipstick",
      },
      category: {
        en: "Product Animation • Concept Project",
        de: "Produktanimation • Konzeptprojekt",
        ar: "أنيميشن المنتجات 3D • دراسة مفهوم",
      },
      video: [
        "../assets/Services/Product Animation/nars lipstick/nars lipstick.webm",
      ],
    },

    "nivino-grape-juice-video": {
      title: {
        en: "nivino-grape-juice-video",
        de: "nivino-grape-juice-video",
        ar: "nivino-grape-juice-video",
      },
      category: {
        en: "Product Animation • Concept Project",
        de: "Produktanimation • Konzeptprojekt",
        ar: "أنيميشن المنتجات 3D • دراسة مفهوم",
      },
      video: [
        "../assets/Services/Product Animation/nivino grape juice/nivino grape juice.webm",
      ],
    },

    // Service 3: Website Design & Development
    "foodie-zone": {
      title: {
        en: "Foodie Zone",
        de: "Foodie Zone",
        ar: "Foodi Zone",
      },
      category: {
        en: "Website Development • Client Project",
        de: "Webseitenentwicklung • Kundenprojekt",
        ar: "تصميم وتطوير المواقع • مشروع لعميل",
      },
      images: [
        "../assets/Services/Website Design and Development/foodie zone/1.webp",
        "../assets/Services/Website Design and Development/foodie zone/2.webp",
        "../assets/Services/Website Design and Development/foodie zone/3.webp",
        "../assets/Services/Website Design and Development/foodie zone/4.webp",
        "../assets/Services/Website Design and Development/foodie zone/5.webp",
        "../assets/Services/Website Design and Development/foodie zone/6.webp",
        "../assets/Services/Website Design and Development/foodie zone/dark-preview.webp",
        "../assets/Services/Website Design and Development/foodie zone/light-preview.webp",
      ],
    },

    shopsy: {
      title: {
        en: " Shopsy — E-Commerce Website",
        de: " Shopsy — E-Commerce Website",
        ar: " Shopsy — E-Commerce Website",
      },
      category: {
        en: "Website Development • Concept Project",
        de: "Webseitenentwicklung • Konzeptprojekt",
        ar: "تصميم وتطوير المواقع • دراسة مفهوم",
      },
      images: [
        "../assets/Services/Website Design and Development/shopsy/1.webp",
        "../assets/Services/Website Design and Development/shopsy/2.webp",
        "../assets/Services/Website Design and Development/shopsy/3.webp",
        "../assets/Services/Website Design and Development/shopsy/4.webp",
        "../assets/Services/Website Design and Development/shopsy/5.webp",
        "../assets/Services/Website Design and Development/shopsy/6.webp",
        "../assets/Services/Website Design and Development/shopsy/7.webp",
        "../assets/Services/Website Design and Development/shopsy/8.webp",
        "../assets/Services/Website Design and Development/shopsy/9.webp",
        "../assets/Services/Website Design and Development/shopsy/10.webp",
        "../assets/Services/Website Design and Development/shopsy/Dark-preview.webp",
        "../assets/Services/Website Design and Development/shopsy/light-preview.webp",
      ],
    },

    "car-rental": {
      title: {
        en: "🏎️ Car Rental Website",
        de: "🏎️ Car Rental Website",
        ar: "🏎️ Car Rental Website",
      },
      category: {
        en: "Website Development • Client Project",
        de: "Webseitenentwicklung • Kundenprojekt",
        ar: "تصميم وتطوير المواقع • مشروع لعميل",
      },
      images: [
        "../assets/Services/Website Design and Development/car rental/1.webp",
        "../assets/Services/Website Design and Development/car rental/2.webp",
        "../assets/Services/Website Design and Development/car rental/3.webp",
        "../assets/Services/Website Design and Development/car rental/preview.webp",
      ],
    },

    dashboard: {
      title: {
        en: "📊 Admin Dashboard & Management Portal",
        de: "📊 Admin Dashboard & Management Portal",
        ar: "📊 Admin Dashboard & Management Portal",
      },
      category: {
        en: "Website Development • Concept Project",
        de: "Webseitenentwicklung • Konzeptprojekt",
        ar: "تصميم وتطوير المواقع • دراسة مفهوم",
      },
      images: [
        "../assets/Services/Website Design and Development/dashboard/1.webp",
        "../assets/Services/Website Design and Development/dashboard/2.webp",
        "../assets/Services/Website Design and Development/dashboard/3.webp",
        "../assets/Services/Website Design and Development/dashboard/4.webp",
        "../assets/Services/Website Design and Development/dashboard/5.webp",
        "../assets/Services/Website Design and Development/dashboard/6.webp",
        "../assets/Services/Website Design and Development/dashboard/7.webp",
        "../assets/Services/Website Design and Development/dashboard/8.webp",
      ],
    },

    "raid-host": {
      title: {
        en: "🎮 Raid Host - Game Servers Website Platform",
        de: "🎮 Raid Host - Game Servers Website Platform",
        ar: "🎮 Raid Host - Game Servers Website Platform",
      },
      category: {
        en: "Website Development • Client Project",
        de: "Webseitenentwicklung • Kundenprojekt",
        ar: "تصميم وتطوير المواقع • مشروع لعميل",
      },
      images: [
        "../assets/Services/Website Design and Development/raid host/1.webp",
        "../assets/Services/Website Design and Development/raid host/2.webp",
        "../assets/Services/Website Design and Development/raid host/3.webp",
        "../assets/Services/Website Design and Development/raid host/4.webp",
        "../assets/Services/Website Design and Development/raid host/5.webp",
        "../assets/Services/Website Design and Development/raid host/preview.webp",
      ],
    },

    delicacy: {
      title: {
        en: "🛒 Delicacy — Fresh Produce & Grocery Store",
        de: "🛒 Delicacy — Fresh Produce & Grocery Store",
        ar: "🛒 Delicacy — Fresh Produce & Grocery Store",
      },
      category: {
        en: "Website Development • Concept Project",
        de: "Webseitenentwicklung • Konzeptprojekt",
        ar: "تصميم وتطوير المواقع • دراسة مفهوم",
      },
      images: [
        "../assets/Services/Website Design and Development/delicacy/1.webp",
        "../assets/Services/Website Design and Development/delicacy/2.webp",
        "../assets/Services/Website Design and Development/delicacy/3.webp",
        "../assets/Services/Website Design and Development/delicacy/preview.webp",
      ],
    },

    // Service 4: UI/UX Design

    "mureka-ai-music-creator": {
      title: {
        en: "Mureka AI Music Creator",
        de: "Mureka AI Music Creator",
        ar: "تطبيق Mureka",
      },
      category: {
        en: "UI/UX Design • Client Project",
        de: "UI/UX-Design • Kundenprojekt",
        ar: "واجهة وتجربة المستخدم UI/UX • مشروع لعميل",
      },
      images: [
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/1.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/2.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/3.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/4.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/5.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/6.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/7.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/8.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/9.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/10.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/11.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/12.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/13.webp",
        "../assets/Services/UI UX Design/AI Music Streaming App UI UX Design/14.webp",
      ],
    },

    tuft: {
      title: {
        en: "🧸 AI Marketing Brand & App Concept – Tuft",
        de: "🧸 AI Marketing Brand & App Concept – Tuft",
        ar: "تطبيق Tuft",
      },
      category: {
        en: "UI/UX Design • Concept Project",
        de: "UI/UX-Design • Konzeptprojekt",
        ar: "واجهة وتجربة المستخدم UI/UX • دراسة مفهوم",
      },
      images: [
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/1.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/2.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/3.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/4.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/5.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/6.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/7.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/8.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/9.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/10.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/11.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/12.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/13.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/14.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/15.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/16.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/17.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/18.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/19.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/20.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/21.webp",
        "../assets/Services/UI UX Design/Tuft Meet the AI Team That Never Clocks Out/22.webp",
      ],
    },

    "cayo-kings": {
      title: {
        en: "🌴 GTA-Inspired Neon Gaming Platform – Cayo_Kings",
        de: "🌴 GTA-Inspired Neon Gaming Platform – Cayo_Kings",
        ar: "تصميم لعبة Cayo-Kings",
      },
      category: {
        en: "UI/UX Design • Client Project",
        de: "UI/UX-Design • Kundenprojekt",
        ar: "واجهة وتجربة المستخدم UI/UX • مشروع لعميل",
      },
      images: [
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/1.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/2.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/3.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/4.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/5.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/6.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/7.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/8.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/9.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/10.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/11.webp",
        "../assets/Services/UI UX Design/Cayo Kings — Neon Casino Universe UI UX/12.webp",
      ],
    },

    ecommerce: {
      title: {
        en: "🛍️ Bright & Friendly E-commerce Web App UI Kit – Adobe XD",
        de: "🛍️ Bright & Friendly E-commerce Web App UI Kit – Adobe XD",
        ar: "🛍️ Bright & Friendly E-commerce Web App UI Kit – Adobe XD",
      },
      category: {
        en: "UI/UX Design • Concept Project",
        de: "UI/UX-Design • Konzeptprojekt",
        ar: "واجهة وتجربة المستخدم UI/UX • دراسة مفهوم",
      },
      images: [
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/Landing.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/1.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/2.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/3.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/4.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/5.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/6.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/7.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/8.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/9.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/10.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/11.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/12.webp",
        "../assets/Services/UI UX Design/E-commerce Free UI KIT Adobe XD/13.webp",
      ],
    },

    sparkball: {
      title: {
        en: "🎮 Competitive Hero Select Menu UI/UX – Sparkball",
        de: "🎮 Competitive Hero Select Menu UI/UX – Sparkball",
        ar: "لعبة sparkball",
      },
      category: {
        en: "UI/UX Design • Concept Project",
        de: "UI/UX-Design • Konzeptprojekt",
        ar: "واجهة وتجربة المستخدم UI/UX • دراسة مفهوم",
      },
      images: [
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/1.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/2.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/3.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/4.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/5.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/6.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/7.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/8.webp",
        "../assets/Services/UI UX Design/Game UI Sparkball Hero Selection Menu/9.webp",
      ],
    },

    // Service 5: Branding & Identity
    oneway: {
      title: {
        en: "OneWay Bike Store — Branding Identity System",
        de: "OneWay Bike Store — Branding Identity System",
        ar: "OneWay Bike Store — هوية العلامة التجارية",
      },
      category: {
        en: "Branding & Identity • Client Project",
        de: "Branding & Identität • Kundenprojekt",
        ar: "بناء الهوية البصرية • مشروع لعميل",
      },
      images: [
        "../assets/Services/Branding and Identity/oneway/ONEWAY Logo.webp",
        "../assets/Services/Branding and Identity/oneway/2.webp",
        "../assets/Services/Branding and Identity/oneway/3.webp",
        "../assets/Services/Branding and Identity/oneway/4.webp",
        "../assets/Services/Branding and Identity/oneway/5.webp",
        "../assets/Services/Branding and Identity/oneway/6.webp",
      ],
    },

    timeout: {
      title: {
        en: "⏱️ NGO Brand Identity & Logo Design – Timeout",
        de: "⏱️ NGO Brand Identity & Logo Design – Timeout",
        ar: "⏱️ NGO Brand Identity & Logo Design – Timeout",
      },
      category: {
        en: "Branding & Identity • Client Project",
        de: "Branding & Identität • Kundenprojekt",
        ar: "بناء الهوية البصرية • مشروع لعميل",
      },
      images: [
        "../assets/Services/Branding and Identity/timeout/1.webp",
        "../assets/Services/Branding and Identity/timeout/2.webp",
        "../assets/Services/Branding and Identity/timeout/3.webp",
        "../assets/Services/Branding and Identity/timeout/4.webp",
        "../assets/Services/Branding and Identity/timeout/5.webp",
        "../assets/Services/Branding and Identity/timeout/6.webp",
        "../assets/Services/Branding and Identity/timeout/7.webp",
        "../assets/Services/Branding and Identity/timeout/8.webp",
        "../assets/Services/Branding and Identity/timeout/9.webp",
        "../assets/Services/Branding and Identity/timeout/10.webp",
      ],
    },

    vagus: {
      title: {
        en: "🩺 Medical Brand Identity & Corporate Design – VAGUS",
        de: "🩺 Medical Brand Identity & Corporate Design – VAGUS",
        ar: "🩺 Medical Brand Identity & Corporate Design – VAGUS",
      },
      category: {
        en: "Branding & Identity • Client Project",
        de: "Branding & Identität • Kundenprojekt",
        ar: "بناء الهوية البصرية • مشروع لعميل",
      },
      images: [
        "../assets/Services/Branding and Identity/vagus/1.webp",
        "../assets/Services/Branding and Identity/vagus/2.webp",
        "../assets/Services/Branding and Identity/vagus/3.webp",
        "../assets/Services/Branding and Identity/vagus/4.webp",
        "../assets/Services/Branding and Identity/vagus/5.webp",
        "../assets/Services/Branding and Identity/vagus/preview.webp",
      ],
    },

    // Service 6: Graphic Design & Print
    "al-sununu-flyer": {
      title: {
        en: "Tri-Fold Brochure & Flyer Design – Al-Sununu e.V.",
        de: "Faltblattdesign & Flyer – Al-Sununu e.V.",
        ar: "تصميم مطوية و نشرة إعلانية – Al-Sununu e.V.",
      },
      category: {
        en: "Graphic Design & Print • Client Project",
        de: "Grafikdesign & Print • Kundenprojekt",
        ar: "التصميم الجرافيكي والمطبوعات • مشروع لعميل",
      },
      images: [
        "../assets/Services/Graphic Design and Print/Flyer Al-Sununu/1.webp",
        "../assets/Services/Graphic Design and Print/Flyer Al-Sununu/2.webp",
      ],
    },

    "ramadan-activities-promotional-design": {
      title: {
        en: "Ramadan Activities & Promotional Design",
        de: "Ramadan Activities & Promotional Design",
        ar: "Ramadan Activities & Promotional Design",
      },
      category: {
        en: "Graphic Design & Print • Client Project",
        de: "Grafikdesign & Print • Kundenprojekt",
        ar: "التصميم الجرافيكي والمطبوعات • مشروع لعميل",
      },
      images: [
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/1.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/2.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/3.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/4.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/5.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/6.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/7.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/8.webp",
        "../assets/Services/Graphic Design and Print/Aarak - Ramadan 2025/9.webp",
      ],
    },

    "folder-and-presentation-stationery-design": {
      title: {
        en: "Folder & Presentation Stationery Design – Aarak Institute",
        de: "Folder & Presentation Stationery Design – Aarak Institute",
        ar: "Folder & Presentation Stationery Design – Aarak Institute",
      },
      category: {
        en: "Graphic Design & Print • Client Project",
        de: "Grafikdesign & Print • Kundenprojekt",
        ar: "التصميم الجرافيكي والمطبوعات • مشروع لعميل",
      },
      images: [
        "../assets/Services/Graphic Design and Print/Aarak Institute Brochure/1.webp",
        "../assets/Services/Graphic Design and Print/Aarak Institute Brochure/2.webp",
        "../assets/Services/Graphic Design and Print/Aarak Institute Brochure/3.webp",
        "../assets/Services/Graphic Design and Print/Aarak Institute Brochure/4.webp",
      ],
    },

    "coffee-package-design": {
      title: {
        en: "Coffee Package Design",
        de: "Coffee Package Design",
        ar: "Coffee Package Design",
      },
      category: {
        en: "Graphic Design & Print • Client Project",
        de: "Grafikdesign & Print • Kundenprojekt",
        ar: "التصميم الجرافيكي والمطبوعات • مشروع لعميل",
      },
      images: [
        "../assets/Services/Graphic Design and Print/Coffee Package Design/1.webp",
        "../assets/Services/Graphic Design and Print/Coffee Package Design/2.webp",
      ],
    },

    "dollar-social-media-campaign": {
      title: {
        en: "Social Media Campaign & Brand Marketing – Dollar",
        de: "Social Media Campaign & Brand Marketing – Dollar",
        ar: "Social Media Campaign & Brand Marketing – Dollar",
      },
      category: {
        en: "Graphic Design & Print • Client Project",
        de: "Grafikdesign & Print • Kundenprojekt",
        ar: "التصميم الجرافيكي والمطبوعات • مشروع لعميل",
      },
      images: [
        "../assets/Services/Graphic Design and Print/Dollar/1.webp",
        "../assets/Services/Graphic Design and Print/Dollar/2.webp",
        "../assets/Services/Graphic Design and Print/Dollar/3.webp",
        "../assets/Services/Graphic Design and Print/Dollar/4.webp",
        "../assets/Services/Graphic Design and Print/Dollar/5.webp",
        "../assets/Services/Graphic Design and Print/Dollar/6.webp",
        "../assets/Services/Graphic Design and Print/Dollar/7.webp",
        "../assets/Services/Graphic Design and Print/Dollar/8.webp",
        "../assets/Services/Graphic Design and Print/Dollar/9.webp",
        "../assets/Services/Graphic Design and Print/Dollar/10.webp",
        "../assets/Services/Graphic Design and Print/Dollar/11.webp",
        "../assets/Services/Graphic Design and Print/Dollar/12.webp",
      ],
    },

    "trio-care-social-media-campaign": {
      title: {
        en: "Social Media Campaign & Marketing – Trio Care",
        de: "Social Media Campaign & Marketing – Trio Care",
        ar: "Social Media Campaign & Marketing – Trio Care",
      },
      category: {
        en: "Graphic Design & Print • Client Project",
        de: "Grafikdesign & Print • Kundenprojekt",
        ar: "التصميم الجرافيكي والمطبوعات • مشروع لعميل",
      },
      images: [
        "../assets/Services/Graphic Design and Print/TRIO/1.webp",
        "../assets/Services/Graphic Design and Print/TRIO/2.webp",
        "../assets/Services/Graphic Design and Print/TRIO/3.webp",
        "../assets/Services/Graphic Design and Print/TRIO/4.webp",
        "../assets/Services/Graphic Design and Print/TRIO/5.webp",
      ],
    },

    // Service 7: Video Editing & Content Creation
    "grand notion": {
      title: {
        en: "grand notion",
        de: "grand notion",
        ar: "grand notion",
      },
      category: {
        en: "Video & Content Creation • Studio Project",
        de: "Videoschnitt & Content • Studio-Projekt",
        ar: "مونتاج الفيديو وصناعة المحتوى • مشروع الاستوديو",
      },
      video: [
        "../assets/Services/Video Editing and content Creation/grand  notion/grand notion ad.webm",
      ],
    },

    "bank": {
      title: {
        en: "Ahly Bank",
        de: "Ahly Bank",
        ar: "البنك الاهلي",
      },
      category: {
        en: "Video & Content Creation • Studio Project",
        de: "Videoschnitt & Content • Studio-Projekt",
        ar: "مونتاج الفيديو وصناعة المحتوى • مشروع الاستوديو",
      },
      video: [
        "../assets/Services/Video Editing and content Creation/bank/ahly bank.webm",
      ],
    },

    "tooth-gallery": {
      title: {
        en: "Tooth Gallery",
        de: "Tooth Gallery",
        ar: "Tooth Gallery",
      },
      category: {
        en: "Video & Content Creation • Studio Project",
        de: "Videoschnitt & Content • Studio-Projekt",
        ar: "مونتاج الفيديو وصناعة المحتوى • مشروع الاستوديو",
      },
      video: [
        "../assets/Services/Video Editing and content Creation/Tooth gallery/Tooth Gallery - أنواع التركيبات الثابتة (converted by happyscribe.com).webm",
        "../assets/Services/Video Editing and content Creation/Tooth gallery/Tooth Gallery - تجربة أشرقت (converted by happyscribe.com).webm",
      ],
    },

    "templates-examples": {
      title: {
        en: "Social Media Kit",
        de: "Social Media Kit",
        ar: "منوعات ",
      },
      category: {
        en: "Video & Content Creation • Client Project",
        de: "Videoschnitt & Content • Kundenprojekt",
        ar: "مونتاج الفيديو وصناعة المحتوى • مشروع لعميل",
      },
      images: [
        "../assets/Services/Video Editing and content Creation/Gifs/Skyview - الخدمات اللوجستية.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/Skyview - ولاء العملاء.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/SKYVIEW جسر التكامل بين الأنظمة.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/النظام الأقوي والأسهل Skyview.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/مجمع روح الشفاء - Whatsapp Sticker .gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من 3Flowers - متفوتش عروض الصيف.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Blue - Gif_1.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Blue - Gif_2.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Copy of Blue - Gif_1_2.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Miss Lashes - Gif_1.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Twigs of Lemon Gif_1.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Twigs of Lemon Gif_2.gif",
        "../assets/Services/Video Editing and content Creation/Gifs/نسخة من Twigs of Lemon Gif_3.gif",
      ],
    },

    // Service 8: UiPath Process Automation
    "fifa-themed": {
      title: {
        en: "⚽ FIFA-Themed AI Video & Campaign – UiPath FUSION 2026",
        de: "⚽ FIFA-Themed AI Video & Campaign – UiPath FUSION 2026",
        ar: "⚽ FIFA-Themed AI Video & Campaign – UiPath FUSION 2026",
      },
      category: {
        en: "Business Automation • Demonstration Workflow",
        de: "Geschäftsprozesse • Demonstration-Workflow",
        ar: "أتمتة الأعمال • مسار عمل تجريبي",
      },
      images: [
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/1.webp",
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/2.webp",
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/3.webp",
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/4.webp",
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/5.webp",
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/6.webp",
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/7.webp",
      ],
      video: [
        "../assets/Services/UiPath Process Automation/UiPath FUSION 26 - AI-Generated Motion Film/UiPath FUSION 26 - AI-Generated Motion Film -- Behance.webm",
      ],
    },

    "invoice-processing": {
      title: {
        en: "UiPath RPA",
        de: "UiPath RPA",
        ar: "UiPath RPA",
      },
      category: {
        en: "Business Automation • Concept Project",
        de: "Geschäftsprozesse • Konzeptprojekt",
        ar: "أتمتة الأعمال • دراسة مفهوم",
      },
      images: [
        "../assets/Services/UiPath Process Automation/exampls/1.webp",
        "../assets/Services/UiPath Process Automation/exampls/2.webp",
      ],
    },
  };

  // Backwards-compatible aliases for legacy service slugs
  projectGalleries["3d-scene-creation"] =
    projectGalleries["3d-procedural-environment"];
  projectGalleries["product-animation"] =
    projectGalleries["product-motion-exploded"];
  projectGalleries["website-design-development"] =
    projectGalleries["corporate-business-website"];
  projectGalleries["ui-ux-design"] = projectGalleries["mobile-ui-application"];
  projectGalleries["branding-identity"] =
    projectGalleries["brand-identity-suite"];
  projectGalleries["graphic-design-print"] =
    projectGalleries["promotional-event-flyer"];
  projectGalleries["video-editing-content-creation"] =
    projectGalleries["video-timeline-transitions"];
  projectGalleries["uipath-process-automation"] =
    projectGalleries["uipath-bot-workflow"];

  // Expose global registry for programmatic access and inspection
  window.TEAMX_PROJECT_GALLERIES = projectGalleries;

  // 2. HELPER UTILITIES
  function getCurrentLang() {
    const htmlLang = (
      document.documentElement.getAttribute("lang") || "en"
    ).toLowerCase();
    if (htmlLang.startsWith("ar")) return "ar";
    if (htmlLang.startsWith("de")) return "de";
    return "en";
  }

  function getLocalizedText(val, lang) {
    if (!val) return "";
    if (typeof val === "string") return val;
    return val[lang] || val["en"] || Object.values(val)[0] || "";
  }

  // Generates an elegant SVG data URL placeholder if an image path fails to load
  function createSvgPlaceholder(projectName, index) {
    const title = projectName || "TeamX Project";
    const num = index + 1;
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1e1b4b"/>
            <stop offset="50%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#4338ca"/>
          </linearGradient>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="800" height="500" fill="url(#bg)"/>
        <rect width="800" height="500" fill="url(#grid)"/>
        <circle cx="400" cy="210" r="54" fill="rgba(88,85,212,0.3)" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
        <path d="M 378 226 L 396 200 L 406 214 L 416 196 L 432 226 Z" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="388" cy="190" r="5" fill="#38bdf8"/>
        <text x="400" y="305" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700">${title}</text>
        <text x="400" y="338" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="500">Placeholder Photo ${num}</text>
      </svg>
    `;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
  }

  // Normalizes an image item (whether string or object) into standard format
  function getAssetPrefix() {
    const p = window.location.pathname.replace(/\\/g, "/");
    if (p.includes("/services/")) return "../../";
    if (p.includes("/ar/") || p.includes("/de/") || p.includes("/en/"))
      return "../";
    return "./";
  }

  function resolveAssetUrl(src) {
    if (
      !src ||
      src.startsWith("http://") ||
      src.startsWith("https://") ||
      src.startsWith("data:") ||
      src.startsWith("blob:")
    ) {
      return src;
    }
    const clean = src.replace(/^\/+/, "");
    return getAssetPrefix() + clean;
  }

  function normalizeImageItem(item, index, projectTitle) {
    if (typeof item === "string") {
      return {
        src: resolveAssetUrl(item),
        placeholderLabel: ` ${index + 1} • ${projectTitle}`,
        title: `${projectTitle} — Photo ${index + 1}`,
        caption: `Project photograph ${index + 1} belonging exclusively to ${projectTitle}.`,
        tag: `Photo ${index + 1}`,
      };
    }
    return {
      src: resolveAssetUrl(item.src || ""),
      placeholderLabel:
        item.placeholderLabel || ` ${index + 1} • ${projectTitle}`,
      title: item.title || `${projectTitle} — Photo ${index + 1}`,
      caption:
        item.caption || `Project photograph ${index + 1} for ${projectTitle}.`,
      tag: item.tag || `Photo ${index + 1}`,
    };
  }

  // 3. MODAL AND LIGHTBOX DOM SETUP
  let modalEl = null;
  let lightboxEl = null;
  let currentGalleryData = null;
  let currentImages = [];
  let currentImageIndex = 0;
  let previousActiveElement = null;

  function ensureModalExists() {
    if (document.getElementById("teamxProjectGalleryModal")) return;

    const lang = getCurrentLang();
    const isRTL =
      lang === "ar" || document.documentElement.getAttribute("dir") === "rtl";

    // Modal Markup
    modalEl = document.createElement("div");
    modalEl.id = "teamxProjectGalleryModal";
    modalEl.className = "project-gallery-modal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.innerHTML = `
      <div class="project-gallery-modal__backdrop" data-close-gallery></div>
      <div class="project-gallery-modal__panel">
        <header class="project-gallery-modal__header">
          <div class="project-gallery-modal__title-area">
            <span class="project-gallery-modal__badge" id="modalCategoryBadge">Project Gallery</span>
            <h2 class="project-gallery-modal__title" id="modalTitle">Project Photo Gallery</h2>
            <p class="project-gallery-modal__desc" id="modalDesc"></p>
          </div>
          <button type="button" class="project-gallery-modal__close" data-close-gallery aria-label="Close project gallery">
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
        </header>

        <div class="project-gallery-modal__toolbar">
          <div class="project-gallery-modal__stats">
            <i class="fas fa-images" aria-hidden="true"></i>
            <span id="modalImageCount">Photos</span>
          </div>
          <div class="project-gallery-modal__hint">
            <i class="fas fa-search-plus" aria-hidden="true"></i>
            <span>${lang === "ar" ? "انقر على أي صورة لتكبيرها وفحص التفاصيل" : lang === "de" ? "Klicken Sie auf ein Foto zur Vergrößerung" : "Click any photo to open full-size preview"}</span>
          </div>
        </div>

        <div class="project-gallery-modal__body">
          <div class="project-gallery-grid" id="modalImagesGrid"></div>
        </div>

        <footer class="project-gallery-modal__footer">
          <button type="button" class="btn-secondary-service" data-close-gallery>
            <i class="fas fa-arrow-left" aria-hidden="true"></i>
            <span>${lang === "ar" ? "العودة إلى الصفحة" : lang === "de" ? "Zurück zur Seite" : "Return to Page"}</span>
          </button>
        </footer>
      </div>
    `;

    // Lightbox Markup
    lightboxEl = document.createElement("div");
    lightboxEl.id = "teamxProjectLightbox";
    lightboxEl.className = "project-lightbox";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-hidden", "true");
    lightboxEl.innerHTML = `
      <div class="project-lightbox__backdrop" data-close-lightbox></div>
      <button type="button" class="project-lightbox__close" data-close-lightbox aria-label="Close full preview">
        <i class="fas fa-times" aria-hidden="true"></i>
      </button>

      <button type="button" class="project-lightbox__nav prev" id="projectLightboxPrev" aria-label="Previous photo">
        <i class="fas fa-chevron-${isRTL ? "right" : "left"}" aria-hidden="true"></i>
      </button>
      <button type="button" class="project-lightbox__nav next" id="projectLightboxNext" aria-label="Next photo">
        <i class="fas fa-chevron-${isRTL ? "left" : "right"}" aria-hidden="true"></i>
      </button>

      <div class="project-lightbox__stage">
        <div class="project-lightbox__img-wrapper">
          <img id="projectLightboxImg" src="" alt="" />
        </div>
        <div class="project-lightbox__details">
          <div class="project-lightbox__meta">
            <span class="project-lightbox__tag" id="projectLightboxTag">Tag</span>
            <span class="project-lightbox__counter" id="projectLightboxCounter">1 / 1</span>
          </div>
          <h3 class="project-lightbox__title" id="projectLightboxTitle"></h3>
          <p class="project-lightbox__caption" id="projectLightboxCaption"></p>
          <div class="project-lightbox__placeholder-note" id="projectLightboxNote"></div>
        </div>
      </div>
    `;

    document.body.appendChild(modalEl);
    document.body.appendChild(lightboxEl);

    // Close modal / backdrop click handlers
    modalEl.addEventListener("click", function (e) {
      if (e.target === modalEl || e.target.hasAttribute("data-close-gallery")) {
        closeGalleryModal();
      }
    });

    modalEl.querySelectorAll("[data-close-gallery]").forEach((btn) => {
      btn.addEventListener("click", closeGalleryModal);
    });

    lightboxEl.addEventListener("click", function (e) {
      if (
        e.target === lightboxEl ||
        e.target.hasAttribute("data-close-lightbox")
      ) {
        closeLightboxPreview();
      }
    });

    lightboxEl.querySelectorAll("[data-close-lightbox]").forEach((btn) => {
      btn.addEventListener("click", closeLightboxPreview);
    });

    const prevBtn = document.getElementById("projectLightboxPrev");
    const nextBtn = document.getElementById("projectLightboxNext");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        showPhotoAt(isRTL ? currentImageIndex + 1 : currentImageIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        showPhotoAt(isRTL ? currentImageIndex - 1 : currentImageIndex + 1);
      });
    }

    // Keyboard handlers (Escape key and Left/Right navigation)
    document.addEventListener("keydown", function (e) {
      if (lightboxEl && lightboxEl.classList.contains("active")) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightboxPreview();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          showPhotoAt(isRTL ? currentImageIndex + 1 : currentImageIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          showPhotoAt(isRTL ? currentImageIndex - 1 : currentImageIndex + 1);
        }
      } else if (modalEl && modalEl.classList.contains("active")) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeGalleryModal();
        }
      }
    });
  }

  function openGalleryModal(projectId) {
    ensureModalExists();

    // Look up ONLY this project's dedicated data
    let data = projectGalleries[projectId];
    if (!data) {
      const cleanName = (projectId || "Project")
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      data = {
        title: cleanName,
        category: "Project Gallery",
        images: [
          createSvgPlaceholder(cleanName, 0),
          createSvgPlaceholder(cleanName, 1),
          createSvgPlaceholder(cleanName, 2),
          createSvgPlaceholder(cleanName, 3),
        ],
      };
    }

    currentGalleryData = data;
    previousActiveElement = document.activeElement;

    const lang = getCurrentLang();
    const projectTitle = getLocalizedText(data.title, lang);
    const categoryTitle =
      getLocalizedText(data.category, lang) || "Project Gallery";

    // Normalize images: only the images belonging to this project
    const rawImages = Array.isArray(data.images) ? data.images : [];
    currentImages = rawImages.map((img, idx) =>
      normalizeImageItem(img, idx, projectTitle),
    );

    // Normalize videos if present
    const rawVideos = Array.isArray(data.video) ? data.video : [];
    const currentVideos = rawVideos.map((src, idx) => ({
      src: resolveAssetUrl(typeof src === "string" ? src : src.src || ""),
      title: `${projectTitle} — Video ${idx + 1}`,
      tag: `Video ${idx + 1}`,
    }));

    const hasVideos = currentVideos.length > 0;

    const titleEl = document.getElementById("modalTitle");
    const badgeEl = document.getElementById("modalCategoryBadge");
    const descEl = document.getElementById("modalDesc");
    const countEl = document.getElementById("modalImageCount");
    const gridEl = document.getElementById("modalImagesGrid");
    const hintEl = modalEl.querySelector(".project-gallery-modal__hint span");
    const statsIconEl = modalEl.querySelector(
      ".project-gallery-modal__stats .fas",
    );

    if (titleEl) titleEl.textContent = projectTitle;
    if (badgeEl) badgeEl.textContent = categoryTitle;
    if (descEl) {
      descEl.textContent =
        lang === "ar"
          ? `معرض صور مخصص لمشروع ${projectTitle}.`
          : lang === "de"
            ? `Exklusive Projekt-Galerie für ${projectTitle}.`
            : `Dedicated photo collection belonging exclusively to ${projectTitle}.`;
    }
    if (countEl) {
      if (hasVideos && currentImages.length === 0) {
        const num = currentVideos.length;
        countEl.textContent =
          lang === "ar"
            ? `${num} فيديو متوفر لهذا المشروع`
            : lang === "de"
              ? `${num} Video${num !== 1 ? "s" : ""} für dieses Projekt`
              : `${num} Video${num !== 1 ? "s" : ""} for this project`;
        if (statsIconEl) {
          statsIconEl.className = "fas fa-film";
        }
        if (hintEl) {
          hintEl.textContent =
            lang === "ar"
              ? "شاهد الفيديو في الأسفل"
              : lang === "de"
                ? "Video unten abspielen"
                : "Play the video below";
        }
      } else {
        const num = currentImages.length;
        countEl.textContent =
          lang === "ar"
            ? `${num} صور متوفرة لهذا المشروع`
            : lang === "de"
              ? `${num} Fotos für dieses Projekt`
              : `${num} Photos for this project`;
      }
    }

    // Render ONLY this project's images/videos into the grid
    if (gridEl) {
      gridEl.innerHTML = "";

      // Render image cards
      currentImages.forEach((img, idx) => {
        const card = document.createElement("article");
        card.className = "project-photo-card";
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute(
          "aria-label",
          `${getLocalizedText(img.title, lang)} - Click to enlarge preview`,
        );

        const imgTitle = getLocalizedText(img.title, lang);

        card.innerHTML = `
          <div class="project-photo-card__media">
            <img src="${img.src}" alt="${img.placeholderLabel || imgTitle}" loading="lazy" />
            <div class="project-photo-card__overlay">
              <span class="project-photo-card__zoom-icon">
                <i class="fas fa-expand-alt" aria-hidden="true"></i>
              </span>
            </div>
          </div>
        `;

        // Graceful SVG placeholder fallback if path doesn't exist
        const imgEl = card.querySelector("img");
        if (imgEl) {
          imgEl.onerror = function () {
            if (!this.dataset.svgFallback) {
              this.dataset.svgFallback = "true";
              this.src = createSvgPlaceholder(projectTitle, idx);
            }
          };
        }

        card.addEventListener("click", () => {
          openLightboxPreview(idx);
        });

        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightboxPreview(idx);
          }
        });

        gridEl.appendChild(card);
      });

      // Render video cards (full-width, no lightbox – video plays inline)
      currentVideos.forEach((vid, idx) => {
        const card = document.createElement("article");
        card.className = "project-photo-card project-video-card";
        card.style.cssText = "grid-column: 1 / -1; width: 100%;";

        card.innerHTML = `
          <div class="project-photo-card__media" style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:inherit;">
            <video
              src="${vid.src}"
              controls
              preload="metadata"
              style="position:absolute; top:0; left:0; width:100%; height:100%; object-fit:contain; background:#000; border-radius:inherit;"
              aria-label="${vid.title}"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        `;

        gridEl.appendChild(card);
      });
    }

    modalEl.classList.add("active");
    modalEl.setAttribute("aria-hidden", "false");

    // Prevent background page scrolling while modal is open
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Focus close button for keyboard accessibility
    const closeBtn = modalEl.querySelector(".project-gallery-modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeGalleryModal() {
    if (!modalEl) return;
    modalEl.classList.remove("active");
    modalEl.setAttribute("aria-hidden", "true");

    // Restore page scrolling
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    // Restore focus to opener element
    if (
      previousActiveElement &&
      typeof previousActiveElement.focus === "function"
    ) {
      previousActiveElement.focus();
    }
  }

  // 5. LIGHTBOX PREVIEW
  function openLightboxPreview(index) {
    if (!currentImages.length) return;
    currentImageIndex = (index + currentImages.length) % currentImages.length;

    renderLightboxContent();

    lightboxEl.classList.add("active");
    lightboxEl.setAttribute("aria-hidden", "false");

    const closeBtn = lightboxEl.querySelector(".project-lightbox__close");
    if (closeBtn) closeBtn.focus();
  }

  function showPhotoAt(newIndex) {
    if (!currentImages.length) return;
    currentImageIndex =
      (newIndex + currentImages.length) % currentImages.length;
    renderLightboxContent();
  }

  function renderLightboxContent() {
    const lang = getCurrentLang();
    const imgData = currentImages[currentImageIndex];
    if (!imgData) return;

    const projectTitle = currentGalleryData
      ? getLocalizedText(currentGalleryData.title, lang)
      : "Project Photo";
    const imgEl = document.getElementById("projectLightboxImg");
    const tagEl = document.getElementById("projectLightboxTag");
    const counterEl = document.getElementById("projectLightboxCounter");
    const titleEl = document.getElementById("projectLightboxTitle");
    const captionEl = document.getElementById("projectLightboxCaption");
    const noteEl = document.getElementById("projectLightboxNote");

    if (imgEl) {
      imgEl.src = imgData.src;
      imgEl.alt =
        imgData.placeholderLabel || getLocalizedText(imgData.title, lang);
      imgEl.onerror = function () {
        if (!this.dataset.svgFallback) {
          this.dataset.svgFallback = "true";
          this.src = createSvgPlaceholder(projectTitle, currentImageIndex);
        }
      };
    }
    if (tagEl)
      tagEl.textContent = imgData.tag || `Photo ${currentImageIndex + 1}`;
    if (counterEl) {
      counterEl.textContent = `${currentImageIndex + 1} / ${currentImages.length}`;
    }
    if (titleEl) titleEl.textContent = getLocalizedText(imgData.title, lang);
    if (captionEl)
      captionEl.textContent = getLocalizedText(imgData.caption, lang);
    if (noteEl) {
      noteEl.innerHTML = `<i class="fas fa-tag"></i> <span>${imgData.placeholderLabel}</span>`;
    }
  }

  function closeLightboxPreview() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove("active");
    lightboxEl.setAttribute("aria-hidden", "true");

    if (modalEl && modalEl.classList.contains("active")) {
      const closeBtn = modalEl.querySelector(".project-gallery-modal__close");
      if (closeBtn) closeBtn.focus();
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      if (previousActiveElement) previousActiveElement.focus();
    }
  }

  // 6. ATTACH LISTENERS TO EXPLORE PROJECT GALLERY BUTTONS
  function initProjectGalleryButtons() {
    ensureModalExists();

    // Direct binding on all Explore Project Gallery buttons
    document
      .querySelectorAll(".btn-project-gallery, [data-project-gallery]")
      .forEach((btn) => {
        btn.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();

          const projectId =
            btn.getAttribute("data-project-gallery") ||
            "3d-procedural-environment";
          openGalleryModal(projectId);
        };
      });

    // Document-level event delegation ensures clicks are always captured
    document.addEventListener("click", function (e) {
      const btn =
        e.target && e.target.closest
          ? e.target.closest(".btn-project-gallery, [data-project-gallery]")
          : null;
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        const projectId =
          btn.getAttribute("data-project-gallery") ||
          "3d-procedural-environment";
        openGalleryModal(projectId);
      }
    });
  }

  // Expose triggers
  window.openTeamXProjectGallery = openGalleryModal;
  window.closeTeamXProjectGallery = closeGalleryModal;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProjectGalleryButtons);
  } else {
    initProjectGalleryButtons();
  }
})();
