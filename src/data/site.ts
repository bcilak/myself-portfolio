export type Locale = "tr" | "en";
export const locales: Locale[] = ["tr", "en"];

export const person = {
  name: "Barış Çilak",
  /** Sitede herkese açık görünür (iletişim bölümü ve altbilgi). */
  email: "info@bariscilak.dev",
  /** "Projeni anlat" düğmeleri bu numaraya WhatsApp mesajı açar. Ülke koduyla, yalnızca rakam. */
  whatsapp: "905350537426",
  github: "https://github.com/bcilak",
  linkedin: "https://linkedin.com/in/bariscilak",
};

/** Sayfa adresi: Türkçe kökte, İngilizce /en altında. */
export function href(locale: Locale, path = "") {
  return (locale === "en" ? "/en" : "") + path || "/";
}

/** Hazır mesajla WhatsApp sohbeti açan adres. */
export function whatsappHref(locale: Locale) {
  return `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(text[locale].whatsappMessage)}`;
}

/** Ana sayfadaki bir bölümün adresi. */
export function section(locale: Locale, id: string) {
  return `${href(locale)}#${id}`;
}

export const stack = [
  { name: { tr: "Arka uç", en: "Backend" }, items: ["Python", "FastAPI", "Node.js", "Express", "REST API"] },
  { name: { tr: "Veritabanı", en: "Databases" }, items: ["PostgreSQL", "MongoDB", "Redis", "SQLAlchemy"] },
  { name: { tr: "Ön yüz", en: "Frontend" }, items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { name: { tr: "Yapay zeka ve otomasyon", en: "AI and automation" }, items: ["OpenAI API", "Whisper", "LangChain", "Power Automate"] },
  { name: { tr: "Yayınlama", en: "Operations" }, items: ["Docker", "Linux", "Nginx", "Git"] },
];

export const text = {
  tr: {
    title: "Barış Çilak | Bilgisayar Mühendisi",
    description:
      "Barış Çilak, bilgisayar mühendisi. Web uygulamaları, backend servisleri, CBS panelleri, otomasyon ve yapay zeka destekli sistemler geliştiriyor.",
    home: "Barış Çilak ana sayfa",
    skip: "İçeriğe geç",
    menu: "Menüyü aç",
    nav: "Ana menü",
    projects: "Projeler",
    about: "Hakkımda",
    stack: "Teknolojiler",
    cta: "Projeni anlat",
    whatsappMessage: "Merhaba Barış, bir projem hakkında konuşmak istiyorum.",
    otherLocale: "English",
    role: "Bilgisayar mühendisi",
    headline: "Dağınık işleri çalışan sistemlere çeviriyorum.",
    intro:
      "Merhaba, ben Barış. Web uygulamaları, backend servisleri, harita tabanlı paneller ve otomasyonlar geliştiriyorum.",
    seeProjects: "Projelere bak",
    pattern: "Desen: Barış adının binary karşılığı. Tıklayınca Barış Çilak yazısına dönüşür.",
    details: "Detaylar",
    aboutBody: [
      "Excel’de yürüyen takipler, birbirinden kopuk veri kaynakları, her gün elle tekrarlanan yazışmalar: en çok bu tür işlerle uğraşıyorum. Bunları bir panele, bir API’ye ya da kendi kendine çalışan bir akışa dönüştürüyorum.",
      "Bir projeye yalnızca kod tarafından bakmıyorum. Problemin nasıl modelleneceğini, verinin nasıl yönetileceğini, kullanıcının işinin nasıl kolaylaşacağını ve sistemin canlıda nasıl ayakta kalacağını birlikte düşünüyorum.",
    ],
    contactTitle: "Aklınızda bir proje mi var?",
    contactBody: "Ne yapmak istediğinizi birkaç cümleyle yazın. Neyin mümkün olduğunu birlikte konuşalım.",
    whatsappCta: "WhatsApp’tan yaz",
    orEmail: "ya da e-posta:",
    form: {
      name: "Adınız",
      email: "E-posta adresiniz",
      message: "Projenizi kısaca anlatın",
      submit: "Talebi gönder",
      sending: "Gönderiliyor…",
      ok: "Teşekkürler, talebiniz ulaştı. En kısa sürede dönüş yapacağım.",
      failed: "Talep şu an gönderilemedi. Lütfen WhatsApp’tan ya da info@bariscilak.dev adresinden ulaşın.",
      note: "Bilgileriniz yalnızca talebinize yanıt verebilmem için bana e-postayla iletilir, sitede saklanmaz.",
    },
    problem: "Problem",
    solution: "Çözüm",
    architecture: "Mimari",
    challenges: "Zorluklar",
    lessons: "Çıkardığım dersler",
    technologies: "Kullanılan teknolojiler",
    allProjects: "Tüm projeler",
    next: "Sıradaki proje",
  },
  en: {
    title: "Barış Çilak | Computer Engineer",
    description:
      "Barış Çilak is a computer engineer building web applications, backend services, GIS dashboards, automations and AI-powered systems.",
    home: "Barış Çilak home page",
    skip: "Skip to content",
    menu: "Open menu",
    nav: "Main menu",
    projects: "Projects",
    about: "About",
    stack: "Technologies",
    cta: "Describe your project",
    whatsappMessage: "Hi Barış, I’d like to talk about a project.",
    otherLocale: "Türkçe",
    role: "Computer engineer",
    headline: "I turn scattered work into systems that run.",
    intro:
      "Hi, I’m Barış. I build web applications, backend services, map-based dashboards and automations.",
    seeProjects: "See projects",
    pattern: "Pattern: the name Barış in binary. Click to turn it into the words Barış Çilak.",
    details: "Details",
    aboutBody: [
      "Operations tracked in Excel, data sources that don’t talk to each other, messages repeated by hand every day: this is the kind of work I deal with most. I turn it into a dashboard, an API or a flow that runs on its own.",
      "I don’t look at a project only from the code side. I think about how to model the problem, how to manage the data, how to make the user’s job easier and how the system will hold up in production.",
    ],
    contactTitle: "Have a project in mind?",
    contactBody: "Write a few sentences about what you want to do. Let’s talk through what is possible.",
    whatsappCta: "Message on WhatsApp",
    orEmail: "or email:",
    form: {
      name: "Your name",
      email: "Your email",
      message: "Tell me briefly about your project",
      submit: "Send request",
      sending: "Sending…",
      ok: "Thanks, your request has arrived. I’ll get back to you soon.",
      failed: "The request could not be sent right now. Please reach me on WhatsApp or at info@bariscilak.dev.",
      note: "Your details are only emailed to me so I can reply to your request. They are not stored on this site.",
    },
    problem: "Problem",
    solution: "Solution",
    architecture: "Architecture",
    challenges: "Challenges",
    lessons: "What I learned",
    technologies: "Technologies used",
    allProjects: "All projects",
    next: "Next project",
  },
};
