/** @typedef {'uz' | 'ru' | 'en'} Lang */

/**
 * Central copy for the landing page. Edit strings here — components read via `useLanguage().t`.
 */
export const translations = {
  uz: {
    seo: {
      title: 'Munosib Mebel | Toshkentda premium mebel',
      description:
        'Munosib Mebel — Toshkent va O‘zbekistonda premium divanlar, kreslolar, oshxona va yotoq mebellari, shkaflar va buyurtma asosidagi mebel. Zamonaviy dizayn va sifatli materiallar.',
      keywords:
        'Munosib Mebel, mebel Toshkent, premium mebel O‘zbekiston, divanlar, shkaflar, oshxona mebeli, yotoq mebeli, buyurtma mebel',
      ogTitle: 'Munosib Mebel | Premium mebel Toshkentda',
      ogDescription:
        'Premium divanlar, kreslolar, oshxona va yotoq mebellari, shkaflar va individual loyihalar — Munosib Mebel.',
      twitterTitle: 'Munosib Mebel | Premium mebel Toshkentda',
      twitterDescription:
        'Premium mebel va xizmat: Toshkent bo‘ylab filiallar, konsultatsiya va o‘rnatish.',
    },
    nav: {
      home: 'Bosh sahifa',
      products: 'Mahsulotlar',
      about: 'Biz haqimizda',
      advantages: 'Afzalliklar',
      reviews: 'Sharhlar',
      branches: 'Filiallar',
      contact: 'Aloqa',
      consultation: 'Maslahat',
      openMenu: 'Navigatsiyani ochish',
      closeMenu: 'Navigatsiyani yopish',
    },
    hero: {
      badge: '2019 • Yuqori sifat',
      title: 'Sifatli va zamonaviy mebellar sizning uyingiz uchun',
      subtitle:
        "2019-yildan buyon mijozlarimizga sifatli mebel va ishonchli xizmat ko'rsatamiz. Premium materiallar, o'lcham bo'yicha ishlab chiqarish va professional o'rnatish.",
      ctaPrimary: "Mahsulotlarni ko'rish",
      ctaSecondary: "Bog'lanish",
      statNumber: '01',
      statLabel: 'Maxsus puxta ish',
      imageAlt:
        'Zamonaviy mehmonxonada hashamatli smaragd baxmal divan, yumshoq yoritish va eman detallari',
    },
    about: {
      title: 'Bizning hikoyamiz va maqsadimiz',
      body:
        "Munosib Mebel 2019-yilda tashkil etilgan bo'lib, bugungi kunga qadar 1000 dan ortiq mamnun mijozlarga xizmat ko'rsatdik. Biz nafaqat mebel, balki uyingiz uchun shinamlik va o'ziga xoslikni yetkazamiz.",
      statValue: '1000+',
      statLabel: 'Mamnun mijozlar',
      qualityTitle: 'Sifat kafolati',
      qualityDesc: 'Har bir buyurtma nazoratda',
      ecoTitle: 'Ekologik toza',
      ecoDesc: 'Tabiiy va sifatli homashyo',
      workshopAlt:
        'Usta mebel ustaxonasi: yog‘och teksturalari va qurollar yorug‘ quyosh nurida',
    },
    categories: {
      label: 'Kategoriyalar',
      title: 'Mahsulot turlari',
      intro:
        'Har qanday interyer uchun mos keluvchi yuqori sifatli va zamonaviy dizaynli mebellarni tanlang.',
      explore: 'To‘plamni ko‘rish',
      consultDesigner: 'Dizayner bilan maslahat',
      items: {
        sofas: {
          title: 'Divanlar',
          imageAlt: 'Zamonaviy kulrang modul divan yorug‘ zamonaviy uy mehmonxonasida',
        },
        armchairs: {
          title: 'Kreslolar',
          imageAlt: 'Minimalistik kabinetda charm detallar va yog‘och oyoqlar bilan zamonaviy kreslo',
        },
        bedroom: {
          title: 'Yotoq mebellari',
          imageAlt: 'Katta baxmal boshlig‘i va neytral choyshablar bilan hashamatli yotoqxona',
        },
        kitchen: {
          title: 'Oshxona mebellari',
          imageAlt: 'Qorong‘i shkaflar va marmar stollar bilan zamonaviy oshxona',
        },
        wardrobes: {
          title: 'Shkaflar',
          imageAlt: 'Surilgan eshiklar va integratsiyalangan yoritish bilan minimalistik shkaf',
        },
        custom: {
          title: 'Buyurtma asosida',
          imageAlt: 'Material namunalari bilan yog‘och stolda maxsus mebel loyihasini chizish',
        },
      },
    },
    advantages: {
      title: 'Nima uchun aynan bizni tanlashadi?',
      items: {
        materials: {
          title: 'Sifatli materiallar',
          body: "Faqat eng yuqori navli yog'och va sifatli matolardan foydalanamiz.",
        },
        design: {
          title: 'Zamonaviy dizayn',
          body: "Har bir mahsulot jahon standartlariga mos zamonaviy ko'rinishga ega.",
        },
        individual: {
          title: 'Individual yondashuv',
          body: "Sizning xohishingiz va uyingiz o'lchamiga qarab maxsus dizayn.",
        },
        shipping: {
          title: 'Yetkazib berish',
          body: "Tezkor va xavfsiz yetkazib berish hamda o'rnatish xizmati.",
        },
        craftsmen: {
          title: 'Tajribali ustalar',
          body: "Ko'p yillik tajribaga ega o'z ishining ustalari mehnat qiladi.",
        },
      },
    },
    reviews: {
      title: '1000+ mamnun mijozlar',
      items: {
        r1: {
          quote:
            "Munosib Mebel jamoasiga katta rahmat! Oshxona mebelimizni juda tez va sifatli qilib berishdi. Dizayni esa shunchaki ajoyib!",
          name: 'Azizbek Ismoilov',
          city: 'Toshkent',
        },
        r2: {
          quote:
            'Sifat kutilganidan ham yuqori. Divan matosi juda yumshoq va chidamli ekan. Barchaga tavsiya qilaman!',
          name: 'Nigora Mansurova',
          city: 'Samarqand',
        },
        r3: {
          quote:
            "Buyurtma asosida shkaf qildirdik. Joyimiz tor edi, lekin ustalar judayam qulay yechim topishdi. Rahmat!",
          name: 'Jasur Rustamov',
          city: 'Buxoro',
        },
      },
    },
    branches: {
      eyebrow: 'Filiallar',
      title: 'Filiallarimiz',
      subtitle:
        'Toshkent bo‘ylab bizning mebel salonlarimizni toping va yo‘lni oching.',
      routeButton: 'Yo‘lni ko‘rish',
      mapIframeTitle: 'Toshkent — barcha filiallar xaritada',
      mapLabel: 'Interaktiv xarita: filiallar nuqtalari',
      mapHint:
        'Barcha filiallar raqamli belgilar bilan ko‘rsatilgan. Ro‘yxatdan filialni tanlang yoki xaritada belgini bosing — xarita tanlangan nuqtaga yaqinlashadi.',
      mapNoCoordsHint:
        'Xarita uchun filiallarga `lat` va `lng` qo‘shing (`src/data/branches.js`).',
      labels: {
        address: 'Manzil',
        phone: 'Telefon',
        hours: 'Ish vaqti',
        branch: 'Filial',
      },
      days: {
        mon: 'Dushanba',
        tue: 'Seshanba',
        wed: 'Chorshanba',
        thu: 'Payshanba',
        fri: 'Juma',
        sat: 'Shanba',
        sun: 'Yakshanba',
      },
    },
    contact: {
      title: "Biz bilan bog'lanish",
      intro:
        "Loyihangiz bo'yicha maslahat olish yoki buyurtma berish uchun quyidagi ma'lumotlar orqali bog'lanishingiz mumkin.",
      labels: {
        phone: 'Telefon',
        telegram: 'Telegram',
        instagram: 'Instagram',
        address: 'Manzil',
      },
      formTitle: 'Buyurtma berish',
      namePlaceholder: 'Ismingiz',
      phonePlaceholder: 'Telefon raqamingiz',
      messagePlaceholder: 'Xabaringiz yoki buyurtma tafsilotlari',
      submit: 'So‘rov yuborish',
      mapAlt: 'Toshkent shahridagi ofis joylashuvi xaritasi',
    },
    footer: {
      tagline:
        "Sifatli mebellar ishlab chiqarish bo'yicha 2019-yildan buyon yetakchi atelier.",
      navTitle: 'Navigatsiya',
      socialsTitle: 'Ijtimoiy tarmoqlar',
      contactTitle: 'Aloqa',
      telegram: 'Telegram',
      instagram: 'Instagram',
      facebook: 'Facebook',
      copyright: '© 2026 Munosib Mebel. Barcha huquqlar himoyalangan.',
    },
  },

  ru: {
    seo: {
      title: 'Munosib Mebel | Премиальная мебель в Ташкенте',
      description:
        'Munosib Mebel — премиальные диваны, кресла, кухни, спальни, шкафы и мебель на заказ в Ташкенте и Узбекистане. Современный дизайн и качественные материалы.',
      keywords:
        'Munosib Mebel, мебель Ташкент, премиум мебель Узбекистан, диваны, шкафы, кухонная мебель, спальная мебель, мебель на заказ',
      ogTitle: 'Munosib Mebel | Премиальная мебель в Ташкенте',
      ogDescription:
        'Премиальные диваны, кресла, кухни, спальни, шкафы и индивидуальные проекты — Munosib Mebel.',
      twitterTitle: 'Munosib Mebel | Премиальная мебель в Ташкенте',
      twitterDescription:
        'Премиальная мебель и сервис: филиалы в Ташкенте, консультация и установка.',
    },
    nav: {
      home: 'Главная',
      products: 'Каталог',
      about: 'О нас',
      advantages: 'Преимущества',
      reviews: 'Отзывы',
      branches: 'Филиалы',
      contact: 'Контакты',
      consultation: 'Консультация',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      badge: 'С 2019 • Премиальное качество',
      title: 'Качественная и современная мебель для вашего дома',
      subtitle:
        'С 2019 года мы создаём мебель премиум-класса и сопровождаем проекты от замера до установки. Надёжный сервис и внимание к деталям.',
      ctaPrimary: 'Смотреть коллекции',
      ctaSecondary: 'Связаться',
      statNumber: '01',
      statLabel: 'Индивидуальный подход',
      imageAlt:
        'Премиальный бархатный диван в минималистичной гостиной с дубовыми акцентами',
    },
    about: {
      title: 'Наша история и цели',
      body:
        'Munosib Mebel основана в 2019 году и сегодня обслужила более 1000 довольных клиентов. Мы создаём не просто мебель, а атмосферу уюта и характер вашего интерьера.',
      statValue: '1000+',
      statLabel: 'Довольных клиентов',
      qualityTitle: 'Гарантия качества',
      qualityDesc: 'Каждый заказ на контроле',
      ecoTitle: 'Экологичные материалы',
      ecoDesc: 'Натуральное сырьё и фурнитура',
      workshopAlt:
        'Мастерская: текстуры дерева и инструменты в мягком дневном свете',
    },
    categories: {
      label: 'Категории',
      title: 'Направления',
      intro:
        'Выберите премиальную мебель в современном дизайне для любого интерьера.',
      explore: 'Смотреть коллекцию',
      consultDesigner: 'Консультация дизайнера',
      items: {
        sofas: {
          title: 'Диваны',
          imageAlt: 'Современный серый модульный диван в светлой гостиной',
        },
        armchairs: {
          title: 'Кресла',
          imageAlt: 'Кресло с кожаными деталями и деревянными ножками в кабинете',
        },
        bedroom: {
          title: 'Спальная мебель',
          imageAlt: 'Спальня с бархатным изголовьем и нейтральным текстилем',
        },
        kitchen: {
          title: 'Кухни',
          imageAlt: 'Современная кухня с тёмными фасадами и мраморной столешницей',
        },
        wardrobes: {
          title: 'Шкафы',
          imageAlt: 'Встроенный шкаф со sliding-дверями и подсветкой',
        },
        custom: {
          title: 'Мебель на заказ',
          imageAlt: 'Дизайнер рисует эскиз мебели за столом с образцами материалов',
        },
      },
    },
    advantages: {
      title: 'Почему выбирают нас?',
      items: {
        materials: {
          title: 'Качественные материалы',
          body: 'Используем отборную древесину и износостойкие ткани.',
        },
        design: {
          title: 'Современный дизайн',
          body: 'Каждое изделие соответствует актуальным мировым стандартам.',
        },
        individual: {
          title: 'Индивидуальный подход',
          body: 'Проектируем под ваши пожелания и габариты помещения.',
        },
        shipping: {
          title: 'Доставка и монтаж',
          body: 'Быстрая доставка, аккуратная сборка и установка.',
        },
        craftsmen: {
          title: 'Опытные мастера',
          body: 'Команда профессионалов с многолетним опытом.',
        },
      },
    },
    reviews: {
      title: '1000+ довольных клиентов',
      items: {
        r1: {
          quote:
            'Огромная благодарность команде Munosib Mebel! Кухонный гарнитур сделали быстро и очень качественно. Дизайн превзошёл ожидания.',
          name: 'Azizbek Ismoilov',
          city: 'Ташкент',
        },
        r2: {
          quote:
            'Качество выше ожиданий. Обивка дивана мягкая и прочная. Рекомендую всем!',
          name: 'Nigora Mansurova',
          city: 'Самарканд',
        },
        r3: {
          quote:
            'Заказали шкаф по индивидуальному проекту. Помещение было непростым, но мастера нашли идеальное решение.',
          name: 'Jasur Rustamov',
          city: 'Бухара',
        },
      },
    },
    branches: {
      eyebrow: 'Филиалы',
      title: 'Наши филиалы',
      subtitle:
        'Найдите наши мебельные салоны по Ташкенту и откройте маршрут.',
      routeButton: 'Построить маршрут',
      mapIframeTitle: 'Ташкент — все филиалы на карте',
      mapLabel: 'Интерактивная карта с точками филиалов',
      mapHint:
        'Все филиалы отмечены номерами. Выберите филиал в списке или нажмите на маркер — карта приблизится к точке.',
      mapNoCoordsHint:
        'Добавьте координаты `lat` и `lng` для филиалов в `src/data/branches.js`, чтобы показать карту.',
      labels: {
        address: 'Адрес',
        phone: 'Телефон',
        hours: 'Часы работы',
        branch: 'Филиал',
      },
      days: {
        mon: 'Понедельник',
        tue: 'Вторник',
        wed: 'Среда',
        thu: 'Четвер',
        fri: 'Пятница',
        sat: 'Суббота',
        sun: 'Воскресенье',
      },
    },
    contact: {
      title: 'Свяжитесь с нами',
      intro:
        'Для консультации по проекту или оформления заказа используйте контакты ниже.',
      labels: {
        phone: 'Телефон',
        telegram: 'Telegram',
        instagram: 'Instagram',
        address: 'Адрес',
      },
      formTitle: 'Оставить заявку',
      namePlaceholder: 'Ваше имя',
      phonePlaceholder: 'Телефон',
      messagePlaceholder: 'Сообщение или детали заказа',
      submit: 'Отправить запрос',
      mapAlt: 'Карта расположения офиса в Ташкенте',
    },
    footer: {
      tagline:
        'Ведущая мастерская по производству качественной мебели с 2019 года.',
      navTitle: 'Навигация',
      socialsTitle: 'Соцсети',
      contactTitle: 'Контакты',
      telegram: 'Telegram',
      instagram: 'Instagram',
      facebook: 'Facebook',
      copyright: '© 2026 Munosib Mebel. Все права защищены.',
    },
  },

  en: {
    seo: {
      title: 'Munosib Mebel | Premium Furniture in Tashkent',
      description:
        'Munosib Mebel offers premium sofas, armchairs, kitchen furniture, bedroom furniture, wardrobes, and custom-made furniture in Tashkent and Uzbekistan.',
      keywords:
        'Munosib Mebel, furniture Tashkent, premium furniture Uzbekistan, custom furniture, sofas, wardrobes, kitchen furniture, bedroom furniture',
      ogTitle: 'Munosib Mebel | Premium Furniture in Tashkent',
      ogDescription:
        'Premium sofas, armchairs, kitchen and bedroom furniture, wardrobes, and bespoke projects — Munosib Mebel.',
      twitterTitle: 'Munosib Mebel | Premium Furniture in Tashkent',
      twitterDescription:
        'Premium furniture and service: showrooms in Tashkent, consultation and installation.',
    },
    nav: {
      home: 'Home',
      products: 'Products',
      about: 'About',
      advantages: 'Advantages',
      reviews: 'Reviews',
      branches: 'Branches',
      contact: 'Contact',
      consultation: 'Consultation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      badge: 'Est. 2019 • Premium quality',
      title: 'Refined, modern furniture for your home',
      subtitle:
        'Since 2019 we have crafted premium furniture with dependable service—from materials and bespoke production to professional installation.',
      ctaPrimary: 'Explore collections',
      ctaSecondary: 'Get in touch',
      statNumber: '01',
      statLabel: 'Bespoke excellence',
      imageAlt:
        'Luxury emerald velvet sofa in a minimalist living room with oak accents and soft lighting',
    },
    about: {
      title: 'Our story and purpose',
      body:
        'Founded in 2019, Munosib Mebel has served 1000+ satisfied clients. We deliver not only furniture, but character, warmth, and lasting quality for your space.',
      statValue: '1000+',
      statLabel: 'Satisfied clients',
      qualityTitle: 'Quality assurance',
      qualityDesc: 'Every order is supervised',
      ecoTitle: 'Eco-conscious',
      ecoDesc: 'Natural, premium materials',
      workshopAlt:
        'Artisan workshop with wood textures and tools in bright daylight',
    },
    categories: {
      label: 'Categories',
      title: 'Product types',
      intro:
        'Choose high-end, contemporary furniture tailored to any interior.',
      explore: 'Explore collection',
      consultDesigner: 'Consult a designer',
      items: {
        sofas: {
          title: 'Sofas',
          imageAlt: 'Contemporary grey sectional in a bright modern living room',
        },
        armchairs: {
          title: 'Armchairs',
          imageAlt: 'Modern armchair with leather details and wooden legs',
        },
        bedroom: {
          title: 'Bedroom',
          imageAlt: 'Luxury bedroom with a velvet headboard and neutral bedding',
        },
        kitchen: {
          title: 'Kitchens',
          imageAlt: 'Sleek kitchen with dark cabinetry and marble countertops',
        },
        wardrobes: {
          title: 'Wardrobes',
          imageAlt: 'Minimal built-in wardrobe with sliding doors and lighting',
        },
        custom: {
          title: 'Custom / bespoke',
          imageAlt: 'Designer sketching bespoke furniture with material samples',
        },
      },
    },
    advantages: {
      title: 'Why clients choose us',
      items: {
        materials: {
          title: 'Premium materials',
          body: 'We use top-grade timber and durable, refined fabrics.',
        },
        design: {
          title: 'Modern design',
          body: 'Every piece aligns with contemporary global standards.',
        },
        individual: {
          title: 'Tailored approach',
          body: 'Layouts and finishes shaped to your space and taste.',
        },
        shipping: {
          title: 'Delivery & install',
          body: 'Fast, careful delivery with professional installation.',
        },
        craftsmen: {
          title: 'Skilled artisans',
          body: 'Experienced craftspeople behind every detail.',
        },
      },
    },
    reviews: {
      title: '1000+ happy clients',
      items: {
        r1: {
          quote:
            'Huge thanks to the Munosib Mebel team! They delivered our kitchen set quickly and flawlessly—the design is stunning.',
          name: 'Azizbek Ismoilov',
          city: 'Tashkent',
        },
        r2: {
          quote:
            'Quality exceeded expectations. The sofa fabric is soft yet resilient. Highly recommended!',
          name: 'Nigora Mansurova',
          city: 'Samarkand',
        },
        r3: {
          quote:
            'We ordered a bespoke wardrobe for a tricky layout—the team found an elegant, practical solution.',
          name: 'Jasur Rustamov',
          city: 'Bukhara',
        },
      },
    },
    branches: {
      eyebrow: 'Branches',
      title: 'Our Branches',
      subtitle:
        'Find our furniture showrooms across Tashkent and open directions.',
      routeButton: 'Open Route',
      mapIframeTitle: 'Tashkent — all branches on the map',
      mapLabel: 'Interactive map with branch pins',
      mapHint:
        'Every branch is numbered on the map. Pick a branch from the list or tap a pin — the map zooms to that location.',
      mapNoCoordsHint:
        'Add `lat` and `lng` for branches in `src/data/branches.js` to display the map.',
      labels: {
        address: 'Address',
        phone: 'Phone',
        hours: 'Opening hours',
        branch: 'Branch',
      },
      days: {
        mon: 'Monday',
        tue: 'Tuesday',
        wed: 'Wednesday',
        thu: 'Thursday',
        fri: 'Friday',
        sat: 'Saturday',
        sun: 'Sunday',
      },
    },
    contact: {
      title: 'Contact us',
      intro:
        'Reach out for project consultation or to place an order using the details below.',
      labels: {
        phone: 'Phone',
        telegram: 'Telegram',
        instagram: 'Instagram',
        address: 'Address',
      },
      formTitle: 'Request a quote',
      namePlaceholder: 'Your name',
      phonePlaceholder: 'Phone number',
      messagePlaceholder: 'Message or order details',
      submit: 'Send request',
      mapAlt: 'Map showing office location in Tashkent',
    },
    footer: {
      tagline:
        'A leading atelier for quality furniture manufacturing since 2019.',
      navTitle: 'Navigation',
      socialsTitle: 'Social',
      contactTitle: 'Contact',
      telegram: 'Telegram',
      instagram: 'Instagram',
      facebook: 'Facebook',
      copyright: '© 2026 Munosib Mebel. All rights reserved.',
    },
  },
};
