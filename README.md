# EverythingHub

<div align="center">

[![CI](https://github.com/MrSpy00/everythinghub/actions/workflows/ci.yml/badge.svg?style=for-the-badge)](https://github.com/MrSpy00/everythinghub/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-everythinghub.com.tr-8b5cf6?style=for-the-badge&logo=vercel&logoColor=white)](https://www.everythinghub.com.tr/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.0-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.8-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License MIT](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](./LICENSE)

<p align="center">
  <strong>Kayıt ve üyelik gerektirmeyen, gizlilik odaklı çok amaçlı web araçları stüdyosu.</strong><br>
  <em>Zero-login, privacy-first web utilities and developer tools studio.</em>
</p>

<p align="center">
  <a href="#turkce-dokumantasyon">
    <img src="public/flags/flag_tr.svg" alt="Türkçe" width="22" height="15" valign="middle" />
    <strong>Türkçe Dokümantasyon</strong>
  </a>
  &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;
  <a href="#english-documentation">
    <img src="public/flags/flag_gb.svg" alt="English" width="22" height="15" valign="middle" />
    <strong>English Documentation</strong>
  </a>
</p>

---

</div>

<a id="turkce-dokumantasyon"></a>
# <img src="public/flags/flag_tr.svg" alt="Türkçe" width="28" height="19" valign="middle" /> Türkçe Dokümantasyon

## Canlı Uygulama
**[https://www.everythinghub.com.tr/](https://www.everythinghub.com.tr/)**

## Proje Hakkında ve Vizyon

**EverythingHub**, modern web standartları (Next.js 16.3 Turbopack, React 19, Tailwind CSS v4, OGL WebGL, Framer Motion ve Outfit tipografisi) ile inşa edilmiş, kayıt veya üyelik gerektirmeyen, tamamen ücretsiz ve açık kaynaklı bir dijital araçlar stüdyosudur.

Platform, sıradan hazır şablonlar yerine **kreatif stüdyo estetiği**, GPU hızlandırmalı WebGL kromatik nokta dalgaları (Dotted Waves), akışkan takipçi imleç (`UserCursor`), sıvı cam (Liquid Glass) morfizm, yumuşak Gauss difüzyonlu ortam ışımaları, `Ctrl+K` erişimli **Komut Paleti (Command Palette)**, dinamik dairesel ilerleme göstergeli akıllı başa dönme (`ScrollToTop`) motoru ve gerçek fizik simülasyonuyla çalışan **Venom Symbiote Engine v4.0** (`VenomSymbioteEngine`) ile donatılmıştır.

Venom Symbiote Engine, Verlet-yay zinciri fiziği kullanan, elementlerin dış kenar çizgilerinde yılan gibi kayan ipliksi filamentler oluşturan, elementler arası organik köprü geçişleri çizen ve tam uyku/uyanış döngüsüyle optimize edilmiş global bir Canvas 2D motorudur.

### Temel Değerler ve Mühendislik İlkeleri
1. **Sıfır Veri Saklama (Zero Data Retention):** Tüm işlemler tarayıcı tarafında (Web Crypto, Web Audio, HTML5 Canvas, Web Workers) veya anlık bellek üzerinden gerçekleşir. Veritabanı kaydı tutulmaz.
2. **Kayıt / Login / API Key Zorunluluğu Yok:** Kredi kartı, API anahtarı veya e-posta istemez.
3. **İstemci Odaklı Performans:** Next.js 16 Turbopack derleme motoru, `requestIdleCallback` tabanlı WebGL yaşam döngüsü, isteğe bağlı çalışan imleç fiziği ve ağaç-silkelemeli paket içe aktarmaları ile hızlı açılış hedefler.
4. **40+ Aktif Modüler Araç:** Oyun & Yazma, Geliştirici, Ses & Müzik, Video, Görsel, Metin, Hesaplama ve Tasarım kategorilerinde genişletilebilir araç altyapısı.
5. **Türkçe ve İngilizce Arayüz:** Türkçe ve İngilizce dilleri arasında anında geçiş.
6. **Responsive Düzen:** 320px mobil ekranlardan dikey monitörlere ve 4K ekranlara kadar uyumlu yerleşim.

---

## Canlı Araç Kataloğu (40+ Aktif Stüdyo Aracı)

### Oyun, Yazma Testi & Hafıza Arenaları
1. **aegisTyping — Yazma Hızı Testi & Eğitim Stüdyosu (`/tools/aegis-typing`):** 30+ tema, 17+ dil (Türkçe Q/F, İngilizce, Almanca, Arapça RTL, Japonca, Kod dilleri), 8+ mod (Süre, Kelime, Alıntı, Özel, Zen, Kod, Keybr adaptif öğrenme, Funbox modları), prosedürel Web Audio motoru, delta varyanslı anti-hile, Web Crypto SHA-256 hash doğrulaması ve sunucusuz liderlik tablosu.
2. **HubSense — Duyu Hafızası Oyun Arenası (`/tools/hub-sense`):** Renk (CIELAB Delta-E), ses (ERB psikokustik), zaman ve şekil (IoU) duyusal hafızasını bilimsel metriklerle test eden günlük meydan okuma ve global skor tablosu.
3. **İnteraktif Bilgi Yarışması & Trivia Arena (`/tools/trivia-quiz-arena`):** Bilim, teknoloji, tarih ve genel kültür alanlarında binlerce soruyla bilginizi test edin.

### Geliştirici, Firmware & Ağ Stüdyoları
4. **aegisFlasher — Evrensel Web Mikrokontrolcü Flaşlayıcı & Seri Monitör (`/tools/aegisflasher`):** ESP32, ESP8266, Arduino AVR, Raspberry Pi Pico ve STM32 için Web Serial API tabanlı firmware flaşlayıcı, 30+ hazır firmware kataloğu, bellek dökümü ve ANSI terminali.
5. **Canlı API Test Konsolu & Açık API Kataloğu (`/tools/api-playground`):** 150+ ücretsiz ve sıfır-auth açık API'yi canlı test edin, özel HTTP GET/POST istekleri gönderin, yanıt süresi ve JSON yüklerini inceleyin.
6. **İstemci Taraflı JWT Debugger & Token Çözücü (`/tools/jwt-debugger`):** JSON Web Token (JWT) başlık, payload ve imza verilerini %100 tarayıcı tarafında çözün. Canlı süre geri sayımı ve claim ayrıştırma.
7. **Kriptografik Hash, HMAC & UUID Laboratuvarı (`/tools/crypto-hash-studio`):** SHA-256, SHA-512, MD5, HMAC ve UUID v4/v7/NanoID üretimini Web Crypto API ile anında gerçekleştirin.
8. **SQL'den TypeScript, Zod & Prisma Dönüştürücü (`/tools/sql-to-types`):** SQL CREATE TABLE tablolarını anında TypeScript interface, Zod şeması, Prisma modeli, Go struct ve Python Pydantic kodlarına dönüştürün.
9. **cURL'den Çoklu Dil Kod Üreticisi (`/tools/curl-to-code`):** cURL komutlarını anında JavaScript fetch, Axios, Python requests, Go ve PHP kodlarına dönüştürün.
10. **Geliştiriciler İçin Akıllı Mock Veri Üreteci (`/tools/mock-data-generator`):** Testler ve prototipler için Türkçe ve uluslararası sahte kimlikler, adresler, telefon numaraları ve JSON/CSV mock verileri üretin.
11. **IP & Ağ Latency Analizörü (`/tools/ip-network-info`):** IP adresinizi, coğrafi konumunuzu, ISP sağlayıcınızı ve CDN ping sürelerinizi 4 bağımsız kaynaktan canlı analiz edin.
12. **DNS Kayıtları & DoH Sorgulayıcı (`/tools/dns-lookup-tool`):** A, AAAA, MX, TXT ve CNAME DNS kayıtlarını Cloudflare & Google DoH güvenli altyapısıyla anında sorgulayın.
13. **JSON Formatlayıcı & Validator (`/tools/json-formatter`):** JSON beautify, minify, sözdizimi doğrulama ve ağaç görünümü.
14. **Base64 Kodlayıcı & Çözücü (`/tools/base64-encoder`):** UTF-8 destekli güvenli Base64 encode ve decode.
15. **İnteraktif Regex Tester (`/tools/regex-tester`):** Düzenli ifadeleri canlı metinler üzerinde test etme, bayrak (flag) yönetimi ve eşleşmeleri anlık listeleme.
16. **Cron İfadesi Üreteci & Açıklayıcı (`/tools/cron-expression-studio`):** Linux crontab zamanlamalarını görsel olarak üretin ve Türkçe insani açıklamasını görün.

### Tasarım & Vektör Stüdyoları
17. **QR Kod Stüdyosu Pro (`/tools/qr-code-studio`):** 12 veri tipi (URL, Metin, Wi-Fi, vCard 3.0, E-Posta, SMS, WhatsApp, Telefon, Kripto Cüzdanlar, Harita Konumu, iCal Takvim, Sosyal Medya), degrade renkler, özel gövde ve köşe desenleri, merkez marka logo rozetleri, "SCAN ME" CTA çerçeveleri, 4096px baskıya hazır PNG ve saf vektörel SVG dışa aktarma.
18. **Vektörel Barkod Üreteci (`/tools/barcode-generator`):** EAN-13, UPC-A, Code 128 ve Code 39 barkod standartlarında baskıya hazır vektörel SVG ve yüksek çözünürlüklü PNG barkodlar üretin.
19. **Site Favicon & Logo İndirici (`/tools/favicon-extractor`):** Herhangi bir web sitesinin HD favicon, Apple touch icon ve SVG logosunu anında indirin.
20. **Renk Paleti & Resimden Renk Çıkarıcı (`/tools/color-picker`):** Yüklediğiniz görselden dominant renk paletini çıkarın, HEX, RGB ve HSL formatında kopyalayın.
21. **HEX Renk Stüdyosu & Palet Üretici (`/tools/hex-color-studio`):** HEX, RGB, HSL, HSB ve CMYK formatlarında hassas renk ayarı, uyumlu renk kombinasyonları ve gölge skalası.
22. **CSS & Tailwind Gradient Üretici (`/tools/css-gradient-generator`):** Çok renkli doğrusal ve dairesel CSS/Tailwind gradientler oluşturun, tek tıkla CSS kodunu alın.

### Görsel Stüdyoları
23. **EXIF Metaveri İnceleyici & Gizlilik Temizleyici (`/tools/exif-purger`):** Fotoğraflarınızdaki GPS konum koordinatlarını, kamera modelini inceleyin ve paylaşmadan önce %100 temizleyin.
24. **Görsel Sıkıştırıcı (`/tools/image-compressor`):** Cihazınızda sıfır veri transferi ile %90'a varan oranda kayıpsız görsel sıkıştırma ve WebP optimizasyonu.
25. **Görsel Format Dönüştürücü (`/tools/image-converter`):** PNG, JPEG, WebP ve AVIF formatları arasında anında kalite kaybı olmadan dönüştürme yapın.

### Ses & Müzik Stüdyoları
26. **Web Audio Osiloskop & Spektrum Analizörü (`/tools/audio-spectrum-studio`):** Mikrofon veya ses dalgalarını Web Audio API ile gerçek zamanlı osiloskop ve FFT frekans spektrumu olarak analiz edin.
27. **Hassas BPM Tapper & Akıllı Metronom (`/tools/bpm-tapper`):** Klavyeden veya dokunarak anlık BPM hesaplayın, tutarlılık sapmasını görün ve Web Audio milisaniye zamanlayıcılı metronom ile ritim tutun.
28. **Spotify Playlist Analizör (`/tools/spotify-playlist-analyzer`):** Sonic DNA radarı, bot & sahte liste göstergeleri, tür dağılımı, BPM/Key çarkı ve HD kapak stüdyosu.
29. **Spotify Profil & Sanatçı Analizör (`/tools/spotify-profile-analyzer`):** Küratör ve sanatçı profillerini inceleyin, takipçi gücünü, diskografiyi, en popüler şarkıları ve HD avatarları çıkarın.

### Video Stüdyoları
30. **YouTube Playlist Analyzer (`/tools/yt-playlist-length`):** Playlist süresini hesapla, farklı hızlarda izleme sürelerini gör, HD thumbnail ve CSV dışa aktar.
31. **YouTube Kanal Analizörü (`/tools/yt-channel-analyzer`):** Kanal istatistikleri, toplam izlenme, video sayıları ve etkileşim analizleri.
32. **YouTube Thumbnail İndirici (`/tools/yt-thumbnail-downloader`):** Herhangi bir YouTube videosunun HD, Full HD ve 4K kapak görsellerini anında ücretsiz indirin.
33. **YouTube Zaman Damgası Üretici (`/tools/yt-timestamp-generator`):** Videolar için saniye/dakika bazlı başlama bağlantıları (timestamp link) ve açıklama listeleri üretin.

### Metin, Dil & Kültür Stüdyoları
34. **İngilizce Akıllı Sözlük, Telaffuz & Kafiye Motoru (`/tools/smart-dictionary`):** Web Speech API ile Amerikan & İngiliz aksanlı telaffuz, hız kontrolü, zıt anlamlılar (antonyms), kafiye motoru ve seçkin akademik kelime koleksiyonları.
35. **Açık Kitaplık & ISBN Arama Motoru (`/tools/book-isbn-finder`):** 20M+ kitap, yazar ve ISBN numarası üzerinden kitap kapağı, yayıncı, sayfa sayısı ve basım yılı bilgilerini arayın.
36. **Kelime ve Metin Sayacı (`/tools/word-counter`):** Metninizin kelime, karakter, cümle, paragraf sayısını ve tahmini okuma süresini anlık hesaplayın.
37. **Büyük/Küçük Harf & Metin Dönüştürücü (`/tools/case-converter`):** camelCase, snake_case, kebab-case, Title Case ve UPPERCASE dönüşümleri.
38. **Markdown Studio & Canlı Önizleme (`/tools/markdown-studio`):** Markdown dokümanlarınızı canlı önizleyin, metrikleri görün, HTML veya .md olarak indirin.

### Hesaplama, Coğrafya & Finans Stüdyoları
39. **Canlı Hava Durumu & Hava Kalitesi Radarı (`/tools/weather-air-quality`):** Anında IP/GPS konum tespiti, son konum hafızası, 7 günlük saatlik tahminler, UV indeksi ve PM2.5/PM10 hava kalitesi indeksi (AQI).
40. **Dünya Ülkeleri & Coğrafya Karşılaştırma Stüdyosu (`/tools/world-countries-explorer`):** REST Countries ile 250+ dünya ülkesinin bayrakları, nüfusu, başkenti, dilleri ve para birimlerini keşfedin ve karşılaştırın.
41. **Canlı Döviz & Kripto Dönüştürücü (`/tools/currency-exchange-converter`):** 160+ itibari para birimi ve top 25 kripto varlık arasında Avrupa Merkez Bankası (ECB) verileriyle kusursuz giriş ve canlı dönüşüm.
42. **Çoklu Birim Dönüştürücü (`/tools/unit-converter`):** Uzunluk, kütle, sıcaklık, veri depolama ve hız birimlerini hassas dönüştürün.
43. **Yüzde & İndirim Hesaplayıcı (`/tools/percentage-calculator`):** Yüzde artış/azalış, oran hesaplama, indirimli fiyat ve KDV tutarlarını anında hesaplayın.

---

## Geliştirici Kurulumu & Çalıştırma

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu Turbopack ile başlatın
npm run dev

# Prodüksiyon derlemesi alın (SSG/SSR rotaları)
npm run build

# Prodüksiyon sunucusunu başlatın
npm start

# Kod standartları ve lint kontrolü
npx eslint src/
```

---

<a id="english-documentation"></a>
# <img src="public/flags/flag_gb.svg" alt="English" width="28" height="19" valign="middle" /> English Documentation

## Live Application
**[https://www.everythinghub.com.tr/](https://www.everythinghub.com.tr/)**

## About & Vision

**EverythingHub** is a privacy-first, zero-login, zero-auth, open-source digital utility studio built with modern web technologies: Next.js 16.3 (Turbopack), React 19, Tailwind CSS v4, OGL WebGL, and Framer Motion.

Instead of generic dashboard templates, EverythingHub delivers a **creative studio aesthetic** featuring GPU-accelerated WebGL chromatic dotted waves, fluid magnetic follower cursor (`UserCursor`), liquid glassmorphism, soft ambient Gaussian diffusion, `Ctrl+K` Command Palette, and intelligent circular scroll-to-top tracking.

### Core Engineering Principles
1. **Zero Data Retention:** All tool operations execute client-side (Web Crypto, Web Audio, HTML5 Canvas, Web Workers) or in ephemeral memory without server-side user storage.
2. **Zero Login / Zero API Keys:** No credit card, account, or personal email required.
3. **Client-Side Performance:** Built with Next.js 16 Turbopack, idle-scheduled WebGL, on-demand physics loops, and tree-shaken imports.
4. **40+ Active Production Tools:** Covering Games & Typing, Developer & Network, Audio & Music, Image, Video, Text, Math, and Vector Design.
5. **Bilingual Interface:** Instant switching between Turkish and English.
6. **Responsive Layout:** Adapts from 320px mobile viewports to vertical monitors and 4K screens.

---

## Complete Tools Catalog (40+ Tools)

### Games, Typing & Sensory Arenas
1. **aegisTyping — Typing Speed & Learning Studio (`/tools/aegis-typing`):** 30+ themes, 17+ languages (Turkish Q/F, English, German, Arabic RTL, Japanese, Code), 8+ modes (Time, Words, Quote, Custom, Zen, Code, Keybr adaptive learning, Funbox challenges), Web Audio procedural synthesizer, timing variance anti-cheat, Web Crypto SHA-256 signing, and serverless leaderboard.
2. **HubSense — Sensory Memory Game Arena (`/tools/hub-sense`):** Scientific sensory memory tests for Color (CIELAB Delta-E), Pitch (ERB psychoacoustics), Time, and Spatial Shape (IoU) with global leaderboards.
3. **Interactive Trivia & Quiz Arena (`/tools/trivia-quiz-arena`):** Thousands of questions across science, history, geography, and general knowledge.

### Developer, Firmware & Network Studios
4. **aegisFlasher — Web Microcontroller Flasher & Serial Monitor (`/tools/aegisflasher`):** Web Serial API firmware flasher for ESP32, ESP8266, Arduino AVR, Raspberry Pi Pico, and STM32 with 30+ pre-compiled firmware catalog, memory dumps, and ANSI terminal.
5. **Zero-Auth API Playground (`/tools/api-playground`):** Test 150+ free public APIs live, dispatch custom HTTP GET/POST requests, and inspect headers, latency, and payloads.
6. **Client-Side JWT Debugger (`/tools/jwt-debugger`):** Decode and inspect JWT headers, payloads, and signatures 100% locally with live expiry countdowns.
7. **Cryptographic Hash & UUID Lab (`/tools/crypto-hash-studio`):** Compute SHA-256, SHA-512, MD5, HMAC, and UUID v4/v7/NanoID via the Web Crypto API.
8. **SQL to TypeScript, Zod & Prisma (`/tools/sql-to-types`):** Convert SQL CREATE TABLE queries into TypeScript interfaces, Zod schemas, Prisma models, Go structs, and Python Pydantic models.
9. **cURL to Multi-Language Code Generator (`/tools/curl-to-code`):** Convert raw cURL commands to JavaScript Fetch, Axios, Python Requests, Go, and PHP.
10. **Smart Mock Data Generator (`/tools/mock-data-generator`):** Generate realistic mock data in JSON and CSV formats with Turkish and international localization.
11. **IP & Network Latency Analyzer (`/tools/ip-network-info`):** Live analysis of public IP, ISP, geolocation, and CDN ping metrics across 4 independent sources.
12. **DNS Records & DoH Explorer (`/tools/dns-lookup-tool`):** Query A, AAAA, MX, TXT, and CNAME records via Cloudflare & Google DNS-over-HTTPS.
13. **JSON Formatter & Validator (`/tools/json-formatter`):** Beautify, minify, validate syntax, and inspect JSON with collapsible tree visualization.
14. **Base64 Encoder & Decoder (`/tools/base64-encoder`):** High-speed UTF-8 compliant Base64 encoding and decoding.
15. **Interactive Regex Tester (`/tools/regex-tester`):** Test regular expressions against text with live match highlighting and regex flag support.
16. **Cron Expression Studio (`/tools/cron-expression-studio`):** Visually construct and interpret Linux crontab schedules with plain human explanations.

### Design & Vector Studios
17. **QR Code Studio Pro (`/tools/qr-code-studio`):** 12 data types (URL, Text, Wi-Fi, vCard 3.0, Email, SMS, WhatsApp, Phone, Crypto, Location, iCal Event, Social Links), custom gradients, center logo badges, "SCAN ME" CTA frames, 4096px print PNG and scalable SVG export.
18. **Vector Barcode Generator (`/tools/barcode-generator`):** Print-ready vector SVG and HD PNG barcodes in EAN-13, UPC-A, Code 128, and Code 39 formats.
19. **Website Favicon & Logo Extractor (`/tools/favicon-extractor`):** Download high-resolution favicons, Apple touch icons, and SVG logos from any domain.
20. **Color Palette & Dominant HEX Picker (`/tools/color-picker`):** Extract dominant palettes from uploaded images in HEX, RGB, and HSL formats.
21. **HEX Color Studio & Palette Generator (`/tools/hex-color-studio`):** Precision color converter across HEX, RGB, HSL, HSB, CMYK with harmonies and tint/shade scales.
22. **CSS & Tailwind Gradient Generator (`/tools/css-gradient-generator`):** Build multi-stop linear and radial gradients with instant CSS/Tailwind export.

### Image Studios
23. **EXIF Metadata Inspector & Purger (`/tools/exif-purger`):** Inspect camera metadata and GPS coordinates, and purge all private EXIF data before sharing.
24. **Lossless Image Compressor (`/tools/image-compressor`):** Client-side image compression up to 90% size reduction with WebP optimization.
25. **Image Format Converter (`/tools/image-converter`):** Convert between PNG, JPEG, WebP, and AVIF without server uploads.

### Audio & Music Studios
26. **Web Audio Oscilloscope & Spectrum Analyzer (`/tools/audio-spectrum-studio`):** Real-time audio waveform and FFT spectrum analysis using the Web Audio API.
27. **Precision BPM Tapper & Metronome (`/tools/bpm-tapper`):** Tap-to-calculate BPM with jitter detection and a millisecond-precision audio metronome.
28. **Spotify Playlist Analyzer (`/tools/spotify-playlist-analyzer`):** Sonic DNA radar, bot & fraud detection, genre distribution, BPM/Key wheel, and HD cover studio.
29. **Spotify Profile & Artist Inspector (`/tools/spotify-profile-analyzer`):** Analyze curator and artist profiles, top tracks, discography, and HD avatars.

### Video Studios
30. **YouTube Playlist Duration Analyzer (`/tools/yt-playlist-length`):** Calculate total playlist runtime across 1x-2x playback speeds with HD thumbnail exports.
31. **YouTube Channel Analyzer (`/tools/yt-channel-analyzer`):** Channel statistics, total view counts, video uploads, and engagement metrics.
32. **YouTube Thumbnail Downloader (`/tools/yt-thumbnail-downloader`):** Download maximum resolution (HD, 1080p, 4K) thumbnail images for any YouTube video.
33. **YouTube Timestamp Link Generator (`/tools/yt-timestamp-generator`):** Generate second-precise start timestamps and clean video chapter descriptions.

### Text & Culture Studios
34. **Smart English Dictionary & Rhyme Engine (`/tools/smart-dictionary`):** Web Speech API pronunciation with US/UK accents, speed control, antonyms, rhyming engine, and curated GRE/Tech vocabulary collections.
35. **Open Library & ISBN Book Finder (`/tools/book-isbn-finder`):** Search 20M+ books and authors with covers, publication years, and page counts.
36. **Word & Character Counter (`/tools/word-counter`):** Instant word, character, sentence, paragraph counts, and reading time estimation.
37. **Case Converter (`/tools/case-converter`):** Transform text between camelCase, snake_case, kebab-case, Title Case, and UPPERCASE.
38. **Markdown Studio & Live Previewer (`/tools/markdown-studio`):** Live Markdown editor with rendered HTML preview, metrics, and HTML/MD export.

### Calculation, Geography & Finance Studios
39. **Live Weather & Air Quality Radar (`/tools/weather-air-quality`):** Instant IP/GPS location detection with persistent memory, 7-day hourly forecasts, UV index, and PM2.5/PM10 AQI.
40. **World Countries & Geography Explorer (`/tools/world-countries-explorer`):** Explore and compare 250+ countries with flags, populations, capitals, and currencies.
41. **Live Currency & Crypto Converter (`/tools/currency-exchange-converter`):** Seamless input handling for 160+ fiat currencies and top 25 crypto assets with ECB live rates.
42. **Multi-Unit Converter (`/tools/unit-converter`):** Precision conversions for length, mass, temperature, digital storage, and speed.
43. **Percentage & Discount Calculator (`/tools/percentage-calculator`):** Calculate percentage change, discounts, VAT/tax, and proportions.

---

## Technical Stack & Architecture

- **Framework:** Next.js 16.3.0 (App Router, Turbopack, Standalone SSG/SSR)
- **UI Engine:** React 19.2.8 & Tailwind CSS v4.0
- **Vector Icons:** Lucide React SVG (Optimized tree-shaking)
- **Graphics & Audio:** OGL WebGL Dotted Waves, Web Audio API AnalyserNode, Web Crypto API
- **Internationalization:** Dynamic Turkish (`tr`) & English (`en`) context
- **Design Standard:** Zero emoji standard, Liquid Glassmorphism, Specular Highlights, Dual-conic Neon Borders

### Creative Engine: Venom Symbiote Engine v4.0

The `VenomSymbioteEngine` (`src/components/creative/VenomSymbioteEngine.tsx`) is a global Canvas 2D organism engine:

| Property | Detail |
|---|---|
| **Physics** | Verlet-spring chain (26 nodes/filament), distance constraint solver (3 iter/frame) |
| **Randomness** | Seeded xorshift32 PRNG per filament + Box-Muller Gaussian drift noise |
| **Perimeter** | Ellipse-scaled border point (no corner cut-through) with sinusoidal sway |
| **Visual** | Dark near-black core + phosphorescent violet glow vein, tapered to hair-tip |
| **Transitions** | Elastic spring-chain bridge strand between hosts (snaps at >420px distance) |
| **Targeting** | Auto-detects cards, buttons, inputs, links via `Element.closest()` traversal |
| **Disable** | Reads `data-venom-disabled` on `<body>` — Game screens set this flag |
| **Performance** | Full sleep/wake (RAF halts when idle >3.5s), DPR capped at 2×, pool reuse |
| **Safety** | `try/catch` on all canvas ops, `matchMedia` guards, zero CSS class dependencies |

---

## License & Attribution

Designed & Engineered by **aegisSoft** & **MrSpy00**.  
Distributed under the **MIT License**.
