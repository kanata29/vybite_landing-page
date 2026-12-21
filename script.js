/* =====================================================
   VYBITE — Pure JavaScript (Zero Build Required)
   Handles: EN/ID language toggle, interactive phone
   preview, save/bookmark state, modals, mobile menu,
   navbar scroll state, and scroll reveal animations.
   ===================================================== */

(function () {
  'use strict';

  var LANG_STORAGE_KEY = 'vybite-lang';

  var IMAGES = {
    burger: './images/burger.jpg',
    ramen: './images/ramen.jpg',
    coffee: './images/coffee.jpg',
    snacks: './images/snacks.jpg',
    croffle: './images/croffle.jpg',
    friends: './images/friends.jpg',
  };

  var ICONS = {
    clock:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    compass:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    wallet:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/></svg>',
    message:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    sparkleOrange:
      '<svg width="16" height="16" viewBox="0 0 32 32" fill="#FF8A3D" aria-hidden="true" style="flex-shrink:0"><path d="M16 1C17.2 9.5 22.5 14.8 31 16C22.5 17.2 17.2 22.5 16 31C14.8 22.5 9.5 17.2 1 16C9.5 14.8 14.8 9.5 16 1Z"/></svg>',
    star:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="#FFD43B" stroke="#252525" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starSm:
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="#FFD43B" stroke="#252525" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starLg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD43B" stroke="#252525" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    check:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    curlyArrow:
      '<svg class="curly-arrow" viewBox="0 0 92 64" fill="none" aria-hidden="true"><path d="M6 12C22 40 52 50 82 36" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="6 6"/><path d="M70 28L85 35L76 50" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    pin:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF8A3D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clockSm:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF8A3D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    tag:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E87122" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-top:2px;flex-shrink:0"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  };

  function heartIcon(filled) {
    return filled
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FF8A3D" stroke="#FF8A3D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#252525" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  }

  /* =====================================================
     CONTENT DATA (ENGLISH & INDONESIAN)
     ===================================================== */
  var SITE_COPY = {
    en: {
      nav: {
        links: ['Home', 'Explore', 'Features', 'How It Works', 'About Us'],
        cta: 'Get Started',
        openMenuAria: 'Open navigation menu',
        closeMenuAria: 'Close navigation menu',
        langToggleAria: 'Switch language',
      },
      hero: {
        tagline: 'Find Your Next Craving!',
        titleBefore: 'Your Next Favorite',
        titleHighlight: 'Bite',
        titleAfter: 'Is Just One Click Away!',
        subtitle:
          'Stop scrolling endlessly just to decide what to eat. Discover exciting food spots, explore hidden gems, and find your next craving with Vybite!',
        primaryCta: 'Explore Vybite',
        secondaryCta: 'Discover More',
        metaLine: 'Hidden gems · Budget-friendly picks · Honest reviews · Community deals',
      },
      phone: {
        nearby: 'Nearby picks',
        searchPlaceholder: 'Find burgers, ramen, cafes...',
        tabs: [
          {key: 'All', label: 'All'},
          {key: 'Burgers', label: 'Burgers'},
          {key: 'Noodles', label: 'Noodles'},
          {key: 'Cafe', label: 'Cafe'},
          {key: 'Dessert', label: 'Dessert'},
        ],
        dealPrefix: 'Deal',
        viewSpot: 'View Spot Details',
        stickerSmash: 'Smash Picks',
        stickerCafe: 'Cafe Vibes',
        stickerDealsTitle: 'Sweet Deals',
        stickerDealsSub: 'Up to 20% off',
        saveAria: 'Save',
        removeSaveAria: 'Remove from saved',
      },
      ticker: [
        'Find Your Next Craving',
        'Smash Burgers',
        'Spicy Ramen',
        'Hidden Cafes',
        'Street Food Bites',
        'Sweet Desserts',
        'Budget Friendly Picks',
        'Honest Reviews',
      ],
      problem: {
        kicker: 'The everyday hunger struggle',
        headline: "Still Don't Know What to Eat?",
        sideNote:
          "Finding something genuinely tasty shouldn't feel like a full-time research project every lunch break.",
        items: [
          {
            number: '01',
            title: 'Endless Deciding',
            description:
              'You spend 30 minutes scrolling menus with friends only to end up eating at the exact same place again.',
            mood: 'Decision fatigue',
            cardClass: 'problem-card--white',
            icon: 'clock',
          },
          {
            number: '02',
            title: 'Hidden Gems Stay Hidden',
            description:
              'The best street carts, cozy cafes, and neighborhood kitchens rarely show up in generic search results.',
            mood: 'Hard to uncover',
            cardClass: 'problem-card--cream problem-card--offset',
            icon: 'compass',
          },
          {
            number: '03',
            title: 'Budget Guesswork',
            description:
              'Finding genuinely tasty spots that actually match what you want to spend today takes way too much digging.',
            mood: 'Wallet mismatch',
            cardClass: 'problem-card--white',
            icon: 'wallet',
          },
          {
            number: '04',
            title: 'Scattered Reviews',
            description:
              'Jumping between three apps, outdated menus, and noisy comment threads makes picking one bite exhausting.',
            mood: 'Too many tabs',
            cardClass: 'problem-card--peach problem-card--offset',
            icon: 'message',
          },
        ],
      },
      solution: {
        kicker: 'Introducing Vybite',
        titleBefore: 'Meet Vybite.',
        titleHighlight: 'Your Culinary',
        titleAfter: 'Discovery Buddy!',
        description:
          'Vybite makes discovering food easier, more exciting, and more personalized. Everything you need to explore your next culinary adventure, all in one place.',
        ctaPrimary: 'Try Vybite Now',
        ctaSecondary: 'See All Features',
        pillars: [
          {
            title: 'Matched to your craving',
            detail: 'Stop guessing and jump straight to food spots that fit your taste and mood today.',
          },
          {
            title: 'Friendly for every budget',
            detail: 'From quick street snacks to weekend hangouts, see what fits before you head out.',
          },
          {
            title: 'One place for everything',
            detail: 'Local spots, real reviews, and tasty deals gathered together without switching apps.',
          },
        ],
      },
      features: {
        kicker: 'Built for curious eaters',
        headline: 'Everything You Need, One Delicious Platform.',
        sideNote:
          'Six simple tools designed to help you spend less time deciding and more time enjoying great food.',
        moodLabel: 'Mood match',
        moodValue: 'Spicy & Cozy',
        budgetLabel: 'Budget target',
        budgetValue: 'Under $8',
        distanceLabel: 'Distance',
        distanceValue: 'Within 1 km',
        reviewQuote:
          '“Crispy edges, friendly prices, and way easier to find thanks to quick honest reviews.”',
        items: [
          {
            id: 'smart-discovery',
            index: '01',
            title: 'Smart Food Discovery',
            description:
              'Cut through the noise and discover food options matched to what you are craving right now.',
            highlight: 'Craving-first search',
            image: IMAGES.burger,
            imageAlt: 'Crispy smash burger discovery preview',
            spanClass: 'span-7',
            tone: 'yellow',
          },
          {
            id: 'personalized-recs',
            index: '02',
            title: 'Personalized Recommendations',
            description:
              'Get tailored spot picks that align with your taste preferences, mood, and everyday budget.',
            highlight: 'Taste & budget fit',
            spanClass: 'span-5',
            tone: 'charcoal',
          },
          {
            id: 'reviews-ratings',
            index: '03',
            title: 'Food Reviews & Ratings',
            description:
              'Read honest, bite-sized reviews and community ratings so you can choose with confidence.',
            highlight: 'Trusted food voices',
            spanClass: 'span-4',
            tone: 'white',
          },
          {
            id: 'explore-spots',
            index: '04',
            title: 'Explore Culinary Spots',
            description:
              'Browse local eateries, late-night street snacks, cozy cafes, and tucked-away neighborhood gems.',
            highlight: 'Local gems in one view',
            image: IMAGES.ramen,
            imageAlt: 'Steaming ramen bowl from local culinary spot',
            spanClass: 'span-8',
            tone: 'cream',
          },
          {
            id: 'exclusive-deals',
            index: '05',
            title: 'Exclusive Food Deals',
            description:
              'Catch student-friendly bundles, happy-hour treats, and limited promos to make every outing go further.',
            highlight: 'Save on every craving',
            image: IMAGES.snacks,
            imageAlt: 'Loaded fries and glazed street food bites bundle',
            spanClass: 'span-6',
            tone: 'orange',
          },
          {
            id: 'community-sharing',
            index: '06',
            title: 'Community & Food Sharing',
            description:
              'Share your favorite plates, swap hidden-gem tips, and get inspired by fellow food explorers.',
            highlight: 'Built by food lovers',
            image: IMAGES.croffle,
            imageAlt: 'Mango honey croffle dessert shared by community',
            spanClass: 'span-6',
            tone: 'white',
          },
        ],
      },
      howItWorks: {
        kicker: 'Simple as three bites',
        headline: 'Discover. Choose. Enjoy!',
        subtitle: 'No complicated checklists or endless scrolling. Pick a craving and head out.',
        stepPrefix: 'Step',
        steps: [
          {
            step: '01',
            title: 'Explore',
            description:
              'Browse a vibrant mix of local eateries, street snacks, cafes, and desserts all curated inside Vybite.',
            badgeClass: 'step-badge--yellow',
            image: IMAGES.snacks,
            imageAlt: 'Street food snacks ready to explore',
          },
          {
            step: '02',
            title: 'Find Your Match',
            description:
              'Dial in recommendations that fit your exact mood, neighborhood distance, and spending comfort zone.',
            badgeClass: 'step-badge--orange',
            image: IMAGES.coffee,
            imageAlt: 'Iced coffee and croissant cafe match',
          },
          {
            step: '03',
            title: 'Enjoy Your Bite',
            description:
              'Head straight to your new favorite spot, savor every bite, and share your review with the community.',
            badgeClass: 'step-badge--dark',
            image: IMAGES.croffle,
            imageAlt: 'Delicious mango croffle dessert to enjoy',
          },
        ],
      },
      why: {
        kicker: 'Why Vybite?',
        headline: 'More Than Just Finding Food.',
        imageAlt: 'Young friends smiling and sharing burgers, fries, and iced lattes at a sunlit cafe',
        imageCaptionTitle: "Good food hits different when it's easy to find.",
        imageCaptionSub: 'Built for curious eaters, friend hangouts, and spontaneous cravings.',
        cta: 'Start Your Food Hunt',
        points: [
          {
            title: 'Practical and effortless to use',
            detail: 'Clean, snappy flows that take you from "I am hungry" to a great table in seconds.',
          },
          {
            title: 'More relevant recommendations',
            detail: 'Suggestions focus on what you actually like and can afford — not random sponsored clutter.',
          },
          {
            title: 'Uncover new culinary spots',
            detail: 'Step outside your usual rotation and find local favorites right around the corner.',
          },
          {
            title: 'All culinary info in one platform',
            detail: 'Menus, price vibes, honest reviews, and promo highlights live together in one tidy place.',
          },
          {
            title: 'Makes food exploration more fun',
            detail: 'Turn everyday lunches and weekend hangouts into exciting discoveries worth sharing.',
          },
        ],
      },
      cta: {
        kicker: 'Find Your Next Craving!',
        headline: 'Ready to Find Your Next Craving?',
        subtitle: "Your next delicious discovery is waiting. Let's explore it together!",
        primaryBtn: 'Get Started with Vybite',
        secondaryBtn: 'Visit vybite.click',
      },
      footer: {
        tagline: 'Find Your Next Craving!',
        description:
          'Digital culinary discovery helping you uncover exciting food spots, hidden gems, and budget-friendly bites.',
        exploreHeading: 'Explore',
        connectHeading: 'Connect',
        email: 'example@vybite.click',
        location: 'Universitas Dian Nuswantoro',
        copyright: '© 2026 Vybite. All rights reserved.',
      },
      getStartedModal: {
        closeAria: 'Close modal',
        title: 'Get Started with Vybite',
        subtitle:
          'Tell us what you love eating and join early explorers discovering fresh local food spots.',
        nameLabel: 'First name',
        namePlaceholder: 'e.g. Alex',
        emailLabel: 'Email address',
        emailPlaceholder: 'you@example.com',
        vibeLabel: 'Pick your go-to cravings',
        vibes: ['Street Food', 'Burgers', 'Noodles', 'Cafes & Coffee', 'Desserts'],
        errorName: 'Please enter your first name so we know who to greet.',
        errorEmail: 'Please enter a valid email address.',
        submitBtn: 'Start Exploring',
        visitPrototype: 'Visit vybite.click prototype',
        successTitle: 'You are on the list,',
        successPrefix: 'We saved your taste vibe (',
        successMiddle: ') for ',
        successSuffix: '. Time to discover your next favorite bite!',
        openPrototypeBtn: 'Open Vybite Prototype',
        backBtn: 'Back to landing page',
      },
      spotModal: {
        closeAria: 'Close spot details',
        reviewsLabel: 'reviews',
        avgLabel: 'Avg.',
        perPerson: '/ person',
        dealHeading: 'Exclusive Deal',
        tipPrefix: 'Community tip from',
        saveSpot: 'Save Spot',
        savedSpot: 'Saved Spot',
        tryBtn: 'Try on Vybite',
      },
      spots: [
        {
          id: 'golden-smash',
          name: 'Golden Grill Smash',
          categoryKey: 'Burgers',
          categoryLabel: 'Burgers',
          area: 'Central District',
          priceLabel: '$9',
          rating: 4.8,
          reviewCount: 214,
          distance: '0.6 km',
          image: IMAGES.burger,
          imageAlt: 'Double smash burger with melted cheddar and toasted brioche bun',
          shortNote: 'Crispy-edged double smash patties with caramelized onions on warm sesame brioche.',
          dealText: '15% off combo meal on weekday afternoons',
          communityTip: 'Ask for extra house pickle sauce on the side — total game changer.',
          authorName: 'Dina K.',
          hours: '11:00 AM – 10:30 PM',
        },
        {
          id: 'broth-corner',
          name: 'Chili Broth Corner',
          categoryKey: 'Noodles',
          categoryLabel: 'Noodles',
          area: 'Campus Strip',
          priceLabel: '$6',
          rating: 4.9,
          reviewCount: 342,
          distance: '0.4 km',
          image: IMAGES.ramen,
          imageAlt: 'Rich golden spicy ramen bowl with soft-boiled egg and scallions',
          shortNote: 'Rich golden broth with jammy soft-boiled egg, springy noodles, and aromatic chili oil.',
          dealText: 'Free iced barley tea with any large bowl',
          communityTip: 'Late-evening spot right behind the bookstore. Arrive before 7 PM for quick seats.',
          authorName: 'Raka P.',
          hours: '12:00 PM – 11:00 PM',
        },
        {
          id: 'sunny-roast',
          name: 'Sunny Drip Cafe',
          categoryKey: 'Cafe',
          categoryLabel: 'Cafe',
          area: 'Art Quarter',
          priceLabel: '$5',
          rating: 4.7,
          reviewCount: 186,
          distance: '0.9 km',
          image: IMAGES.coffee,
          imageAlt: 'Iced caramel latte beside a flaky golden butter croissant',
          shortNote: 'Creamy iced caramel oat lattes paired with warm flaky croissants and sunlit study tables.',
          dealText: 'Buy 1 latte, get a croissant at half price before noon',
          communityTip: 'Bright window seats with outlets on the second floor make it great for group hangouts.',
          authorName: 'Nadia M.',
          hours: '8:00 AM – 9:00 PM',
        },
        {
          id: 'crunch-alley',
          name: 'Crunch Alley Bites',
          categoryKey: 'Street Food',
          categoryLabel: 'Street Food',
          area: 'Night Market Lane',
          priceLabel: '$4',
          rating: 4.8,
          reviewCount: 419,
          distance: '0.3 km',
          image: IMAGES.snacks,
          imageAlt: 'Golden seasoned fries and crunchy glazed chicken bites with spicy mayo',
          shortNote: 'Double-fried seasoned fries and crunchy glazed chicken bites with zesty spicy mayo.',
          dealText: 'Shareable snack box bundle for two',
          communityTip: 'Order the sweet-spicy glaze mixed with extra sesame and share fries with friends.',
          authorName: 'Bima S.',
          hours: '4:00 PM – 12:00 AM',
        },
        {
          id: 'honey-croffle',
          name: 'Zest & Croffle Bar',
          categoryKey: 'Dessert',
          categoryLabel: 'Dessert',
          area: 'Riverside Walk',
          priceLabel: '$12',
          rating: 4.9,
          reviewCount: 158,
          distance: '1.1 km',
          image: IMAGES.croffle,
          imageAlt: 'Caramelized croffle waffles topped with fresh mango slices and honey drizzle',
          shortNote: 'Caramelized golden croffles layered with whipped vanilla cream, ripe mango, and wild honey.',
          dealText: 'Free topping upgrade on Friday evenings',
          communityTip: 'The mango honey croffle stays crispy even after takeout — ideal for park picnics.',
          authorName: 'Tara L.',
          hours: '10:30 AM – 9:30 PM',
        },
      ],
    },
    id: {
      nav: {
        links: ['Beranda', 'Jelajahi', 'Fitur', 'Cara Kerja', 'Tentang Kami'],
        cta: 'Mulai Sekarang',
        openMenuAria: 'Buka menu navigasi',
        closeMenuAria: 'Tutup menu navigasi',
        langToggleAria: 'Ganti bahasa',
      },
      hero: {
        tagline: 'Find Your Next Craving!',
        titleBefore: 'Kuliner Favorit',
        titleHighlight: 'Berikutnya',
        titleAfter: 'Cuma Sekali Klik!',
        subtitle:
          'Berhenti scroll tanpa ujung cuma buat mikir mau makan apa. Temukan tempat makan seru, jelajahi hidden gems, dan ikuti craving-mu bareng Vybite!',
        primaryCta: 'Jelajahi Vybite',
        secondaryCta: 'Pelajari Fitur',
        metaLine: 'Hidden gems · Ramah budget · Review jujur · Promo komunitas',
      },
      phone: {
        nearby: 'Rekomendasi terdekat',
        searchPlaceholder: 'Cari burger, ramen, kafe...',
        tabs: [
          {key: 'All', label: 'Semua'},
          {key: 'Burgers', label: 'Burger'},
          {key: 'Noodles', label: 'Mie'},
          {key: 'Cafe', label: 'Kafe'},
          {key: 'Dessert', label: 'Dessert'},
        ],
        dealPrefix: 'Promo',
        viewSpot: 'Lihat Detail Tempat',
        stickerSmash: 'Menu Hits',
        stickerCafe: 'Vibe Kafe',
        stickerDealsTitle: 'Promo Seru',
        stickerDealsSub: 'Hemat s.d. 20%',
        saveAria: 'Simpan',
        removeSaveAria: 'Hapus dari tersimpan',
      },
      ticker: [
        'Find Your Next Craving',
        'Smash Burger',
        'Ramen Pedas',
        'Kafe Hidden Gem',
        'Jajanan Kekinian',
        'Dessert Manis',
        'Pilihan Ramah Budget',
        'Review Jujur',
      ],
      problem: {
        kicker: 'Drama lapar tiap hari',
        headline: 'Masih Bingung Mau Makan Apa?',
        sideNote:
          'Cari tempat makan yang benar-benar enak seharusnya nggak seribet riset tugas kuliah setiap jam makan siang.',
        items: [
          {
            number: '01',
            title: 'Bingung Menentukan Pilihan',
            description:
              'Sudah scroll menu 30 menit bareng teman, ujung-ujungnya malah makan di tempat yang itu-itu lagi.',
            mood: 'Capek milih',
            cardClass: 'problem-card--white',
            icon: 'clock',
          },
          {
            number: '02',
            title: 'Hidden Gems Sulit Ditemukan',
            description:
              'Jajanan kaki lima terbaik, kafe nyaman, dan kedai lokal seru jarang muncul di hasil pencarian biasa.',
            mood: 'Susah ketemu',
            cardClass: 'problem-card--cream problem-card--offset',
            icon: 'compass',
          },
          {
            number: '03',
            title: 'Tebak-Tebakan Budget',
            description:
              'Mencari makanan enak yang pas dengan isi dompet hari ini butuh waktu lama kalau harus cek satu per satu.',
            mood: 'Budget kurang pas',
            cardClass: 'problem-card--white',
            icon: 'wallet',
          },
          {
            number: '04',
            title: 'Review & Info Terpencar',
            description:
              'Harus pindah-pindah banyak aplikasi, menu yang belum update, dan komentar berantakan bikin makin bingung.',
            mood: 'Terlalu banyak tab',
            cardClass: 'problem-card--peach problem-card--offset',
            icon: 'message',
          },
        ],
      },
      solution: {
        kicker: 'Kenalan sama Vybite',
        titleBefore: 'Kenalan dengan Vybite.',
        titleHighlight: 'Teman Eksplorasi',
        titleAfter: 'Kuliner Kamu!',
        description:
          'Vybite membuat pengalaman mencari makan jadi lebih mudah, seru, dan personal. Semua yang kamu butuhin buat petualangan kuliner berikutnya ada di satu tempat.',
        ctaPrimary: 'Coba Vybite Sekarang',
        ctaSecondary: 'Lihat Semua Fitur',
        pillars: [
          {
            title: 'Sesuai selera & mood',
            detail: 'Nggak perlu menebak lagi—langsung temukan makanan yang cocok sama craving kamu hari ini.',
          },
          {
            title: 'Pas di setiap budget',
            detail: 'Mulai dari jajanan hemat sampai nongkrong akhir pekan, cek kisaran harga sebelum berangkat.',
          },
          {
            title: 'Semua info di satu tempat',
            detail: 'Rekomendasi lokal, ulasan jujur, dan promo seru terkumpul rapi tanpa pindah-pindah aplikasi.',
          },
        ],
      },
      features: {
        kicker: 'Dibuat buat pencinta kuliner',
        headline: 'Semua yang Kamu Butuhin, Dalam Satu Platform Lezat.',
        sideNote:
          'Enam fitur simpel supaya waktu kamu habis buat menikmati makanan enak, bukan bingung memilih.',
        moodLabel: 'Cocok mood',
        moodValue: 'Pedas & Hangat',
        budgetLabel: 'Target budget',
        budgetValue: 'Di bawah Rp50rb',
        distanceLabel: 'Jarak',
        distanceValue: 'Kurang dari 1 km',
        reviewQuote:
          '“Crispy di luar, harga bersahabat, dan gampang banget ditemuin berkat review jujur dari pengguna lain.”',
        items: [
          {
            id: 'smart-discovery',
            index: '01',
            title: 'Smart Food Discovery',
            description:
              'Temukan berbagai pilihan kuliner yang sesuai dengan preferensi dan craving kamu saat ini.',
            highlight: 'Pencarian sesuai selera',
            image: IMAGES.burger,
            imageAlt: 'Preview penemuan smash burger renyah',
            spanClass: 'span-7',
            tone: 'yellow',
          },
          {
            id: 'personalized-recs',
            index: '02',
            title: 'Personalized Recommendations',
            description:
              'Dapatkan rekomendasi tempat makan yang relevan dengan selera, suasana hati, dan budget harianmu.',
            highlight: 'Pas selera & budget',
            spanClass: 'span-5',
            tone: 'charcoal',
          },
          {
            id: 'reviews-ratings',
            index: '03',
            title: 'Food Reviews & Ratings',
            description:
              'Lihat ulasan jujur dan rating komunitas untuk membantumu menentukan pilihan dengan yakin.',
            highlight: 'Suara foodie terpercaya',
            spanClass: 'span-4',
            tone: 'white',
          },
          {
            id: 'explore-spots',
            index: '04',
            title: 'Explore Culinary Spots',
            description:
              'Jelajahi berbagai tempat makan lokal, jajanan malam, kafe cozy, dan hidden gems di sekitarmu.',
            highlight: 'Hidden gems dalam satu tampilan',
            image: IMAGES.ramen,
            imageAlt: 'Semangkuk ramen hangat dari kedai lokal',
            spanClass: 'span-8',
            tone: 'cream',
          },
          {
            id: 'exclusive-deals',
            index: '05',
            title: 'Exclusive Food Deals',
            description:
              'Temukan promo, paket hemat mahasiswa, dan penawaran menarik biar pengalaman kulineran makin untung.',
            highlight: 'Makin hemat tiap jajan',
            image: IMAGES.snacks,
            imageAlt: 'Paket kentang goreng dan ayam renyah saus pedas',
            spanClass: 'span-6',
            tone: 'orange',
          },
          {
            id: 'community-sharing',
            index: '06',
            title: 'Community & Food Sharing',
            description:
              'Bagikan pengalaman kuliner favoritmu, tukar tips tempat hidden gem, dan cari inspirasi dari pengguna lain.',
            highlight: 'Tumbuh bareng komunitas',
            image: IMAGES.croffle,
            imageAlt: 'Dessert croffle mangga madu dari komunitas',
            spanClass: 'span-6',
            tone: 'white',
          },
        ],
      },
      howItWorks: {
        kicker: 'Semudah tiga langkah',
        headline: 'Discover. Choose. Enjoy!',
        subtitle: 'Nggak pakai ribet atau scroll tanpa arah. Pilih craving-mu dan langsung berangkat.',
        stepPrefix: 'Langkah',
        steps: [
          {
            step: '01',
            title: 'Explore',
            description:
              'Jelajahi berbagai pilihan kuliner lokal, jajanan seru, kafe, dan dessert yang ada di Vybite.',
            badgeClass: 'step-badge--yellow',
            image: IMAGES.snacks,
            imageAlt: 'Jajanan street food siap dijelajahi',
          },
          {
            step: '02',
            title: 'Find Your Match',
            description:
              'Temukan rekomendasi yang paling pas dengan selera, lokasi terdekat, dan budget kamu.',
            badgeClass: 'step-badge--orange',
            image: IMAGES.coffee,
            imageAlt: 'Es kopi susu dan croissant kafe favorit',
          },
          {
            step: '03',
            title: 'Enjoy Your Bite',
            description:
              'Pilih tempat favoritmu, nikmati pengalaman kuliner seru, dan bagikan review-mu ke komunitas!',
            badgeClass: 'step-badge--dark',
            image: IMAGES.croffle,
            imageAlt: 'Dessert croffle mangga lezat siap dinikmati',
          },
        ],
      },
      why: {
        kicker: 'Kenapa Vybite?',
        headline: 'Lebih Dari Sekadar Cari Tempat Makan.',
        imageAlt: 'Sekelompok anak muda tersenyum berbagi burger, kentang, dan es kopi di kafe cerah',
        imageCaptionTitle: 'Makanan enak terasa makin seru kalau gampang ditemuin.',
        imageCaptionSub: 'Dirancang untuk petualang rasa, agenda nongkrong, dan craving spontan.',
        cta: 'Mulai Berburu Kuliner',
        points: [
          {
            title: 'Praktis dan mudah digunakan',
            detail: 'Alur simpel dan cepat dari “laper nih” sampai ketemu tempat makan dalam hitungan detik.',
          },
          {
            title: 'Rekomendasi yang lebih relevan',
            detail: 'Fokus pada makanan yang benar-benar kamu suka dan sesuai kantong, bukan iklan acak.',
          },
          {
            title: 'Membantu menemukan tempat kuliner baru',
            detail: 'Keluar dari daftar makan yang itu-itu saja dan temukan favorit baru di dekatmu.',
          },
          {
            title: 'Informasi kuliner dalam satu platform',
            detail: 'Info menu, kisaran harga, ulasan jujur, dan highlight promo rapi dalam satu tempat.',
          },
          {
            title: 'Membuat eksplorasi kuliner lebih menyenangkan',
            detail: 'Ubah makan siang biasa atau hangout akhir pekan jadi pengalaman seru yang layak dibagikan.',
          },
        ],
      },
      cta: {
        kicker: 'Find Your Next Craving!',
        headline: 'Siap Menemukan Craving Berikutnya?',
        subtitle: 'Penemuan kuliner lezat berikutnya sudah menunggu. Yuk jelajahi bareng!',
        primaryBtn: 'Mulai Bareng Vybite',
        secondaryBtn: 'Kunjungi vybite.click',
      },
      footer: {
        tagline: 'Find Your Next Craving!',
        description:
          'Platform digital discovery kuliner yang membantumu menemukan tempat makan seru, hidden gems, dan jajanan ramah budget.',
        exploreHeading: 'Jelajahi',
        connectHeading: 'Hubungi Kami',
        email: 'example@vybite.click',
        location: 'Universitas Dian Nuswantoro',
        copyright: '© 2026 Vybite. Hak cipta dilindungi.',
      },
      getStartedModal: {
        closeAria: 'Tutup jendela',
        title: 'Mulai Bareng Vybite',
        subtitle:
          'Ceritakan makanan favoritmu dan jadilah bagian dari penjelajah awal kuliner seru di sekitarmu.',
        nameLabel: 'Nama panggilan',
        namePlaceholder: 'contoh: Raka',
        emailLabel: 'Alamat email',
        emailPlaceholder: 'kamu@contoh.com',
        vibeLabel: 'Pilih craving andalanmu',
        vibes: ['Jajanan', 'Burger', 'Mie & Ramen', 'Kafe & Kopi', 'Dessert'],
        errorName: 'Isi nama panggilanmu dulu ya.',
        errorEmail: 'Masukkan alamat email yang valid ya.',
        submitBtn: 'Mulai Jelajah',
        visitPrototype: 'Kunjungi prototipe vybite.click',
        successTitle: 'Kamu sudah terdaftar,',
        successPrefix: 'Preferensi seleramu (',
        successMiddle: ') sudah kami catat untuk ',
        successSuffix: '. Waktunya menemukan kuliner favorit berikutnya!',
        openPrototypeBtn: 'Buka Prototipe Vybite',
        backBtn: 'Kembali ke halaman utama',
      },
      spotModal: {
        closeAria: 'Tutup detail tempat',
        reviewsLabel: 'ulasan',
        avgLabel: 'Rata-rata',
        perPerson: '/ orang',
        dealHeading: 'Promo Eksklusif',
        tipPrefix: 'Tips komunitas dari',
        saveSpot: 'Simpan Tempat',
        savedSpot: 'Tersimpan',
        tryBtn: 'Coba di Vybite',
      },
      spots: [
        {
          id: 'golden-smash',
          name: 'Golden Grill Smash',
          categoryKey: 'Burgers',
          categoryLabel: 'Burger',
          area: 'Pusat Kota',
          priceLabel: 'Rp45rb',
          rating: 4.8,
          reviewCount: 214,
          distance: '0.6 km',
          image: IMAGES.burger,
          imageAlt: 'Double smash burger dengan keju cheddar lumer dan roti brioche panggang',
          shortNote: 'Patty smash ganda yang renyah di pinggir dengan bawang karamel di dalam roti brioche hangat.',
          dealText: 'Diskon 15% paket combo setiap sore hari kerja',
          communityTip: 'Minta tambahan saus acar racikan rumah di samping—bikin nagih banget.',
          authorName: 'Dina K.',
          hours: '11:00 – 22:30 WIB',
        },
        {
          id: 'broth-corner',
          name: 'Chili Broth Corner',
          categoryKey: 'Noodles',
          categoryLabel: 'Mie',
          area: 'Area Kampus',
          priceLabel: 'Rp28rb',
          rating: 4.9,
          reviewCount: 342,
          distance: '0.4 km',
          image: IMAGES.ramen,
          imageAlt: 'Semangkuk ramen pedas keemasan dengan telur setengah matang dan daun bawang',
          shortNote: 'Kuah kaldu gurih kaya rasa dengan telur setengah matang, mie kenyal, dan chili oil wangi.',
          dealText: 'Gratis es teh barley untuk setiap pembelian porsi besar',
          communityTip: 'Tempat makan malam tepat di belakang toko buku. Datang sebelum jam 7 biar cepat dapat kursi.',
          authorName: 'Raka P.',
          hours: '12:00 – 23:00 WIB',
        },
        {
          id: 'sunny-roast',
          name: 'Sunny Drip Cafe',
          categoryKey: 'Cafe',
          categoryLabel: 'Kafe',
          area: 'Kawasan Kreatif',
          priceLabel: 'Rp30rb',
          rating: 4.7,
          reviewCount: 186,
          distance: '0.9 km',
          image: IMAGES.coffee,
          imageAlt: 'Es caramel latte di samping croissant mentega keemasan',
          shortNote: 'Es caramel oat latte creamy dipadukan dengan croissant hangat renyah di meja dekat jendela cerah.',
          dealText: 'Beli 1 latte, croissant setengah harga sebelum jam 12 siang',
          communityTip: 'Kursi dekat jendela lantai dua ada colokan—enak buat nugas atau ngobrol bareng teman.',
          authorName: 'Nadia M.',
          hours: '08:00 – 21:00 WIB',
        },
        {
          id: 'crunch-alley',
          name: 'Crunch Alley Bites',
          categoryKey: 'Street Food',
          categoryLabel: 'Jajanan',
          area: 'Gang Kuliner Malam',
          priceLabel: 'Rp22rb',
          rating: 4.8,
          reviewCount: 419,
          distance: '0.3 km',
          image: IMAGES.snacks,
          imageAlt: 'Kentang goreng berbumbu dan ayam renyah saus pedas',
          shortNote: 'Kentang goreng double-fried berbumbu dan potongan ayam renyah dengan saus spicy mayo gurih.',
          dealText: 'Paket sharing box hemat untuk berdua',
          communityTip: 'Pesan glaze manis-pedas pakai taburan wijen ekstra, cocok banget buat dibagi ramai-ramai.',
          authorName: 'Bima S.',
          hours: '16:00 – 00:00 WIB',
        },
        {
          id: 'honey-croffle',
          name: 'Zest & Croffle Bar',
          categoryKey: 'Dessert',
          categoryLabel: 'Dessert',
          area: 'Tepi Sungai',
          priceLabel: 'Rp38rb',
          rating: 4.9,
          reviewCount: 158,
          distance: '1.1 km',
          image: IMAGES.croffle,
          imageAlt: 'Croffle karamel dengan potongan mangga segar dan siraman madu',
          shortNote: 'Croffle karamel renyah bertumpuk krim vanila ringan, potongan mangga segar, dan madu alami.',
          dealText: 'Gratis upgrade topping setiap Jumat malam',
          communityTip: 'Croffle mangga madunya tetap renyah meski dibawa pulang—cocok buat piknik sore.',
          authorName: 'Tara L.',
          hours: '10:30 – 21:30 WIB',
        },
      ],
    },
  };

  /* =====================================================
     APP STATE
     ===================================================== */
  function loadLang() {
    try {
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'id' || saved === 'en' ? saved : 'en';
    } catch (_err) {
      return 'en';
    }
  }

  var state = {
    lang: loadLang(),
    phoneTab: 'All',
    savedIds: ['broth-corner'],
    selectedSpotId: null,
    selectedVibeIndices: [0],
    menuOpen: false,
  };

  /* =====================================================
     HELPERS
     ===================================================== */
  function getCopy() {
    return SITE_COPY[state.lang];
  }

  function getValueByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : '';
    }, obj);
  }

  function isSaved(id) {
    return state.savedIds.indexOf(id) !== -1;
  }

  function toggleSave(id) {
    if (isSaved(id)) {
      state.savedIds = state.savedIds.filter(function (item) {
        return item !== id;
      });
    } else {
      state.savedIds.push(id);
    }
    renderPhone();
    if (state.selectedSpotId === id) {
      renderSpotModal();
    }
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /* =====================================================
     RENDER FUNCTIONS
     ===================================================== */
  function renderStaticI18n() {
    var copy = getCopy();
    document.documentElement.lang = state.lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = getValueByPath(copy, key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // Update language toggle buttons
    var langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.setAttribute('aria-label', copy.nav.langToggleAria);
      langToggle.querySelectorAll('.lang-btn').forEach(function (btn) {
        var active = btn.getAttribute('data-lang') === state.lang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    // Update mobile menu aria-label
    var menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) {
      menuBtn.setAttribute('aria-label', state.menuOpen ? copy.nav.closeMenuAria : copy.nav.openMenuAria);
    }

    // Update Why Vybite image alt
    var whyImg = document.getElementById('why-img');
    if (whyImg) {
      whyImg.alt = copy.why.imageAlt;
    }

    // Update modal placeholders & close buttons
    var nameInput = document.getElementById('vy-name');
    var emailInput = document.getElementById('vy-email');
    if (nameInput) nameInput.placeholder = copy.getStartedModal.namePlaceholder;
    if (emailInput) emailInput.placeholder = copy.getStartedModal.emailPlaceholder;

    var gsClose = document.getElementById('get-started-close');
    if (gsClose) gsClose.setAttribute('aria-label', copy.getStartedModal.closeAria);
  }

  function renderTicker() {
    var track = document.getElementById('ticker-track');
    if (!track) return;
    var items = getCopy().ticker;
    var doubled = items.concat(items);
    track.innerHTML = doubled
      .map(function (label) {
        return (
          '<div class="ticker-item">' +
          '<span class="ticker-label">' + escapeHtml(label) + '</span>' +
          ICONS.sparkleOrange +
          '</div>'
        );
      })
      .join('');
  }

  function renderPhone() {
    var copy = getCopy();
    var countEl = document.getElementById('saved-count');
    if (countEl) countEl.textContent = String(state.savedIds.length);

    // Tabs
    var tabsEl = document.getElementById('phone-tabs');
    if (tabsEl) {
      tabsEl.innerHTML = copy.phone.tabs
        .map(function (tab) {
          var active = state.phoneTab === tab.key;
          return (
            '<button type="button" role="tab" aria-selected="' + active + '" ' +
            'class="phone-tab' + (active ? ' is-active' : '') + '" ' +
            'data-phone-tab="' + tab.key + '">' +
            escapeHtml(tab.label) +
            '</button>'
          );
        })
        .join('');
    }

    var filtered =
      state.phoneTab === 'All'
        ? copy.spots
        : copy.spots.filter(function (s) {
            return s.categoryKey === state.phoneTab;
          });

    var featured = filtered[0] || copy.spots[0];
    var secondary =
      state.phoneTab === 'All'
        ? copy.spots
            .filter(function (s) {
              return s.id !== featured.id;
            })
            .slice(0, 2)
        : filtered.slice(1, 3);

    var featuredSaved = isSaved(featured.id);
    var featuredEl = document.getElementById('phone-featured');
    if (featuredEl) {
      featuredEl.innerHTML =
        '<div class="phone-featured-media">' +
        '<img src="' + featured.image + '" alt="' + escapeHtml(featured.imageAlt) + '" class="img-cover" />' +
        '<button type="button" class="phone-heart-btn" data-toggle-save="' + featured.id + '" ' +
        'aria-label="' + escapeHtml((featuredSaved ? copy.phone.removeSaveAria : copy.phone.saveAria) + ': ' + featured.name) + '">' +
        heartIcon(featuredSaved) +
        '</button>' +
        '</div>' +
        '<div class="phone-featured-body">' +
        '<div class="phone-featured-row">' +
        '<h3 class="phone-featured-name">' + escapeHtml(featured.name) + '</h3>' +
        '<span class="rating-inline">' + ICONS.star + featured.rating + '</span>' +
        '</div>' +
        '<p class="phone-featured-meta">' + escapeHtml(featured.categoryLabel) + ' · ' + escapeHtml(featured.distance) + ' · ' + escapeHtml(featured.priceLabel) + '</p>' +
        '<p class="phone-featured-deal">' + escapeHtml(copy.phone.dealPrefix) + ': ' + escapeHtml(featured.dealText) + '</p>' +
        '<button type="button" class="phone-view-btn" data-open-spot="' + featured.id + '">' + escapeHtml(copy.phone.viewSpot) + '</button>' +
        '</div>';
    }

    var secondaryEl = document.getElementById('phone-secondary');
    if (secondaryEl) {
      secondaryEl.innerHTML = secondary
        .map(function (spot) {
          return (
            '<button type="button" class="phone-mini-card" data-open-spot="' + spot.id + '">' +
            '<div class="phone-mini-img"><img src="' + spot.image + '" alt="' + escapeHtml(spot.imageAlt) + '" class="img-cover" /></div>' +
            '<div class="phone-mini-text">' +
            '<p class="phone-mini-name">' + escapeHtml(spot.name) + '</p>' +
            '<p class="phone-mini-meta">' + escapeHtml(spot.area) + ' · ' + escapeHtml(spot.priceLabel) + '</p>' +
            '</div>' +
            '<span class="phone-mini-rating">' + ICONS.starSm + spot.rating + '</span>' +
            '</button>'
          );
        })
        .join('');
    }
  }

  function renderProblems() {
    var grid = document.getElementById('problem-grid');
    if (!grid) return;
    grid.innerHTML = getCopy().problem.items
      .map(function (item) {
        return (
          '<article class="problem-card vy-shadow-soft ' + item.cardClass + '">' +
          '<div>' +
          '<div class="problem-card-top">' +
          '<span class="problem-icon-box">' + ICONS[item.icon] + '</span>' +
          '<span class="problem-num">' + escapeHtml(item.number) + '</span>' +
          '</div>' +
          '<h3 class="problem-title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="problem-desc">' + escapeHtml(item.description) + '</p>' +
          '</div>' +
          '<p class="problem-mood">' + escapeHtml(item.mood) + '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderPillars() {
    var grid = document.getElementById('solution-pillars');
    if (!grid) return;
    grid.innerHTML = getCopy().solution.pillars
      .map(function (pillar, idx) {
        return (
          '<div class="pillar-item">' +
          '<span class="pillar-num">0' + (idx + 1) + '</span>' +
          '<h3 class="pillar-title">' + escapeHtml(pillar.title) + '</h3>' +
          '<p class="pillar-detail">' + escapeHtml(pillar.detail) + '</p>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderFeatures() {
    var grid = document.getElementById('features-grid');
    if (!grid) return;
    var f = getCopy().features;
    grid.innerHTML = f.items
      .map(function (item) {
        var isDark = item.tone === 'charcoal' || item.tone === 'orange';
        var bottomContent = '';

        if (item.image) {
          bottomContent =
            '<div class="feature-img-wrap">' +
            '<img src="' + item.image + '" alt="' + escapeHtml(item.imageAlt || item.title) + '" class="feature-img" loading="lazy" />' +
            '</div>';
        } else if (item.id === 'personalized-recs') {
          bottomContent =
            '<div class="feature-widget' + (isDark ? ' feature-widget--dark' : '') + '">' +
            '<div class="pref-rows">' +
            '<div class="pref-row"><span class="pref-label">' + escapeHtml(f.moodLabel) + '</span><span class="pref-value">' + escapeHtml(f.moodValue) + '</span></div>' +
            '<div class="pref-divider"></div>' +
            '<div class="pref-row"><span class="pref-label">' + escapeHtml(f.budgetLabel) + '</span><span class="pref-value">' + escapeHtml(f.budgetValue) + '</span></div>' +
            '<div class="pref-divider"></div>' +
            '<div class="pref-row"><span class="pref-label">' + escapeHtml(f.distanceLabel) + '</span><span class="pref-value">' + escapeHtml(f.distanceValue) + '</span></div>' +
            '</div>' +
            '</div>';
        } else {
          bottomContent =
            '<div class="feature-widget">' +
            '<div class="review-stars">' +
            ICONS.starLg + ICONS.starLg + ICONS.starLg + ICONS.starLg + ICONS.starLg +
            '<span class="review-score">4.9</span>' +
            '</div>' +
            '<p class="review-quote">' + escapeHtml(f.reviewQuote) + '</p>' +
            '</div>';
        }

        return (
          '<article class="feature-card vy-shadow-soft ' + item.spanClass + ' tone-' + item.tone + '">' +
          '<div class="' + (item.image ? 'feature-copy-limited' : '') + '">' +
          '<p class="feature-kicker' + (isDark ? ' feature-kicker--dark' : '') + '">' +
          escapeHtml(item.index) + ' · ' + escapeHtml(item.highlight) +
          '</p>' +
          '<h3 class="feature-title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="feature-desc' + (isDark ? ' feature-desc--dark' : '') + '">' +
          escapeHtml(item.description) +
          '</p>' +
          '</div>' +
          bottomContent +
          '</article>'
        );
      })
      .join('');
  }

  function renderHowItWorks() {
    var grid = document.getElementById('how-grid');
    if (!grid) return;
    var hw = getCopy().howItWorks;
    grid.innerHTML = hw.steps
      .map(function (item, idx) {
        return (
          '<div class="how-step-wrap">' +
          (idx < 2 ? ICONS.curlyArrow : '') +
          '<article class="how-card">' +
          '<div class="how-card-top">' +
          '<span class="step-badge ' + item.badgeClass + '">' + escapeHtml(item.step) + '</span>' +
          '<span class="step-label">' + escapeHtml(hw.stepPrefix) + ' ' + escapeHtml(item.step) + '</span>' +
          '</div>' +
          '<div class="how-img-wrap">' +
          '<img src="' + item.image + '" alt="' + escapeHtml(item.imageAlt) + '" class="img-cover" loading="lazy" />' +
          '</div>' +
          '<h3 class="how-title">' + escapeHtml(item.step) + ' — ' + escapeHtml(item.title) + '</h3>' +
          '<p class="how-desc">' + escapeHtml(item.description) + '</p>' +
          '</article>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderWhy() {
    var list = document.getElementById('why-list');
    if (!list) return;
    list.innerHTML = getCopy().why.points
      .map(function (point) {
        return (
          '<li class="why-item">' +
          '<span class="why-check">' + ICONS.check + '</span>' +
          '<div>' +
          '<h3 class="why-item-title">' + escapeHtml(point.title) + '</h3>' +
          '<p class="why-item-detail">' + escapeHtml(point.detail) + '</p>' +
          '</div>' +
          '</li>'
        );
      })
      .join('');
  }

  function renderVibeChips() {
    var wrap = document.getElementById('vibe-chips');
    if (!wrap) return;
    var vibes = getCopy().getStartedModal.vibes;
    wrap.innerHTML = vibes
      .map(function (label, idx) {
        var active = state.selectedVibeIndices.indexOf(idx) !== -1;
        return (
          '<button type="button" class="vibe-chip' + (active ? ' is-active' : '') + '" data-vibe-idx="' + idx + '">' +
          escapeHtml(label) +
          '</button>'
        );
      })
      .join('');
  }

  function renderSpotModal() {
    var modal = document.getElementById('spot-modal');
    var body = document.getElementById('spot-modal-body');
    if (!modal || !body) return;

    var copy = getCopy();
    var spot = copy.spots.find(function (s) {
      return s.id === state.selectedSpotId;
    });

    if (!spot) {
      modal.classList.add('hidden');
      return;
    }

    var saved = isSaved(spot.id);
    modal.classList.remove('hidden');

    body.innerHTML =
      '<div class="spot-hero">' +
      '<img src="' + spot.image + '" alt="' + escapeHtml(spot.imageAlt) + '" class="img-cover" />' +
      '<button type="button" class="modal-close-btn" data-close-spot aria-label="' + escapeHtml(copy.spotModal.closeAria) + '">' +
      ICONS.close +
      '</button>' +
      '</div>' +
      '<div class="spot-body">' +
      '<div class="spot-header">' +
      '<div>' +
      '<p class="spot-meta-top">' + escapeHtml(spot.categoryLabel) + ' · ' + escapeHtml(spot.area) + ' · ' + escapeHtml(spot.distance) + '</p>' +
      '<h3 id="spot-detail-title" class="spot-name">' + escapeHtml(spot.name) + '</h3>' +
      '</div>' +
      '<div class="spot-rating-box">' +
      '<div class="spot-rating-val">' + ICONS.starLg + escapeHtml(String(spot.rating)) + '</div>' +
      '<p class="spot-reviews">' + spot.reviewCount + ' ' + escapeHtml(copy.spotModal.reviewsLabel) + '</p>' +
      '</div>' +
      '</div>' +
      '<p class="spot-desc">' + escapeHtml(spot.shortNote) + '</p>' +
      '<div class="spot-info-row">' +
      '<span class="spot-info-item">' + ICONS.pin + escapeHtml(copy.spotModal.avgLabel) + ' ' + escapeHtml(spot.priceLabel) + ' ' + escapeHtml(copy.spotModal.perPerson) + '</span>' +
      '<span class="spot-info-item">' + ICONS.clockSm + escapeHtml(spot.hours) + '</span>' +
      '</div>' +
      '<div class="spot-deal-box">' +
      ICONS.tag +
      '<div>' +
      '<p class="spot-deal-title">' + escapeHtml(copy.spotModal.dealHeading) + '</p>' +
      '<p class="spot-deal-text">' + escapeHtml(spot.dealText) + '</p>' +
      '</div>' +
      '</div>' +
      '<div class="spot-tip">' +
      '<p class="spot-tip-author">' + escapeHtml(copy.spotModal.tipPrefix) + ' ' + escapeHtml(spot.authorName) + '</p>' +
      '<p class="spot-tip-quote">“' + escapeHtml(spot.communityTip) + '”</p>' +
      '</div>' +
      '<div class="spot-actions">' +
      '<button type="button" class="btn-spot-save' + (saved ? ' is-saved' : '') + '" data-toggle-save="' + spot.id + '">' +
      heartIcon(saved) +
      escapeHtml(saved ? copy.spotModal.savedSpot : copy.spotModal.saveSpot) +
      '</button>' +
      '<button type="button" class="btn-spot-try vy-shadow-pop-sm" data-spot-try>' +
      escapeHtml(copy.spotModal.tryBtn) +
      '</button>' +
      '</div>' +
      '</div>';
  }

  function renderAll() {
    renderStaticI18n();
    renderTicker();
    renderPhone();
    renderProblems();
    renderPillars();
    renderFeatures();
    renderHowItWorks();
    renderWhy();
    renderVibeChips();
    if (state.selectedSpotId) {
      renderSpotModal();
    }
  }

  /* =====================================================
     MODAL & MENU CONTROLS
     ===================================================== */
  function setMobileMenu(open) {
    state.menuOpen = open;
    var drawer = document.getElementById('mobile-drawer');
    var btn = document.getElementById('mobile-menu-btn');
    var iconMenu = document.getElementById('icon-menu');
    var iconClose = document.getElementById('icon-close');
    var copy = getCopy();

    if (drawer) drawer.classList.toggle('hidden', !open);
    if (iconMenu) iconMenu.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? copy.nav.closeMenuAria : copy.nav.openMenuAria);
    }
  }

  function openGetStartedModal() {
    var modal = document.getElementById('get-started-modal');
    var formView = document.getElementById('get-started-form-view');
    var successView = document.getElementById('get-started-success-view');
    var errorEl = document.getElementById('form-error');

    setMobileMenu(false);
    renderVibeChips();
    if (formView) formView.classList.remove('hidden');
    if (successView) successView.classList.add('hidden');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
    if (modal) modal.classList.remove('hidden');
  }

  function closeGetStartedModal() {
    var modal = document.getElementById('get-started-modal');
    if (modal) modal.classList.add('hidden');
  }

  function closeSpotModal() {
    state.selectedSpotId = null;
    var modal = document.getElementById('spot-modal');
    if (modal) modal.classList.add('hidden');
  }

  /* =====================================================
     EVENT LISTENERS
     ===================================================== */
  function setupEvents() {
    // Navbar scroll frosted glass effect
    var navbar = document.getElementById('navbar');
    function onScroll() {
      if (!navbar) return;
      navbar.classList.toggle('is-scrolled', window.scrollY > 18);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});

    // Mobile menu button
    var menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        setMobileMenu(!state.menuOpen);
      });
    }

    // Close mobile drawer when link clicked
    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-lang');
        if (nextLang === 'en' || nextLang === 'id') {
          state.lang = nextLang;
          try {
            window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
          } catch (_err) {
            // Ignore storage errors
          }
          renderAll();
        }
      });
    });

    // Get Started modal close
    var gsClose = document.getElementById('get-started-close');
    if (gsClose) gsClose.addEventListener('click', closeGetStartedModal);

    var backBtn = document.getElementById('success-back-btn');
    if (backBtn) backBtn.addEventListener('click', closeGetStartedModal);

    // Click backdrop to close modals
    var gsModal = document.getElementById('get-started-modal');
    if (gsModal) {
      gsModal.addEventListener('click', function (e) {
        if (e.target === gsModal) closeGetStartedModal();
      });
    }

    var spotModal = document.getElementById('spot-modal');
    if (spotModal) {
      spotModal.addEventListener('click', function (e) {
        if (e.target === spotModal) closeSpotModal();
      });
    }

    // Escape key closes modals
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeGetStartedModal();
        closeSpotModal();
        setMobileMenu(false);
      }
    });

    // Delegated click handler for dynamic elements
    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!target || !target.closest) return;

      var openGs = target.closest('[data-open-get-started]');
      if (openGs) {
        openGetStartedModal();
        return;
      }

      var tabBtn = target.closest('[data-phone-tab]');
      if (tabBtn) {
        state.phoneTab = tabBtn.getAttribute('data-phone-tab') || 'All';
        renderPhone();
        return;
      }

      var saveBtn = target.closest('[data-toggle-save]');
      if (saveBtn) {
        var saveId = saveBtn.getAttribute('data-toggle-save');
        if (saveId) toggleSave(saveId);
        return;
      }

      var spotBtn = target.closest('[data-open-spot]');
      if (spotBtn) {
        var spotId = spotBtn.getAttribute('data-open-spot');
        if (spotId) {
          state.selectedSpotId = spotId;
          renderSpotModal();
        }
        return;
      }

      if (target.closest('[data-close-spot]')) {
        closeSpotModal();
        return;
      }

      if (target.closest('[data-spot-try]')) {
        closeSpotModal();
        openGetStartedModal();
        return;
      }

      var vibeBtn = target.closest('[data-vibe-idx]');
      if (vibeBtn) {
        var idx = Number(vibeBtn.getAttribute('data-vibe-idx'));
        var pos = state.selectedVibeIndices.indexOf(idx);
        if (pos !== -1) {
          state.selectedVibeIndices.splice(pos, 1);
        } else {
          state.selectedVibeIndices.push(idx);
        }
        renderVibeChips();
      }
    });

    // Form submit validation
    var form = document.getElementById('get-started-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var copy = getCopy().getStartedModal;
        var nameInput = document.getElementById('vy-name');
        var emailInput = document.getElementById('vy-email');
        var errorEl = document.getElementById('form-error');
        var formView = document.getElementById('get-started-form-view');
        var successView = document.getElementById('get-started-success-view');
        var heading = document.getElementById('success-heading');
        var msg = document.getElementById('success-message');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var emailVal = emailInput ? emailInput.value.trim() : '';
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!nameVal) {
          if (errorEl) {
            errorEl.textContent = copy.errorName;
            errorEl.classList.remove('hidden');
          }
          return;
        }
        if (!emailPattern.test(emailVal)) {
          if (errorEl) {
            errorEl.textContent = copy.errorEmail;
            errorEl.classList.remove('hidden');
          }
          return;
        }

        if (errorEl) {
          errorEl.textContent = '';
          errorEl.classList.add('hidden');
        }

        var selectedLabels =
          state.selectedVibeIndices.length > 0
            ? state.selectedVibeIndices
                .map(function (i) {
                  return copy.vibes[i];
                })
                .filter(Boolean)
                .join(', ')
            : copy.vibes[0];

        if (heading) {
          heading.textContent = copy.successTitle + ' ' + nameVal + '!';
        }
        if (msg) {
          msg.innerHTML =
            escapeHtml(copy.successPrefix) +
            escapeHtml(selectedLabels) +
            escapeHtml(copy.successMiddle) +
            '<strong style="color:#252525">' + escapeHtml(emailVal) + '</strong>' +
            escapeHtml(copy.successSuffix);
        }

        if (formView) formView.classList.add('hidden');
        if (successView) successView.classList.remove('hidden');
      });
    }
  }

  /* =====================================================
     SCROLL REVEAL
     ===================================================== */
  function setupReveal() {
    var sections = document.querySelectorAll('.vy-reveal');
    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.1, rootMargin: '0px 0px -30px 0px'}
    );

    sections.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* Boot */
  renderAll();
  setupEvents();
  setupReveal();
})();
