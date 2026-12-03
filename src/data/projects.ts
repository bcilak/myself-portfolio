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
  year: number;
  technologies: string[];
}

/** Ana sayfada bu sırayla listelenir; ilki geniş kartta gösterilir. */
export const projects: Project[] = [
  {
    slug: "ai-assistant-platform",
    year: 2026,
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
        "FastAPI arka ucu, LangChain ile kurulmuş bir RAG (getirme destekli üretim) hattı çalıştırıyor. Belgeler ve web sayfaları parçalara bölünüp ChromaDB’de vektör olarak saklanıyor. Arama, anlamsal benzerlik ile anahtar kelime (BM25) sonuçlarını birleştiriyor. Dil modeli olarak OpenAI, Google Gemini ya da Anthropic Claude seçilebiliyor. Site tarama ve eğitim işleri Celery ve Redis ile arka planda yürüyor. WooCommerce, Shopify, Ticimax ve IdeaSoft bağlantıları asistanın güncel ürün bilgisine ulaşmasını sağlıyor. Yönetim paneli Next.js ile yazıldı.",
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
        "A FastAPI backend runs a RAG (retrieval-augmented generation) pipeline built with LangChain. Documents and web pages are split into chunks and stored as vectors in ChromaDB. Search combines semantic similarity with keyword (BM25) results. The language model can be OpenAI, Google Gemini or Anthropic Claude. Crawling and training jobs run in the background with Celery and Redis. WooCommerce, Shopify, Ticimax and IdeaSoft connections give the assistant current product information. The admin panel is built with Next.js.",
      challenges:
        "Each business’s data had to stay separate, and the assistant had to answer only from that business’s knowledge. Every channel has its own message format and rules, so fitting them into one conversation model was a job of its own.",
      lessons:
        "How data is chunked and searched matters more for answer quality than which model is used. Combining semantic and keyword search helps with questions that need exact matches, such as product codes and brand names.",
    },
  },
  {
    slug: "cbs-spatial-decision-support-system",
    year: 2026,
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
    slug: "whatsapp-ai-chatbot",
    year: 2024,
    technologies: ["Python", "FastAPI", "OpenAI API", "WhatsApp Business API", "PostgreSQL", "Redis", "Docker"],
    tr: {
      title: "WhatsApp Yapay Zeka Botu",
      summary:
        "Sık sorulan soruları yanıtlayan, randevu planlayan ve zor soruları insana aktaran WhatsApp botu.",
      problem:
        "Müşteri destek ekibi tekrarlayan sorularla boğuşuyordu. Yanıt süreleri uzuyor, memnuniyet düşüyordu.",
      solution:
        "Özel bilgi tabanı ve konuşma belleği olan, OpenAI GPT-4 kullanan bir sohbet botu geliştirdim. Bot rutin soruları üstleniyor, karmaşık olanları temsilciye aktarıyor.",
      architecture:
        "FastAPI, WhatsApp Business API’den gelen webhook mesajlarını karşılıyor. Her mesaj sırayla niyet sınıflandırması, bilgi tabanı araması, GPT-4 yanıtı ve teslim adımlarından geçiyor. Redis konuşma bağlamını önbellekte tutuyor, PostgreSQL konuşma geçmişini ve kullanıcı profillerini saklıyor.",
      challenges:
        "Yanıt süresini 2 saniyenin altında tutarken oturumlar arasında bağlamı korumak gerekiyordu. WhatsApp’ın hız sınırlarını ve tekrar gelen mesajları da yönetmek zorundaydım.",
      lessons:
        "Tutarlı yanıt için prompt tasarımının ne kadar belirleyici olduğunu gördüm. Redis, bağlamı hızlı okumak için vazgeçilmez oldu. Doğru webhook doğrulaması ciddi güvenlik sorunlarını baştan önlüyor.",
    },
    en: {
      title: "WhatsApp AI Chatbot",
      summary:
        "A WhatsApp bot that answers common questions, schedules appointments and hands difficult ones to a person.",
      problem:
        "The customer support team was overwhelmed by repetitive questions. Response times grew and satisfaction dropped.",
      solution:
        "I built a chatbot on OpenAI GPT-4 with a custom knowledge base and conversation memory. It takes on routine questions and passes complex ones to an agent.",
      architecture:
        "FastAPI receives webhook messages from the WhatsApp Business API. Each message goes through intent classification, knowledge base retrieval, GPT-4 completion and delivery. Redis caches conversation context, and PostgreSQL stores conversation history and user profiles.",
      challenges:
        "The bot had to keep context across sessions while staying under 2 seconds of response time. I also had to handle WhatsApp’s rate limits and duplicate messages.",
      lessons:
        "I saw how much prompt design decides output consistency. Redis proved essential for fast context retrieval. Proper webhook validation prevents serious security issues from the start.",
    },
  },
  {
    slug: "ai-speech-to-text-platform",
    year: 2024,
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
    year: 2024,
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
    year: 2024,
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
