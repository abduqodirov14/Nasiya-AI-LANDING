export type Lang = "UZ" | "RU" | "EN";

export type Translation = {
  navLinks: string[];
  navCta: string;
  heroBadge: string;
  heroH1: string;
  heroH1b: string;
  heroSub: string;
  heroBtn: string;
  heroBtnSub: string;
  probBadge: string;
  probH2: string;
  probSub: string;
  probOld: string;
  probNew: string;
  probOldItems: string[];
  probNewItems: string[];
  stepsBadge: string;
  stepsH2: string;
  steps: { n: string; h: string; p: string }[];
  featuresH2: string;
  featuresH2b: string;
  features: { badge: string; h: string; p: string; tag: string }[];
  riskBadge: string;
  riskH2: string;
  riskSub: string;
  statsBadge: string;
  statsH2: string;
  stats: { v: number; s: string; l: string; d?: boolean }[];
  ctaH2: string;
  ctaH2b: string;
  ctaSub: string;
  ctaBtn: string;
  ctaBtnSub: string;
  footerTag: string;
  footerCols: { h: string; l: string[] }[];
  copy: string;
};

export const translations: Record<Lang, Translation> = {
  UZ: {
    navLinks: ["Mahsulot", "Narxlar", "Haqida", "Aloqa"],
    navCta: "Boshlash",
    heroBadge: "Telegram ichida ishlaydi",
    heroH1: "Ovozli xabar yuboring —",
    heroH1b: "qolganini AI qiladi",
    heroSub:
      "Nasiyani ovozli xabar bilan yozib oling, mijozlarni kuzating, eslatmalar yuboring.",
    heroBtn: "Telegram botni ochish",
    heroBtnSub: "Bepul boshlang · Karta shart emas",
    probBadge: "Muammo",
    probH2: "Daftar yo'qoladi. Qarzlar unutiladi.",
    probSub:
      "Ko'pchilik do'kondorlar nasiyani hali ham qo'lda yozishadi. Bu vaqt oladi va katta xatolarga olib keladi.",
    probOld: "Eski usul",
    probNew: "NasiyaAI bilan",
    probOldItems: [
      "Yo'qotish oson, xavfli",
      "Eslatma yo'q, qarzlar unutiladi",
      "Kim necha olganini bilmaysiz",
      "Xavf ko'rinmaydi",
    ],
    probNewItems: [
      "Ma'lumotlar hech qachon yo'qolmaydi",
      "Avtomatik eslatmalar yuboriladi",
      "Har bir mijozning to'liq tarixi",
      "AI xavf bashoratini ko'rsatadi",
    ],
    stepsBadge: "Qanday ishlaydi",
    stepsH2: "Uch qadam — hammasi shu",
    steps: [
      {
        n: "01",
        h: "Ovozli xabar yuboring",
        p: 'Telegram botga gapiring: "Alijon 50,000 so\'m oldi, 2 haftada qaytaradi"',
      },
      {
        n: "02",
        h: "AI qayd etadi",
        p: "Sun'iy intellekt mijozni taniydi, nasiyani bazaga yozadi, muddat belgilaydi",
      },
      {
        n: "03",
        h: "Eslatma va bashorat",
        p: "Muddatida mijozga eslatma ketadi. AI to'lamaslik xavfini oldindan ko'rsatadi",
      },
    ],
    featuresH2: "Haqiqiy bozor uchun",
    featuresH2b: "yaratilgan",
    features: [
      {
        badge: "Ovoz → Matn",
        h: "Faqat gapiring",
        p: "O'zbek va rus tilida ovozni AI avtomatik strukturalashtirilgan ma'lumotga aylantiradi. Yozmasangiz ham bo'ladi.",
        tag: "Voice → Data",
      },
      {
        badge: "Mijozlar bazasi",
        h: "Har bir mijoz profilingizda",
        p: "Telefon, nasiya tarixi, to'lov statistikasi — hammasi bir joyda. Qidiruv, filter, tahlil.",
        tag: "Smart CRM",
      },
      {
        badge: "Risk tahlili",
        h: "Kim to'lamaydi?",
        p: "AI har bir mijozning to'lash ehtimolini ko'rsatadi. Xavfli qarzlarni darhol aniqlang.",
        tag: "AI Risk Score",
      },
      {
        badge: "Avtomatik eslatma",
        h: "AI yuboradi",
        p: "Muddati kelganda mijoz Telegram orqali muloyim eslatma oladi. Siz hech narsa qilmaysiz.",
        tag: "Auto Reminder",
      },
    ],
    riskBadge: "Risk bashoroti",
    riskH2: "Kimdan pul kutish mumkin?",
    riskSub:
      "AI har bir mijozni tahlil qiladi va to'lov ehtimolini ko'rsatadi",
    statsBadge: "Raqamlar",
    statsH2: "Nima uchun NasiyaAI?",
    stats: [
      { v: 3, s: "", l: "Tilda ishlaydi" },
      { v: 24, s: "/7", l: "Doimo tayyor" },
      { v: 0, s: " so'm", l: "Bepul boshlash" },
      { v: 2, s: " daqiqa", l: "Ro'yxatdan o'tish" },
    ],
    ctaH2: "Bugun boshlang,",
    ctaH2b: "bepul",
    ctaSub:
      "Hozircha dastur test bosqichida. Birinchi bo'lib sinab ko'ring.",
    ctaBtn: "Telegram botni ochish",
    ctaBtnSub: "@nasiyaai_bot — bepul boshlash",
    footerTag: "Do'koningiz uchun AI yordamchi",
    footerCols: [
      { h: "Mahsulot", l: ["Xususiyatlar", "Narxlar", "Yangiliklar", "API"] },
      { h: "Kompaniya", l: ["Haqimizda", "Blog", "Karyera", "Matbuot"] },
      { h: "Aloqa", l: ["Yordam", "Telegram", "Email", "Instagram"] },
    ],
    copy: "© 2024 NasiyaAI. Barcha huquqlar himoyalangan.",
  },

  RU: {
    navLinks: ["Продукт", "Цены", "О нас", "Контакт"],
    navCta: "Начать",
    heroBadge: "Работает в Telegram",
    heroH1: "Отправь голосовое —",
    heroH1b: "AI сделает остальное",
    heroSub:
      "Записывайте долги голосом, отслеживайте клиентов, получайте напоминания.",
    heroBtn: "Открыть Telegram-бота",
    heroBtnSub: "Бесплатно · Карта не нужна",
    probBadge: "Проблема",
    probH2: "Тетради теряются. Долги забываются.",
    probSub:
      "Большинство продавцов до сих пор ведут учёт вручную. Это занимает время и ведёт к ошибкам.",
    probOld: "Старый способ",
    probNew: "С NasiyaAI",
    probOldItems: [
      "Легко потерять или испортить",
      "Нет напоминаний — долги забываются",
      "Не видно кто и сколько должен",
      "Риски не отслеживаются",
    ],
    probNewItems: [
      "Записи никогда не теряются",
      "Автоматические напоминания",
      "Полная история каждого клиента",
      "AI показывает прогноз риска",
    ],
    stepsBadge: "Как это работает",
    stepsH2: "Три шага — и всё",
    steps: [
      {
        n: "01",
        h: "Отправь голосовое",
        p: "Скажи боту: «Алижон взял 50 000 сум, вернёт через 2 недели»",
      },
      {
        n: "02",
        h: "AI записывает",
        p: "ИИ распознаёт клиента, записывает долг в базу, устанавливает дату",
      },
      {
        n: "03",
        h: "Напоминания и прогноз",
        p: "В нужный день клиенту придёт напоминание. AI предскажет риск невозврата",
      },
    ],
    featuresH2: "Создано для",
    featuresH2b: "реального рынка",
    features: [
      {
        badge: "Голос → Текст",
        h: "Просто говорите",
        p: "AI преобразует голосовые на узбекском и русском в структурированные данные. Печатать не нужно.",
        tag: "Voice → Data",
      },
      {
        badge: "База клиентов",
        h: "Профиль каждого клиента",
        p: "Телефон, история долгов, статистика оплат — всё в одном месте. Поиск, фильтры, аналитика.",
        tag: "Smart CRM",
      },
      {
        badge: "Анализ рисков",
        h: "Кто не заплатит?",
        p: "AI показывает вероятность возврата по каждому клиенту. Выявляйте должников сразу.",
        tag: "AI Risk Score",
      },
      {
        badge: "Авто-напоминания",
        h: "AI напомнит сам",
        p: "В день оплаты клиент получит вежливое сообщение в Telegram. Вы ничего не делаете.",
        tag: "Auto Reminder",
      },
    ],
    riskBadge: "Прогноз рисков",
    riskH2: "От кого ждать деньги?",
    riskSub:
      "AI анализирует каждого клиента и показывает вероятность оплаты",
    statsBadge: "Цифры",
    statsH2: "Почему NasiyaAI?",
    stats: [
      { v: 3, s: "", l: "Языка поддерживается" },
      { v: 24, s: "/7", l: "Всегда доступен" },
      { v: 0, s: " сум", l: "Бесплатно" },
      { v: 2, s: " минуты", l: "На регистрацию" },
    ],
    ctaH2: "Начните сегодня,",
    ctaH2b: "бесплатно",
    ctaSub:
      "Сейчас приложение на этапе тестирования. Будьте первыми.",
    ctaBtn: "Открыть Telegram-бота",
    ctaBtnSub: "@nasiyaai_bot — начать бесплатно",
    footerTag: "AI-помощник для вашего магазина",
    footerCols: [
      { h: "Продукт", l: ["Функции", "Цены", "Новости", "API"] },
      { h: "Компания", l: ["О нас", "Блог", "Карьера", "Пресса"] },
      { h: "Контакт", l: ["Поддержка", "Telegram", "Email", "Instagram"] },
    ],
    copy: "© 2024 NasiyaAI. Все права защищены.",
  },

  EN: {
    navLinks: ["Product", "Pricing", "About", "Contact"],
    navCta: "Get Started",
    heroBadge: "Lives inside Telegram",
    heroH1: "Send a voice message —",
    heroH1b: "AI handles the rest",
    heroSub:
      "Log credit sales, track customers, send reminders — all by voice. No typing, no notebook.",
    heroBtn: "Open Telegram Bot",
    heroBtnSub: "Free to start · No credit card",
    probBadge: "The Problem",
    probH2: "Notebooks get lost. Debts get forgotten.",
    probSub:
      "Most small shopkeepers still track credit by hand. It wastes time and leads to costly mistakes.",
    probOld: "Old way",
    probNew: "With NasiyaAI",
    probOldItems: [
      "Easy to lose or damage",
      "No reminders — debts forgotten",
      "Can't track who owes what",
      "No risk visibility at all",
    ],
    probNewItems: [
      "Records never lost again",
      "Automatic reminders sent",
      "Full credit history per customer",
      "AI predicts non-payment risk",
    ],
    stepsBadge: "How It Works",
    stepsH2: "Three steps. That's it.",
    steps: [
      {
        n: "01",
        h: "Send a voice message",
        p: 'Tell the Telegram bot: "Aljon took 50,000 sum, will pay back in 2 weeks"',
      },
      {
        n: "02",
        h: "AI logs everything",
        p: "AI recognizes the customer, records the credit sale, and sets a due date — automatically",
      },
      {
        n: "03",
        h: "Reminders & predictions",
        p: "On the due date, a reminder is sent. AI predicts non-payment risk in advance",
      },
    ],
    featuresH2: "Built for the",
    featuresH2b: "real market",
    features: [
      {
        badge: "Voice → Text",
        h: "Just speak",
        p: "AI converts Uzbek and Russian voice messages into structured data. No typing needed.",
        tag: "Voice → Data",
      },
      {
        badge: "Customer records",
        h: "Every customer, profiled",
        p: "Phone, credit history, payment stats — all in one place. Search, filter, analyze.",
        tag: "Smart CRM",
      },
      {
        badge: "Risk analysis",
        h: "Who won't pay?",
        p: "AI shows repayment probability for each customer. Identify at-risk debtors before it's too late.",
        tag: "AI Risk Score",
      },
      {
        badge: "Auto reminders",
        h: "AI sends the reminder",
        p: "On payment day, the customer gets a polite Telegram message. You do nothing.",
        tag: "Auto Reminder",
      },
    ],
    riskBadge: "Risk Prediction",
    riskH2: "Who will you get paid by?",
    riskSub:
      "AI analyzes each customer and shows their payment probability",
    statsBadge: "Why NasiyaAI?",
    statsH2: "Why NasiyaAI?",
    stats: [
      { v: 3, s: "", l: "Languages supported" },
      { v: 24, s: "/7", l: "Always available" },
      { v: 0, s: " sum", l: "Free to start" },
      { v: 2, s: " min", l: "To sign up" },
    ],
    ctaH2: "Start today,",
    ctaH2b: "for free",
    ctaSub:
      "Currently in beta. Be the first to try it out.",
    ctaBtn: "Open Telegram Bot",
    ctaBtnSub: "@nasiyaai_bot — free to start",
    footerTag: "AI assistant for your shop",
    footerCols: [
      { h: "Product", l: ["Features", "Pricing", "Changelog", "API"] },
      { h: "Company", l: ["About", "Blog", "Careers", "Press"] },
      { h: "Contact", l: ["Support", "Telegram", "Email", "Instagram"] },
    ],
    copy: "© 2024 NasiyaAI. All rights reserved.",
  },
};
