# bariscilak.dev

Barış Çilak'ın kişisel portfolyosu. Astro ile üretilen statik bir site; veritabanı, sunucu kodu ve ortam değişkeni yok. Görsel dil birsıfır tasarım sisteminden gelir.

## Çalıştırma

Node.js 22.12 veya üstü gerekir.

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/ klasörüne statik çıktı
npm run preview  # çıktıyı Cloudflare ortamında yerelde dener
npm run deploy   # Cloudflare'e yayınlar
```

## İçerik

- `src/data/site.ts`: kişi bilgileri, arayüz metinleri (TR/EN), teknolojiler
- `src/data/projects.ts`: projeler (TR/EN)
- `src/styles/global.css`: tasarım token'ları ve stiller

`site.ts` içindeki `email` alanı boşken iletişim düğmesi LinkedIn'e gider.

## Cloudflare'de yayınlama

**Git ile:** Cloudflare panelinde Workers & Pages bölümünden bu depoyu içe aktarın. Build komutu `npm run build`, deploy komutu `npx wrangler deploy`. Sonraki her push otomatik yayınlanır.

**Elle:** `npx wrangler login`, ardından `npm run deploy`.

Alan adı, Worker'ın Settings > Domains & Routes bölümünden bağlanır. Eski adreslerin yönlendirmeleri `public/_redirects`, HTTP başlıkları `public/_headers` dosyasındadır.
