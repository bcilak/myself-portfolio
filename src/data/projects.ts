import type { Locale } from "./site";

interface ProjectText {
  title: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  challenges: string;
  lessons: string;
}

export interface Project extends Record<Locale, ProjectText> {
  slug: string;
  technologies: string[];
}

/** Ana sayfada bu sırayla listelenir; ilki geniş kartta gösterilir. */
export const projects: Project[] = [
  {
    slug: "ai-assistant-platform",
    technologies: ["Python", "FastAPI", "LangChain", "ChromaDB", "Celery", "Redis", "Next.js", "WhatsApp Business API"],
    tr: {
      title: "Akıllı Yapay Zeka Asistanları",
      summary:
        "İşletmelerin kendi verileriyle eğittiği, web sitesinde, WhatsApp’ta ve Instagram’da müşterilere yanıt veren yapay zeka asistanı platformu.",
      problem:
        "İşletmelere web sitesinden, WhatsApp’tan ve Instagram’dan sürekli aynı sorular geliyor: ürün, fiyat, stok, sipariş. Her kanalı ayrı takip etmek zaman alıyor, mesai dışında gelen sorular yanıtsız kalıyor. Hazır botlar işletmenin kendi bilgisini bilmediği için genel ve çoğu zaman yanlış yanıtlar veriyor.",
      solution:
        "Her işletmenin kendi asistanını kurabildiği bir platform geliştirdim. Asistan yüklenen belgelerden, taranan web sayfalarından ve bağlı e-ticaret mağazasından öğreniyor. Web sitesine eklenen sohbet penceresinden, WhatsApp’tan ve Instagram’dan gelen mesajlara bu bilgiyle yanıt veriyor. Bütün konuşmalar tek bir gelen kutusunda toplanıyor.",
      architecture:
        "FastAPI arka ucu, LangChain ile kurulmuş bir RAG (getirme destekli üretim) hattı çalıştırıyor. Belgeler ve web sayfaları parçalara bölünüp ChromaDB’de vektör olarak saklanıyor. Arama, anlamsal benzerlik ile anahtar kelime (BM25) sonuçlarını birleştiriyor. Dil modeli olarak OpenAI, Google Gemini ya da Anthropic Claude seçilebiliyor. Site tarama ve eğitim işleri Celery ve Redis ile arka planda yürüyor. Yaygın e-ticaret altyapılarıyla kurulan bağlantılar asistanın güncel ürün bilgisine ulaşmasını sağlıyor. Yönetim paneli Next.js ile yazıldı.",
      challenges:
        "Her işletmenin verisini ayrı tutmak ve asistanın yalnızca o işletmenin bilgisiyle yanıt vermesini sağlamak gerekiyordu. Kanalların mesaj biçimleri ve kuralları farklı olduğu için hepsini tek bir konuşma yapısına oturtmak da ayrı bir işti.",
      lessons:
        "Yanıt kalitesini model seçiminden çok verinin nasıl parçalandığı ve arandığı belirliyor. Anlamsal aramayı anahtar kelime aramasıyla birleştirmek, ürün kodu ve marka adı gibi tam eşleşme isteyen sorularda işe yarıyor.",
    },
    en: {
      title: "Smart AI Assistants",
      summary:
        "A platform for AI assistants that businesses train on their own data and that answer customers on their website, WhatsApp and Instagram.",
      problem:
        "Businesses keep getting the same questions on their website, WhatsApp and Instagram: products, prices, stock, orders. Following each channel separately takes time, and questions that arrive after hours go unanswered. Off-the-shelf bots don’t know the business, so their answers are generic and often wrong.",
      solution:
        "I built a platform where each business can set up its own assistant. The assistant learns from uploaded documents, crawled web pages and the connected online store. It uses that knowledge to answer messages from a chat window on the website, WhatsApp and Instagram. All conversations land in a single inbox.",
      architecture:
        "A FastAPI backend runs a RAG (retrieval-augmented generation) pipeline built with LangChain. Documents and web pages are split into chunks and stored as vectors in ChromaDB. Search combines semantic similarity with keyword (BM25) results. The language model can be OpenAI, Google Gemini or Anthropic Claude. Crawling and training jobs run in the background with Celery and Redis. Connections to popular e-commerce platforms give the assistant current product information. The admin panel is built with Next.js.",
      challenges:
        "Each business’s data had to stay separate, and the assistant had to answer only from that business’s knowledge. Every channel has its own message format and rules, so fitting them into one conversation model was a job of its own.",
      lessons:
        "How data is chunked and searched matters more for answer quality than which model is used. Combining semantic and keyword search helps with questions that need exact matches, such as product codes and brand names.",
    },
  },
  {
    slug: "production-inventory-system",
    technologies: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "Pandas", "Google Gemini", "Docker", "Nginx"],
    tr: {
      title: "Üretim ve Stok Yönetim Sistemi",
      summary:
        "Bir üretim firması için stoğu, depoları, üretim hatlarını ve satın almayı QR kodla takip eden yönetim sistemi.",
      problem:
        "Üretimde stok giriş ve çıkışları, depo yerleri, sayımlar ve üretim tüketimi tek yerden görülmeliydi. Hangi malzemenin nerede ve ne kadar olduğu net olmadığında satın alma kritik stoğu geç fark ediyor, sayım farkları da elle düzeltiliyor.",
      solution:
        "Ürün, depo ve üretim hattı yönetimini tek sistemde topladım. Her ürünün bir QR kodu var: giriş, çıkış, depo transferi ve sayım QR okutarak yapılıyor. Sayım farkları analiz edilip stoğa otomatik işleniyor. Satın alma birimi için ayrı bir uygulama yazdım. Bu uygulama kritik stokları ana sistemden API ile alıyor ve tedarikçi siparişlerini yönetiyor, satın alma personeli stok sistemine erişmiyor. Raporlardaki yapay zeka asistanına stok verisi hakkında doğal dilde soru sorulabiliyor.",
      architecture:
        "Flask uygulaması SQLAlchemy ile PostgreSQL üzerinde çalışıyor. Şema değişiklikleri Flask-Migrate ile yönetiliyor. API Swagger ile belgelendi ve satın alma uygulaması bu API üzerinden bağlanıyor. Raporlar Excel’e aktarılabiliyor. Yapay zeka asistanı Google Gemini kullanıyor. Sistem Docker ve Nginx ile sunucuya kurulacak şekilde paketlendi.",
      challenges:
        "Depo, raf ve üretim hattı arasındaki her hareketin stok miktarını doğru güncellemesi gerekiyordu. Satın almayı ayrı bir uygulamada tutmak, iki sistem arasında güvenli ve sınırlı bir API sözleşmesi kurmayı gerektirdi.",
      lessons:
        "Sahadaki kullanıcı için en hızlı arayüz form doldurmak değil, QR okutmak. Yetkileri ayrı uygulamalarla bölmek, tek uygulamada karmaşık rol kuralları kurmaktan daha güvenli.",
    },
    en: {
      title: "Production and Inventory System",
      summary:
        "A management system for a manufacturer that tracks stock, warehouses, production lines and purchasing with QR codes.",
      problem:
        "Stock movements, warehouse locations, counts and production consumption needed to be visible in one place. When it is unclear what material is where and in what quantity, purchasing notices critical stock late and count differences are fixed by hand.",
      solution:
        "I brought product, warehouse and production line management into one system. Every product has a QR code: receipts, issues, warehouse transfers and counts are done by scanning it. Count differences are analyzed and applied to stock automatically. I wrote a separate app for the purchasing team. It pulls critical stock from the main system over an API and manages supplier orders, and purchasing staff never access the stock system. An AI assistant in the reports section answers natural-language questions about stock data.",
      architecture:
        "A Flask application runs on PostgreSQL through SQLAlchemy. Schema changes are managed with Flask-Migrate. The API is documented with Swagger, and the purchasing app connects through it. Reports can be exported to Excel. The AI assistant uses Google Gemini. The system is packaged with Docker and Nginx for server deployment.",
      challenges:
        "Every movement between warehouses, shelves and production lines had to update stock quantities correctly. Keeping purchasing in a separate app required a secure, limited API contract between the two systems.",
      lessons:
        "For people on the shop floor, scanning a QR code is faster than any form. Splitting permissions across separate apps is safer than building complex role rules into one.",
    },
  },
  {
    slug: "sales-approval-system",
    technologies: ["React", "TypeScript", "Node.js", "Express", "SQLite", "Zod", "WebAuthn", "Docker"],
    tr: {
      title: "Satış ve Sipariş Onay Sistemi",
      summary:
        "Satış taslağından yönetici onayına, çek-senet takibinden sevkiyata kadar satış sürecini tek yerde yöneten sistem.",
      problem:
        "Satış, yönetim, muhasebe ve sevkiyat ekipleri aynı siparişin farklı aşamalarıyla ilgileniyor. Kimin neyi onayladığı, ödemenin nasıl planlandığı ve neyin sevk edildiği tek yerden görülemediğinde hata ve gecikme kaçınılmaz oluyor.",
      solution:
        "Satışçı müşteriyi ve ürünleri seçip KDV, döviz ve vade planıyla bir sipariş taslağı hazırlıyor ve yöneticiye onaya gönderiyor. Yönetici onaylıyor, reddediyor ya da düzeltme istiyor. Kimse kendi talebini onaylayamıyor. Onaylanan siparişten çek-senet planı ve parçalı sevkiyat oluşuyor. Muhasebe tahsilatı, sevkiyat ekibi teslimatı aynı kayıt üzerinden işliyor.",
      architecture:
        "React ve TypeScript arayüzü Node.js/Express API ile konuşuyor. Veriler Node.js’in yerleşik SQLite desteğiyle saklanıyor ve bütünlüğü doğrulanarak yedekleniyor. Yetki kontrolü sunucu tarafında, rol ve ekran izinleriyle yapılıyor. Her karar değiştirilemez bir denetim kaydına yazılıyor. Girişte geçiş anahtarı (WebAuthn) desteği var. Muhasebe ve ERP yazılımlarına e-Belge göndermek için bir adaptör kuyruğu hazırlandı.",
      challenges:
        "Onaylanmış bir siparişin değişmesi gerektiğinde asıl kaydı bozmadan ayrı bir revizyon talebi açmak gerekiyordu. Çek ve senetlerin portföy, banka, ciro ve protesto gibi her durumu ayrı bir hareket olarak modellendi.",
      lessons:
        "Onay akışlarında asıl iş kuralı yazmak değil, istisnaları baştan tanımlamak. Testleri canlı veriden tamamen ayrı, geçici veritabanlarıyla çalıştırmak hem hızlı hem güvenli geliştirme sağladı.",
    },
    en: {
      title: "Sales and Order Approval System",
      summary:
        "A system that runs the whole sales process in one place, from draft orders and manager approval to cheque tracking and shipping.",
      problem:
        "Sales, management, accounting and shipping teams each deal with a different stage of the same order. When nobody can see in one place who approved what, how payment is planned and what has shipped, errors and delays are inevitable.",
      solution:
        "A salesperson picks the customer and products, prepares a draft order with VAT, currency and payment terms, and sends it to a manager. The manager approves, rejects or asks for changes. Nobody can approve their own request. An approved order generates a cheque and promissory note plan and partial shipments. Accounting records collections and the shipping team records deliveries on the same record.",
      architecture:
        "A React and TypeScript interface talks to a Node.js/Express API. Data is stored with Node.js’s built-in SQLite support and backed up with integrity checks. Permissions are enforced on the server through roles and screen-level access. Every decision is written to an immutable audit log. Sign-in supports passkeys (WebAuthn). An adapter queue is in place for sending e-documents to accounting and ERP software.",
      challenges:
        "When an approved order had to change, a separate revision request was needed so the original record stayed intact. Every state of a cheque or promissory note, such as portfolio, bank, endorsement and protest, was modeled as its own movement.",
      lessons:
        "In approval workflows, the real work is not writing the rule but defining the exceptions up front. Running tests on temporary databases, fully separate from live data, made development both fast and safe.",
    },
  },
  {
    slug: "mobile-app-ai-platform",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Drizzle ORM", "Vercel AI SDK", "Kotlin", "Swift"],
    tr: {
      title: "Mobil Uygulama ve Yapay Zeka Asistanı Platformu",
      summary:
        "Bir mobil uygulamanın tanıtım sitesini, yönetim panelini ve yapay zeka asistanını tek uygulamada birleştiren platform.",
      problem:
        "Mobil uygulamanın içeriği düzenlenebilen bir tanıtım sitesine, yasal metinlere, kullanıcı sorularını yanıtlayan bir asistana ve bunları yöneten bir panele ihtiyacı vardı. Sağlıkla ilgili kişisel bilgiler işlendiği için KVKK uyumu baştan düşünülmeliydi.",
      solution:
        "Tek bir Next.js uygulaması üç işi yapıyor: tanıtım sitesi, yönetim paneli ve mobil uygulamada ya da web sitelerinde açılan yapay zeka asistanı. Panelden içerik düzenleniyor, asistan eğitiliyor, konuşmalar ve geri bildirimler izleniyor. Asistanın sürümleri yayınlanıp gerektiğinde geri alınabiliyor. Mobil uygulamanın sunucusu asistanla panelde üretilen bir anahtarla güvenli biçimde konuşuyor.",
      architecture:
        "Next.js uygulaması PostgreSQL’i Drizzle ORM ile kullanıyor. Asistanın bilgi tabanı pgvector ile aranıyor. Vercel AI SDK sayesinde OpenAI, Google ve Anthropic modelleri arasında geçiş yapılabiliyor. Yüklenen PDF ve Word belgeleri metne çevrilip eğitime katılıyor, fotoğraflar S3 uyumlu depolamada tutuluyor. Mobil uygulamalar için Kotlin ve Swift ile bir WebView SDK’sı yazıldı. Uygulama Docker ile paketleniyor.",
      challenges:
        "Kullanıcının sağlıkla ilgili hassasiyetleri, ayrı ve sürümlenmiş bir açık rıza olmadan modele gönderilmemeliydi. Rıza metni panelden değiştirilebildiği için hangi sürümün onaylandığı da kaydedilmeliydi.",
      lessons:
        "Kişisel veriyle çalışan yapay zeka özelliklerinde gizlilik kuralları sonradan eklenemiyor, veri akışına baştan yerleştirilmeli. Sahte model ve sahte servislerle uçtan uca test, gerçek API anahtarı olmadan güvenle geliştirmeyi mümkün kıldı.",
    },
    en: {
      title: "Mobile App and AI Assistant Platform",
      summary:
        "A platform that combines a mobile app’s website, admin panel and AI assistant in a single application.",
      problem:
        "The mobile app needed a website with editable content, legal pages, an assistant that answers user questions and a panel to manage all of it. Because health-related personal data is involved, privacy compliance (KVKK, Turkey’s data protection law) had to be designed in from the start.",
      solution:
        "A single Next.js application does three jobs: the website, the admin panel and an AI assistant that opens inside the mobile app or on other websites. From the panel, staff edit content, train the assistant and review conversations and feedback. Assistant versions can be published and rolled back. The mobile app’s backend talks to the assistant securely with a key generated in the panel.",
      architecture:
        "The Next.js application uses PostgreSQL through Drizzle ORM. The assistant’s knowledge base is searched with pgvector. The Vercel AI SDK allows switching between OpenAI, Google and Anthropic models. Uploaded PDF and Word documents are converted to text for training, and photos are kept in S3-compatible storage. A WebView SDK was written in Kotlin and Swift for the mobile apps. The application is packaged with Docker.",
      challenges:
        "A user’s health sensitivities must never reach the model without separate, versioned explicit consent. Since the consent text can be edited in the panel, the system also had to record which version was accepted.",
      lessons:
        "In AI features that handle personal data, privacy rules cannot be bolted on later. They have to be built into the data flow from the start. End-to-end tests against a mock model and mock services made it possible to develop safely without real API keys.",
    },
  },
  {
    slug: "visitor-management-system",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Vite", "Tailwind CSS"],
    tr: {
      title: "Ziyaretçi Yönetim Sistemi",
      summary:
        "Bir üretim tesisi için tablet kiosktan kayıt alan, dijital imza toplayan ve KVKK araçları içeren ziyaretçi yönetim sistemi.",
      problem:
        "Tesise gelen ziyaretçilerin kaydı, imzası ve kişisel verilerinin KVKK’ya uygun saklanması elle yürütüldüğünde hem zaman alıyor hem de denetlenmesi zorlaşıyor.",
      solution:
        "Ziyaretçi girişte tablet kioska bilgilerini yazıyor, gideceği alanı seçiyor ve dijital olarak imzalıyor. Görevli kimlik kontrolünü yapıyor. Yönetim tarafında günlük, haftalık ve aylık raporlar ile yoğun saatleri ve ortalama ziyaret süresini gösteren bir analiz paneli var. KVKK ekranından bir kişinin kayıtları bulunup anonimleştirilebiliyor ya da silinebiliyor. Süresi dolan kayıtlar saklama politikasına göre otomatik temizleniyor. Arayüz Türkçe ve İngilizce.",
      architecture:
        "React ön yüzü Vite ile derleniyor, Node.js/Express API PostgreSQL’e bağlanıyor. PIN doğrulaması sunucu tarafında yapılıyor ve oturum HttpOnly çerezle tutuluyor. Yönetici girişinde isteğe bağlı iki adımlı doğrulama (TOTP) var. Girişler, ayar değişiklikleri ve KVKK işlemleri IP adresiyle birlikte denetim kaydına yazılıyor. Raporlar Excel uyumlu CSV ve PDF olarak alınabiliyor.",
      challenges:
        "Kiosk herkese açık bir cihazda çalıştığı için personel ve yönetici yetkilerini cihazdan bağımsız olarak sunucu tarafında ayırmak gerekiyordu. Türkçe karakterlerin Excel’de bozulmaması için CSV dışa aktarımı UTF-16LE ile yapıldı.",
      lessons:
        "KVKK uyumu bir belge olarak değil, ürünün bir özelliği olarak tasarlandığında çok daha kolay yönetiliyor. Sahadaki cihazlarda sade bir akış, özellik sayısından daha önemli.",
    },
    en: {
      title: "Visitor Management System",
      summary:
        "A visitor management system for a production facility with tablet kiosk check-in, digital signatures and data protection tools.",
      problem:
        "Recording visitors, collecting their signatures and storing their personal data in line with KVKK (Turkey’s data protection law) takes time and is hard to audit when done by hand.",
      solution:
        "On arrival, visitors enter their details on a tablet kiosk, choose the area they are visiting and sign digitally. Staff check their ID. Managers get daily, weekly and monthly reports and an analytics panel showing peak hours and average visit length. From the data protection screen, a person’s records can be found and anonymized or deleted. Expired records are cleaned up automatically under a retention policy. The interface is in Turkish and English.",
      architecture:
        "The React frontend is built with Vite, and a Node.js/Express API connects to PostgreSQL. PIN checks happen on the server, and sessions use HttpOnly cookies. Admin sign-in supports optional two-factor authentication (TOTP). Sign-ins, settings changes and data protection actions are written to an audit log with IP addresses. Reports can be exported as Excel-compatible CSV and PDF.",
      challenges:
        "Because the kiosk runs on a shared device, staff and admin permissions had to be separated on the server, independent of the device. CSV exports use UTF-16LE so Turkish characters display correctly in Excel.",
      lessons:
        "Data protection is much easier to manage when it is designed as a product feature rather than a document. On shared devices in the field, a simple flow matters more than the number of features.",
    },
  },
  {
    slug: "cbs-spatial-decision-support-system",
    technologies: ["Next.js", "React", "TypeScript", "MongoDB", "Leaflet", "GeoJSON", "Tailwind CSS"],
    tr: {
      title: "CBS Konumsal Karar Destek Sistemi",
      summary:
        "Saha verilerini harita üzerinde toplayan, filtreleyen ve rapora dönüştüren coğrafi bilgi sistemi (CBS).",
      problem:
        "Konuma bağlı operasyon verileri manuel listelerde, yerel dosyalarda ve kopuk saha notlarında duruyordu. Bölgelerin durumunu görmek, lokasyonları karşılaştırmak, işleri önceliklendirmek ve güvenilir rapor üretmek zordu.",
      solution:
        "Harita merkezli bir platform geliştirdim. Kayıtlar konumlarıyla birlikte görüntüleniyor, filtreleniyor, detaylandırılıyor ve rapora dönüşüyor.",
      architecture:
        "Ön yüzde etkileşimli harita, bölge filtreleri, katman kontrolleri, detay panelleri ve yönetim ekranları var. Veriler MongoDB’de modelleniyor ve Next.js API route’ları üzerinden yönetiliyor. GeoJSON uyumlu yapı, yeni harita katmanlarına ve dış CBS entegrasyonlarına açık.",
      challenges:
        "En büyük zorluk, ham coğrafi veriyi herkesin rahat kullanabileceği bir ekrana çevirmekti. Arayüz günlük kullanıcı için sade kalırken katmanları, detaylı kayıtları ve filtreleri de taşımalıydı.",
      lessons:
        "Konumsal veri modellemeyi ve harita tabanlı arayüz düşünmeyi bu projede pekiştirdim. Karmaşık bilgiyi sade göstermek, yeni özellik eklemekten daha çok emek istiyor.",
    },
    en: {
      title: "GIS Spatial Decision Support System",
      summary:
        "A geographic information system (GIS) that collects field data on a map, filters it and turns it into reports.",
      problem:
        "Location-based operational data was scattered across manual lists, local files and disconnected field notes. It was hard to see what was happening in each region, compare locations, prioritize work and produce reliable reports.",
      solution:
        "I built a map-first platform. Records are viewed with their location, filtered, detailed and turned into reports.",
      architecture:
        "The frontend has an interactive map, region filters, layer controls, detail panels and admin screens. Data is modeled in MongoDB and managed through Next.js API routes. GeoJSON-compatible structures keep the system open to new map layers and external GIS integrations.",
      challenges:
        "The main challenge was turning raw geographic data into a screen anyone can use comfortably. The interface had to stay simple for daily users while still supporting layers, detailed records and filtering.",
      lessons:
        "This project strengthened my spatial data modeling and map-based interface thinking. Showing complex information simply takes more effort than adding another feature.",
    },
  },
  {
    slug: "accessible-education-modules",
    technologies: ["Eleventy", "Nunjucks", "Markdown", "Node.js", "Playwright", "axe-core"],
    tr: {
      title: "Erişilebilir Dijital Eğitim Modülleri",
      summary:
        "Engelli yetişkinler için QR ve NFC ile açılan, kolay okunur metin, işaret dili ve sesli anlatım içeren Gelibolu barış eğitimi modülleri.",
      problem:
        "Bir üniversite ile belediye kent konseyinin ortak yürüttüğü barış eğitimi projesinin içeriği, farklı engel gruplarındaki yetişkinlerin erişebileceği biçimde sunulmalıydı. Altı modül, iki dil, kolay okunur sürümler, işaret dili videoları, seslendirmeler ve basılı materyaller tek bir kaynaktan, onay süreciyle birlikte üretilmeliydi.",
      solution:
        "Tüm içeriği tek kaynaktan üreten bir sistem kurdum. Altı modül Türkçe ve İngilizce olarak, kolay okunur sürümleri, Türk İşaret Dili videoları, altyazıları ve sesli anlatımlarıyla yayımlanıyor. Fiziksel istasyonlardaki QR ve NFC etiketleri ilgili modülü açıyor. Aynı veriden büyük punto PDF’ler, Braille ve eğitimci yayınları üretiliyor. Medya yükleme ve onay için bir yönetim paneli var. Onaylanmamış her sayfada taslak uyarısı görünüyor.",
      architecture:
        "Site Eleventy ile Markdown ve Nunjucks şablonlarından üretiliyor. Modül bilgileri tek bir veri dosyasında duruyor; web sayfaları, QR kodları ve basılı çıktılar buradan besleniyor. Denetim betikleri kelime sınırlarını, kolay okunur metinlerdeki cümle uzunluğunu, eksik altyazı ve medyayı kontrol ediyor. Erişilebilirlik Playwright ve axe-core ile otomatik test ediliyor.",
      challenges:
        "Kolay okunur metin kurallarına uymak için içerik her değişiklikte otomatik denetlenmeliydi. Üniversitenin içerik onayı, içerik ekibinin üretimi ve teknik yayın aynı iş akışına oturtulmalıydı.",
      lessons:
        "Erişilebilirlik tasarımın sonunda eklenen bir katman değil. İçerik, medya ve arayüz aynı kurallardan beslendiğinde sürdürülebilir oluyor.",
    },
    en: {
      title: "Accessible Digital Learning Modules",
      summary:
        "Gallipoli peace education modules for adults with disabilities, opened by QR and NFC, with easy-read text, sign language and audio narration.",
      problem:
        "A peace education project run jointly by a university and a city council had to present its content in a way adults with different disabilities could access. Six modules in two languages, with easy-read versions, sign language videos, narration and printed materials, had to be produced from a single source with an approval process.",
      solution:
        "I built a system that produces all content from a single source. Six modules are published in Turkish and English, with easy-read versions, Turkish Sign Language videos, captions and audio narration. QR and NFC tags at physical stations open the matching module. Large-print PDFs, Braille and educator publications are generated from the same data. An admin panel handles media uploads and approvals, and every unapproved page shows a draft notice.",
      architecture:
        "The site is generated with Eleventy from Markdown and Nunjucks templates. Module details live in a single data file that feeds the web pages, QR codes and printed output. Check scripts verify word limits, sentence length in easy-read text, and missing captions and media. Accessibility is tested automatically with Playwright and axe-core.",
      challenges:
        "To follow easy-read rules, content had to be checked automatically on every change. The university’s content approval, the content team’s production and the technical publishing had to fit into one workflow.",
      lessons:
        "Accessibility is not a layer added at the end of design. It becomes sustainable when content, media and interface are driven by the same rules.",
    },
  },
  {
    slug: "ai-speech-to-text-platform",
    technologies: ["Python", "FastAPI", "OpenAI Whisper", "WebSocket", "PostgreSQL", "React", "Docker"],
    tr: {
      title: "Ses-Metin Platformu",
      summary:
        "Toplantı ve çağrıları gerçek zamanlı yazıya döken, konuşmacıları ayıran ve özet çıkaran platform.",
      problem:
        "Toplantı ve çağrıların doğru, gerçek zamanlı dökümüne ihtiyaç vardı. Mevcut çözümler ya pahalıydı ya da Türkçede hatalıydı.",
      solution:
        "OpenAI Whisper’ın etrafına konuşmacı tanıma, duygu analizi ve otomatik özetleme adımlarından oluşan bir işlem hattı kurdum.",
      architecture:
        "WebSocket sunucusu sesi parçalar halinde alıyor, Redis’te sıraya koyuyor ve Whisper’ı GPU üzerinde çalıştırıyor. Dil işleme hattı metinden varlıkları, duyguyu ve özeti çıkarıyor. Sonuçlar yine WebSocket ile anında kullanıcıya dönüyor.",
      challenges:
        "Whisper’ı gerçek zamanlı çalıştırmak, doğruluk ile gecikme arasında dikkatli bir parçalama stratejisi istedi. Konuşmacı ayrıştırma da özel ses temsilleri eğitmeyi gerektirdi.",
      lessons:
        "GPU kaynağını iyi yönetmek maliyeti doğrudan belirliyor. Gürültü azaltma ve ses seviyesi eşitleme gibi ön işlemler Whisper’ın doğruluğunu belirgin biçimde artırıyor.",
    },
    en: {
      title: "Speech-to-Text Platform",
      summary:
        "A platform that transcribes meetings and calls in real time, separates speakers and writes summaries.",
      problem:
        "Teams needed accurate, real-time transcripts of meetings and calls. Existing solutions were either expensive or inaccurate in Turkish.",
      solution:
        "I built a pipeline around OpenAI Whisper with speaker identification, sentiment analysis and automatic summarization steps.",
      architecture:
        "A WebSocket server receives audio in chunks, queues them in Redis and runs Whisper on a GPU. The language pipeline extracts entities, sentiment and a summary. Results stream back to the user over WebSocket.",
      challenges:
        "Running Whisper in real time required a careful chunking strategy to balance accuracy and latency. Speaker diarization also required training custom embeddings.",
      lessons:
        "Managing GPU resources well directly decides the cost. Preprocessing such as noise reduction and normalization clearly improves Whisper’s accuracy.",
    },
  },
  {
    slug: "automation-pipeline-engine",
    technologies: ["Node.js", "Express", "React", "PostgreSQL", "Redis", "Docker"],
    tr: {
      title: "Otomasyon Motoru",
      summary:
        "CRM, ERP ve e-posta araçlarını kod yazmadan birbirine bağlayan görsel iş akışı düzenleyicisi.",
      problem:
        "Ekipler birbirine bağlı olmayan sistemler arasında saatlerce elle veri giriyordu. Her entegrasyon talebi BT ekibinde sıra bekliyordu.",
      solution:
        "Hazır bağlantılar içeren görsel bir iş akışı düzenleyicisi geliştirdim. İş birimleri sistemler arası akışları kendileri kurabiliyor.",
      architecture:
        "React tabanlı sürükle-bırak düzenleyici, akış tanımlarını Node.js motoruna gönderiyor. Akışlar PostgreSQL’de JSON olarak, yönlü adım grafı biçiminde saklanıyor. İşçi süreçler adımları yeniden deneme ve hata yönetimiyle çalıştırıyor, her adımın kaydını tutuyor.",
      challenges:
        "Dış API’lere bağlı, uzun süren akışlarda güvenilir yeniden deneme ve hata kurtarma kurmak karmaşıktı. Her sağlayıcının hız sınırı farklı olduğu için ayrı bir kısıtlama katmanı gerekti.",
      lessons:
        "Olay güdümlü mimari, düzenli yoklamaya göre çok daha güvenilir. Anlaşılır hata mesajları ve görsel hata ayıklama, ek özelliklerden daha değerli.",
    },
    en: {
      title: "Automation Engine",
      summary:
        "A visual workflow editor that connects CRM, ERP and email tools without writing code.",
      problem:
        "Teams spent hours entering data by hand between disconnected systems. Every integration request waited in the IT queue.",
      solution:
        "I built a visual workflow editor with ready-made connectors, so business teams can set up cross-system flows themselves.",
      architecture:
        "A React drag-and-drop editor sends workflow definitions to a Node.js engine. Workflows are stored in PostgreSQL as JSON, in the form of a directed graph of steps. Worker processes run the steps with retries and error handling, and log each one.",
      challenges:
        "Building reliable retries and error recovery for long-running flows that depend on external APIs was complex. Each provider has different rate limits, which required a separate throttling layer.",
      lessons:
        "Event-driven architecture is far more reliable than polling. Clear error messages and visual debugging are more valuable than extra features.",
    },
  },
  {
    slug: "data-processing-etl",
    technologies: ["Python", "Pandas", "Airflow", "SQLAlchemy", "PostgreSQL", "Redis", "Docker"],
    tr: {
      title: "Veri İşleme Altyapısı",
      summary:
        "API, veritabanı ve dosyalardan gelen veriyi toplayan, dönüştüren ve kalitesini denetleyen ETL altyapısı.",
      problem:
        "Eski veri hatları sessizce çöküyor, yönetim panellerine bayat ve yanlış veri gidiyordu.",
      solution:
        "Tüm hatları tek bir ETL altyapısında yeniden yazdım. Günlük tutma, veri kalitesi denetimi ve otomatik uyarılar ekledim.",
      architecture:
        "Günlük çalışmaları Airflow yönetiyor. Python modülleri veriyi kaynaklardan çekiyor, pandas dönüştürüp doğruluyor, SQLAlchemy PostgreSQL’e yüklüyor. Kalite denetimleri ayrı görevler olarak çalışıyor ve anormallikleri yakalıyor.",
      challenges:
        "Kaynak sistemlerde şema değiştiğinde sonraki hatları bozmamak için esnek bir şema kaydı yaklaşımı gerekti.",
      lessons:
        "Ekipler arasındaki veri sözleşmeleri hataların çoğunu önlüyor. Verinin güncelliğini izlemek, hataları izlemek kadar önemli.",
    },
    en: {
      title: "Data Processing Framework",
      summary:
        "An ETL framework that collects data from APIs, databases and files, transforms it and checks its quality.",
      problem:
        "Legacy data pipelines were failing silently and sending stale, incorrect data to management dashboards.",
      solution:
        "I rewrote all pipelines in a single ETL framework, with logging, data quality checks and automatic alerts.",
      architecture:
        "Airflow runs the daily jobs. Python modules pull data from the sources, pandas transforms and validates it, and SQLAlchemy loads it into PostgreSQL. Quality checks run as separate tasks and catch anomalies.",
      challenges:
        "Schema changes in source systems could break downstream pipelines, so a flexible schema registry approach was needed.",
      lessons:
        "Data contracts between teams prevent most failures. Monitoring data freshness is as important as monitoring errors.",
    },
  },
];
