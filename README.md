# Hazeyn.net — Kişisel İnternet Portalı ve Öğrenci Portfolyosu

**Hazeyn.net**, OSTİM Teknik Üniversitesi Bilgisayar Programcılığı öğrencisi **Hamza Baybars Boyraz** tarafından **BTO125 Web Teknolojileri ve Uygulamaları** dersi için geliştirilen, yalnızca **Vanilla HTML5, CSS3 ve JavaScript** kullanılarak hazırlanmış özgün bir kişisel internet portalı ve portfolyo sitesidir.

Harici framework, kütüphane, CDN, derleme (build) aracı veya sunucu bağımlılığı yoktur; doğrudan yerel ortamda ve GitHub Pages gibi statik barındırma servislerinde çalışacak şekilde tasarlanmıştır.

**Yayın adresi:** [hazeyn0644.github.io](https://hazeyn0644.github.io/)

---

## Dosya Yapısı

```text
Hazeyn.net/
├── index.html          # Ana sayfa (karşılama, projeler, müze özeti, zaman makinesi, café, bağlantılar)
├── about.html          # Hakkımda (profil, yaklaşım, ilgi alanları ve kategorize beceri alanları)
├── projects.html       # Project Center (Aktif Projeler ve Proje Arşivi)
├── museum.html         # Retro Müze (6 cihazlık ilk kişisel teknoloji koleksiyonu)
├── cafe.html           # Internet Café (dijital kültür, anime, oyunlar, terminal ve gizli atölye)
├── contact.html        # İletişim (doğrulanmış GitHub ve KaguraLinux bağlantıları)
├── 404.html            # 2000'ler temalı hata sayfası ve Kayıp Disket etkileşimi
├── css/
│   ├── style.css       # Ana düzen, 2007 Frutiger Aero temel stilleri ve responsive kurallar
│   ├── themes.css      # 1998 (Web 1.0) ve 2014 (Digital Culture) dönem temaları
│   ├── audio.css       # Hazeyn Sound System panel stilleri
│   ├── easter-eggs.css # Keşif bildirimi, terminal, keşif günlüğü ve gizli atölye stilleri
│   ├── workshop.css    # BIOS, Hardware Lab ve CRT kalibrasyon mini simülasyon stilleri
│   ├── animations.css  # Hazeyn Motion System ve dönem geçiş animasyonları
│   ├── personal.css    # Kontrol merkezi, dönem araçları ve Personal Web
│   ├── portal-tools.css # Portal araçları
│   └── diary.css       # Japon blog estetiği ve günlük
├── js/
│   ├── main.js         # Mobil menü açma/kapatma ve erişilebilir odak yönetimi
│   ├── themes.js       # Web Zaman Makinesi tema yönetimi ve localStorage kalıcılığı
│   ├── i18n.js         # Türkçe (tr), İngilizce (en) ve Japonca (ja) çeviri motoru
│   ├── audio.js        # İsteğe bağlı müzik ve arayüz efektleri
│   ├── easter-eggs.js  # Keşif sistemi, 404 disketi, Kagu Rescue Terminal ve sıfırlama
│   ├── workshop.js     # BIOS, Hardware Lab ve CRT mini simülasyonları
│   ├── animations.js   # Animasyon aç/kapa kontrolü, Scroll Reveal ve prefers-reduced-motion uyumu
│   ├── navigation.js   # HTTP(S) üzerinde ana içerik geçişi, adres/geçmiş ve kesintisiz ses
│   ├── personal.js     # Masaüstü araçları, klasör, defter, rozet ve bonus keşifler
│   ├── portal-tools.js # Yerel arama ve portal araçları
│   └── diary.js        # Günlük, filtreleme, mevsim ve rozet
├── assets/
│   ├── branding/       # hazeyn-wordmark-v1.webp, hazeyn-diary-badge.png
│   ├── icons/          # aero-sprites.webp, pixel-sprites-1998.webp, flat-sprites-2014.webp
│   ├── images/         # aero-backdrop.webp, aero-hero.webp, digital-hero-2014.webp, kagumis-workshop-v1.webp, kagumi-expressions-v1.webp
│   └── audio/          # music/ (3 MP3 döngüsü) ve sfx/ (Glass Click)
├── .nojekyll           # GitHub Pages: ham statik dosyaları yayınla
├── .gitignore          # Yerel çalışma arşivini ve geçici dosyaları hariç tut
├── yayin_linki.txt     # Zorunlu teslim bağlantıları
└── README.md          # Proje dokümantasyonu
```

---

## Yerel Çalıştırma

### Yöntem 1: Yerel HTTP Sunucusu (Önerilen)

Proje klasöründe aşağıdaki komutu çalıştırın:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Ardından tarayıcınızda `http://127.0.0.1:8765/index.html` adresini açın. HTTP(S) üzerinden dahili bağlantılar gerçek HTML sayfalarının ana içeriğini getirir; ortak portal çerçevesi ve ses motoru korunur. Tarayıcı geri/ileri tuşları ve özgün sayfa adresleri çalışmaya devam eder.

### Yöntem 2: Doğrudan `file://` ile Açma

`index.html` dosyasına çift tıklayarak tarayıcıda doğrudan açabilirsiniz. Tüm bağlantılar ve görsel yolları göreli (relative) olduğu için site çevrimdışı çalışır.

> **Not:** Bazı tarayıcılar `file://` protokolünde `localStorage` verisini sayfalar arasında farklı köken (origin) olarak izole edebilir veya kısıtlayabilir. Site, depolama engellendiğinde hata vermeden varsayılan ayarlarla çalışmaya devam eder. `file://` altında tarayıcılar yerel HTML dosyalarını Fetch ile yüklemeye izin vermeyebildiğinden dahili bağlantılar normal sayfa yüklemesi kullanır; aynı sekmede önceki müziğin konumunu mümkünse geri yükler, ancak kısa bir kesinti veya yeniden etkileşim gerekebilir. Kesintisiz gezinme için yerel HTTP veya GitHub Pages kullanın.

---

## Özellikler

### Web Zaman Makinesi (3 Dönem Teması)
- **1998 • Web 1.0:** Teal masaüstü atmosferi, gümüş-gri kabartmalı kontrol yüzeyleri, lacivert/teal başlık şeritleri ve piksel ikon atlası.
- **2007 • Aero (Varsayılan):** Frutiger Aero cam paneller, dönemin ilerleyen yıllarındaki şeffaf masaüstü estetiğinden esinlenen cam navigasyon, parlak düğmeler, gökyüzü/çayır ve kabarcık efektleri.
- **2014 • Digital Culture:** Keskin flat tasarım, renkli tile benzeri menüler, lacivert/turkuaz/pastel pembe vurgu paleti ve düz ikon atlası.
- Tüm temalar tek HTML yapısı üzerinden `data-theme` niteliğiyle değişir; seçim `localStorage` (`hazeyn-theme`) ile korunur.

### Hazeyn International (3 Dil)
- **Türkçe (`tr`, varsayılan)**, **İngilizce (`en`)** ve **Japonca (`ja`)**.
- Sayfa yenilemeden `<html lang>`, sayfa başlığı, meta açıklama ve tüm arayüz metinlerini günceller.
- Seçim `localStorage` (`hazeyn-language`) ile saklanır.

### Hazeyn Motion System
- Sayfa girişi, logo yansıması, hero kabarcıkları, kart/buton mikro etkileşimleri, kademeli scroll reveal, mobil menü ve dönem geçiş animasyonları.
- Üst başlıktan kullanıcı tarafından kapatılabilir (`hazeyn-motion`) ve `prefers-reduced-motion` tercihine saygı gösterir.
- JavaScript kapalıyken içeriklerin tamamı görünür ve erişilebilir kalır.

### Hazeyn Original Soundtrack (F9.1)

- Her dönem için özgün, yapay zekâ ile üretilmiş, sonradan döngüye uyarlanmış bir enstrümantal ambient MP3 bulunur: **Dial-Up Dreams** (1998), **Digital Paradise** (2007), **Tokyo Afterglow** (2014).
- **Glass Click**, kullanıcı etkileşimlerinde çalan özgün kısa arayüz sesidir. Müzik ve efektler bağımsız olarak açılabilir; ses seviyesi ve sessize alma kontrolü vardır.
- İlk ziyarette müzik ve efektler kapalıdır. HTTP(S) dahili gezinmede aynı ses motoru ve çalma konumu korunur. Tam yükleme gerektiğinde aynı sekmedeki yakın zamanlı çalma konumu mümkünse sürdürülür; tarayıcı otomatik oynatmayı engellerse kullanıcı etkileşimi beklenir.
- Müzikler 96 kbps stereo MP3, efekt 64 kbps mono MP3 olarak sıkıştırılmıştır. Kaynak WAV dosyaları ve devam dosyaları geliştirme arşivinde (`design/source-audio/`) korunur; yayın/teslim paketine eklenmez.

### Hazeyn Discovery System ve Kagumi's Interactive Workshop
Üç gizli keşif bulunur (`hazeyn-discoveries`):
1. **Kayıp Disket:** `404.html` sayfasındaki retro bilgisayar ikonuna tıklayarak.
2. **Zaman Yolcusu:** Web Zaman Makinesi ile `1998`, `2007` ve `2014` dönemlerinin tamamını ziyaret ederek.
3. **Kagu Rescue:** `cafe.html` içindeki Kagu Rescue Terminal üzerinde `scan` ve `restore` komutlarını çalıştırarak.

Üç keşif tamamlandığında `cafe.html` içinde **Kagumi's Workshop** açılır; **Kagumi Tachibana** rehber paneli (sakin/mutlu/odaklı ifadelerle tepki veren önceden tanımlanmış 3 dilli diyaloglar) ve üç etkileşimli mini simülasyon erişilebilir olur:
- **BIOS Diagnostic Center:** Kurgusal RAM / VGA / Depolama POST simülasyonu.
- **Hardware Lab:** CPU, RAM, HDD/SSD ve GPU üzerine 4 soruluk, 3 dilli bilgi oyunu.
- **CRT Calibration Center:** Saf CSS ile parlaklık, tarama çizgisi ve renkli/monokrom mod ayarları.

### Hazeyn Personal Web (F10)
- **Hazeyn Kontrol Merkezi:** F10.1 ile sadeleştirilmiş tek satırlı durum çubuğu: araç başlatıcısı (yalnızca özel bölüm/araç bağlantıları), etkin sayfa adı, kompakt dönem seçici, yukarı dönme düğmesi ve yerel saat. Sayfalar arası ana gezinme üst menüde; ses ayarı üst başlıkta bulunur.
- **Dönem araçları:** Ana sayfanın iki temel sütununun altında tam genişlikte 1998 klasik durum paneli ve web rozeti; 2007 Canvas analog saati, aylık takvim ve keşif özeti; 2014 canlı kutucuklar. Mobilde düzen dar ekrana uyarlanır. Tarih/saat tarayıcının yerel saatine göre çalışır. Tosbik, araçlar panelinin sağ üst köşesine taşınmıştır.
- **Project File Explorer:** Kart veya klasör görünümü, yedi proje/ders çalışmasına ait açıklama ve durumlar.
- **Retro Müze:** İlk akıllı telefon (Galaxy S3), ilk iPhone (iPhone 4) ve ilk Mac (MacBook6,1) teknoloji kilometre taşları.
- **Internet Café:** Üç dönem galerisi, geliştirme günlüğü, 88×31 PNG rozet üreticisi, yalnızca bu tarayıcıda saklanan en fazla 12 kayıtlı ziyaretçi defteri.
- **Kagumi aksesuar koleksiyonu:** Altı aksesuarın açıklaması ve stilize CSS simgeleri, gizli atölyede.
- Yeni etkileşimler mevcut üç dil, dönem ve kullanıcı hareket tercihleriyle çalışır.

### Hazeyn Portal Tools (F11)
- **Sosyal bağlantılar:** Ana sayfada kompakt bağlantılar; İletişim sayfasında ayrıntılı profiller.
- **Eğitim ve Mesleki Gelişim:** Hakkımda sayfasında eğitim, topluluk ve sertifika bilgileri; doğrulanmış bilgilerle sınırlı, sertifika dosyaları eklenmemiştir.
- **Project Center:** Hazeyn.net ve HAFIZA ders çalışması eklendi. HAFIZA sunum dosyası bu pakette bulunmuyor.
- **Hazeyn Tech Journal:** Café sayfasında beş kişisel teknik not.
- **Hazeyn Search:** Araçlar menüsünden veya Ctrl/⌘+K ile açılan yerel arama. Sorgular dışarı gönderilmez; gizli keşif komutları indekslenmez.
- **Ekran Koruyucusu:** Üç temaya özel özgün Canvas sahneleri; hareket tercihi veya sistemin azaltılmış hareket ayarında sabit kare. Ses eklemez, kapatınca çizim durur.
- **Dijital Ziyaretçi Pasaportu:** Aynı keşif kayıtlarından dönem damgaları, 3 ana ve 5 bonus keşif sayacı; PNG dışa aktarımı. İsteğe bağlı takma ad sadece bellekte tutulur. Keşifleri sıfırladığınızda mevcut dönem ziyaret edilmiş olarak kalır.

### Hazeyn Digital Diary / 電脳日記 (F12)
- Internet Café'de üç döneme uyumlu Japon kişisel web estetiği; sekiz kişisel teknoloji ve kültür yazısı, altı kategori ve yayın ayı arşivi. Tarihler mevcut yazıların günlüğe eklenme tarihidir; geçmiş yayın tarihi uydurulmamıştır.
- Yerel günün notu, isteğe bağlı dört mevsim dekoru ve otomatik tarih seçimi. Tercih `hazeyn-diary-season` anahtarında saklanır; hareket kapalıysa veya azaltılmış hareket tercihinde dekor statiktir.
- Kagumi'nin kurgusal üç tamir notu sadece üç ana keşifle açılan atölye içinde görünür, arama indeksine dahil değildir.
- Gerçek bağlantı koleksiyonu, özgün 88×31 piksel rozet ve kopyalanabilir HTML bağlantı kodu. Yerel sunumda `SITE_URL` yer tutucusunu yayın adresiyle değiştirmek gerekir; canlı sitede adres otomatik oluşturulur.
- Ek CSS/JS: `css/diary.css`, `js/diary.js`. Hiçbir harici çerçeve, yazı tipi veya görsel dosya isteği yoktur.

#### Bonus keşifler (geliştirici notu — spoiler)
1. **Tosbik:** Ana sayfanın Masaüstü Araçları panelinin köşesindeki küçük kaplumbağaya tıkla.
2. **Gizli CD:** Önce üç ana keşif ile atölyeyi aç; CD Charm aksesuarını seç.
3. **Sistem Bilgisi:** Ana sayfadaki Hazeyn.net logosuna art arda üç kez tıkla.
4. **Kagura Recovery Disk:** Terminalde `kagura-recovery` yaz; `about` komutu ipucu verir.
5. **Retro Code:** ↑ ↑ ↓ ↓ ← → ← → B A. Klavyede veya Café içindeki Retro Kod Tuşlarında kullanılabilir.
Beş bonus keşif tamamlandığında **Webmaster’s Room** açılır. Ana keşif sıfırlama onayı bonus keşifleri de sıfırlar; dil, tema, ses, hareket, proje görünümü ve ziyaretçi defterini silmez. Veriler `hazeyn-bonus`, `hazeyn-guestbook` ve `hazeyn-project-view` anahtarlarında yerel olarak tutulur.

---

## Bilinen Kısıtlamalar ve Eksik Varlıklar

- **Retro Müze fotoğrafları:** Gerçek cihaz fotoğrafları henüz eklenmediği için vektör yer tutucular ve *"Fotoğraf yakında"* etiketi kullanılmaktadır.
- **Ziyaretçi defteri:** Yerel demo; sunucu veya diğer ziyaretçiler arasında mesaj senkronizasyonu yoktur.
- **İletişim sayfası:** GitHub, KaguraLinux, Instagram, LinkedIn ve Technopat Sosyal bağlantıları listelenmiştir; sunucu gerektiren iletişim formu yoktur.

---

## Kullanılan Özgün Görsel Varlıklar

| Dosya | Kullanım |
| --- | --- |
| `assets/branding/hazeyn-wordmark-v1.webp` | 2007 teması üst başlık wordmark |
| `assets/images/aero-backdrop.webp` | 2007 teması sayfa arka planı |
| `assets/images/aero-hero.webp` | 2007 teması ana sayfa hero görseli |
| `assets/images/digital-hero-2014.webp` | 2014 teması ana sayfa hero görseli |
| `assets/images/kagumis-workshop-v1.webp` | Kagumi's Workshop panoramik görseli (yalnızca kilit açıldığında yüklenir) |
| `assets/images/kagumi-expressions-v1.webp` | Kagumi Tachibana portre atlası (3×1, şeffaf WebP; yalnızca atölye açıldığında yüklenir) |
| `assets/icons/aero-sprites.webp` | 2007 teması ikon atlası (3×2) |
| `assets/icons/pixel-sprites-1998.webp` | 1998 teması piksel ikon atlası (3×2) |
| `assets/icons/flat-sprites-2014.webp` | 2014 teması flat ikon atlası (3×2) |

### Görsel optimizasyonu ve teslimat

Sitede kullanılan dokuz görsel, özgün piksel ölçüleri ve şeffaflıkları korunarak WebP biçimine dönüştürülmüştür. 1998 piksel ikon atlası kayıpsız, diğer görseller yüksek kaliteli WebP olarak hazırlanmıştır. Orijinal PNG dosyaları `design/source-assets/` altında ilgili alt klasörlerinde korunur.

Teslim/yayın paketine yalnızca çalışan site dosyalarını (`*.html`, `css/`, `js/`, `assets/` ve `README.md`) ve yönergenin gerektirdiği diğer teslim belgelerini ekleyin. Geliştirme kaynaklarını, maketleri, kaynak PNG/WAV arşivlerini, devam dosyalarını ve QA ekran görüntülerini içeren `design/` klasörünü pakete dahil etmeyin.


## GitHub Pages ve Teslim Sürümü

Bu depo, GitHub Pages üzerinde `main` dalının kök dizininden yayımlanacak şekilde hazırlanmıştır. Geliştirme sırasında aynı yerel Git çalışma kopyasını kullanın; değişiklikleri GitHub Desktop üzerinden commit ve push ile eşitleyin. Yerel `design/` arşivi Git tarafından izlenmez ve korunur.

Teslim günü yayımlanan sürümle birebir aynı kaynak ağacını arşivlemek için, son onaylı commit’i yerelden `git archive --format=zip -o Ad_Soyad_OgrenciNo_BTO125_Final.zip HEAD` komutuyla dışa aktarabilirsiniz. Arşiv `.git/` geçmişini ve izlenmeyen tasarım kaynaklarını içermez. 29 Aralık 2026 tarihli BTO125/BGT105 kılavuzuna göre arşiv kökünde doğrudan `index.html` ve `yayin_linki.txt` olmalıdır; arşiv **5.000.000 bayttan küçük** olmalı, dosya adındaki öğrenci bilgileri teslimden önce doldurulmalıdır. Cluss LMS teslim notuna iki canlı bağlantıyı da ekleyin. Son teslim 15 Ocak 2027, 23:59. GitHub Pages ana dalı ile ZIP aynı onaylı commit’ten hazırlanmalıdır. AI yardımcı araçlar olarak kullanılmıştır; öğrencinin tasarım kararları, kişisel içerik ve kısa sözlü kod doğrulamasına hazırlanması önemlidir.


## Sector H — Half-Life Hayran Bölümü (BM17)

`sector-h.html` bağımsız bir hayran bölümü; Internet Café içindeki arşivlenmiş `transit-h17.htm` bağlantısından açılır. Ana portalın üç dönem temasından bağımsızdır. `css/sector-h.css`, `js/sector-h-renderer.js`, `js/sector-h-audio.js`, `css/sector-h-labs.css`, `js/sector-h-labs.js`, `css/sector-h-incident.css`, `js/sector-h-incident.js`, `css/sector-h-explore.css`, `js/sector-h-explore-renderer.js`, `js/sector-h-explore.js`, `css/sector-h-os.css`, `js/sector-h-os.js`, `css/sector-h-finale.css`, `js/sector-h-finale.js` ve `js/sector-h.js` ile çalışır.

- Özgün, prosedürel düşük poligonlu WebGL modeli; harici oyun dosyası, harita, doku, oyun logosu veya motor bulunmaz. WebGL kullanılamadığında CSS görseliyle giriş çalışır.
- 19 saniyelik isteğe bağlı transit bölümü; özgün taşıyıcı kabini, hareketli erişim kapısı, dönen türbinler, prosedürel malzemeler ve ışıklar. Rota göstergesi, atlama, hareket tercihi ve hedef terminal.
- Türkçe, İngilizce ve Japonca, portal dil tercihiyle uyumlu; dört araştırma sektörü ve yerel ziyaret sayacı.
- Kurgusal kayıtlar gerçek portfolyo sayfalarına bağlanır; Valve veya Sierra ile resmî bağlantı bulunmaz.
- BM3: 19 saniyelik özgün, yerel MP3 (`assets/audio/sector-h/h17-transit.mp3`), mekanik transit ambiyansı ve bağımsız İngilizce tesis anonsları. TR/EN/JA eşzamanlı altyazılar, kullanıcı onaylı ses açma, ses seviyesi, duraklatma ve atlama. Ses tercihi ana portalın müzik ayarından ayrıdır. Kayıtlar yapay zekâ ile bu bölüm için üretildi, sesler ayrı üretilip mikslenmiştir; oyun sesleri veya müziği kullanılmamıştır.
- BM4: Dört özgün, web tabanlı araştırma görevi. A / K-01 sistem önyükleme sıralaması; B / H-09 sanal donanım teşhisi; C / DAT-03 gerçek proje durumlarını doğru eşleştiren katalog indeksleme; X / R-17 sanal optik sinyal kalibrasyonu. X'te diğer görevlerden kazanılan referanslar veya isteğe bağlı ipucu kullanılır. Canvas 2D ile üretilen deney düzeneği ve canlı dalga izleri, uygun sinyalde tamamlanabilir tarama ve sonuç kaydı. Gerçek dosya, donanım veya laboratuvar kontrol edilmez.
- BM4: Araştırma görevleri ziyaret sayaçlarından ayrı, yalnızca tarayıcıda kaydedilir (`hazeyn-sector-h-research-v1`). Tekil görevler tekrar oynanabilir; bütün kayıtlar onayla sıfırlanabilir. Hareket kapalıyken optik tarama sonucu anında oluşur; X görünmüyorsa animasyon durur. Tüm görev metinleri TR / EN / JA dillerinde çalışır.
- BM5 — The Incident / Arşiv Yankısı: Dört araştırma görevi tamamlandığında ayrı kontrol odası açılır. Üç yerel kurgusal kontrol kaydı ile erişim bulmacası, simüle edilmiş veri yönlendirme konsolu ve iki arşiv kararı. İki sonuç da özgün veriyi korur. Her iki sonuç keşfedilince H-00 kaydı bulunabilir. Gerçek dosya, sistem, ağ veya cihaz işlemi yapılmaz.
- BM5 olay ilerlemesi `hazeyn-sector-h-incident-v1` anahtarında yerel olarak saklanır; laboratuvar görevlerinden ve portal tercihlerinden bağımsız sıfırlanabilir. TR/EN/JA metinleri, klavye kontrolleri ve düşük hareket tercihi desteklenir.
- BM5: İsteğe bağlı ilk İngilizce kontrol odası anonsu (`assets/audio/sector-h/h17-control.mp3`) ayrı özgün yapay zekâ ses efekti ve konuşma kayıtlarından mikslenmiştir. Ses yalnızca kullanıcı tıklamasıyla başlar; seçili dilde yazılı karşılığı bulunur. Sonraki durum anonsları yazılıdır. Giriş ses seviyesi tercihine uyar, odadan ayrılınca veya sekme gizlendiğinde durur.
- BM6 — Environmental Archive: Araştırma terminalinden doğrudan açılan, iki kat ve altı bağlantılı duraktan oluşan özgün WebGL saha keşfi. Aktarım istasyonu, makine salonu, alt/üst servis asansörü, gözlem kontrol odası ve manyetik arşiv. Gerçek zamanlı perspektif, prosedürel geometri/malzeme, hareketli kapılar, asansör platformu, aydınlatma ve ayrı güvenlik kamerası görüşü. Serbest FPS hareketi yerine duraklar arası kontrollü geçiş ve 45° bakış dönüşü kullanılır; kurgusal M-04 kaydı asansör bağlantısını açar.
- BM6: Dört özgün personel günlüğü, hepsini bulunca açılan saha raporu, klavye ve dokunmatik kontrol, TR/EN/JA. Yerel ilerleme `hazeyn-sector-h-field-survey-v1` anahtarında tutulur; BM4/BM5'e dokunmadan sıfırlanır. WebGL yoksa şematik görünümde tüm keşif ve günlük kontrolleri çalışmaya devam eder. Hareket kapalıysa durak değişimi anında gerçekleşir; sayfa gizlendiğinde görüntü döngüsü ve ses durur.
- BM6: İsteğe bağlı özgün havalandırma/makine ambiyansı `assets/audio/sector-h/h17-field-ambience.mp3`; yapay zekâ ile oluşturulmuş, döngü dikişi için çapraz geçişli ve 11,4 saniyeye düzenlenmiş, yalnızca kullanıcı tıklamasıyla çalar; odadan ayrılırken durur.
- Geliştirme ana daldan ayrı yürütülür.

- BM7: **H/OS 98 (WS-017)** — özgün 1998 araştırma iş istasyonu. Araştırma terminalinden, gözlem kontrol odasından veya manyetik arşivden açılır. İlk girişte kısa önyükleme (atlanabilir); hareket tercihi kapalıysa doğrudan masaüstüne geçilir.
- Çalışma alanı, sanal H: dosya yöneticisi, H-SHELL komut satırı ve kayıt monitörü; tek etkin pencere, küçült/kapat ve görev çubuğundan geri çağırma. Dosya yöneticisi ve H-SHELL aynı salt okunur sanal diski paylaşır. Komutlar: help, dir/ls, cd, type/cat, open, status, verify, ver, whoami, cls/clear. Gerçek dosya, cihaz, ağ veya kabuk erişimi yoktur.
- STAFF ve SYS dizinlerindeki iki bakım belgesini inceleyerek gizli arşiv mührü açılır. H/OS okuma/mühür durumu, `hazeyn-sector-h-os-v1` anahtarında yerel olarak saklanır. Sıfırlama yalnızca H/OS kayıtlarını etkiler; BM4–BM6 ilerlemesi salt okunur izlenir. TR/EN/JA metinleri ve açık pencere durumu dil geçişlerinde korunur.
- Kagurnel ve KaguraLinux proje hatıraları özgün kurgusal arşiv metinleridir. Kagurnel kaynakları gerçekten kurtarılmış değildir; sanal dosyalar gerçek proje dosyaları değildir.


- BM8 — **The Last Transmission:** Araştırma terminalindeki TX-98 davetinden açılan özgün kapanış bölümü. Canvas 2D ile çizilmiş aktarım odası; 12,8 saniyelik atlanabilir, düşük hareket tercihine duyarlı sinematik sekans ve üç kanallı referans eşleştirme konsolu. İsteğe bağlı özgün, yapay zekâ ile oluşturulmuş mekanik ortam sesi `assets/audio/sector-h/h17-last-transmission.mp3`; giriş ses seviyesini kullanır, varsayılan sessizdir. Oyun müziği ve oyun sesleri kullanılmadı.
- Üç farklı final: **Silent Archive** her zaman erişilebilir; **Open Signal** dört laboratuvar görevi ve en az bir olay sonucu; **Time Capsule** dört saha günlüğü ve iki korunmuş H/OS proje dosyasını gerektirir. Tüm BM4–BM7 kayıtları ve H-00 keşfi tamamlanmışsa kartta ek H-00 mührü gösterilir. Kilitler mevcut yerel kayıtların salt okunur anlık görüntüsüne dayanır; yeni aktarım başlatarak güncellenebilir.
- Her sonuç üç dilli epilog, tekrar görüntülenebilir aktarım günlüğü ve indirilebilir 1000×560 PNG personel kartı üretir. Kart gerçek personel kimliği değildir. `hazeyn-sector-h-finale-v1` sadece final sonuçlarını saklar; onaylı sıfırlama diğer görevleri veya portal tercihlerini değiştirmez. Sahne, ses ve kart tarayıcıda yerel çalışır; gerçek ağ/cihaz/tesis işlemi yoktur.

- BM9 — **Director’s Cut:** Ortak prosedürel WebGL malzeme katmanı (beton derzleri, yüzey aşınması, fırçalanmış metal ve açılı yansımalar), ek menfez/vida geometrisi ve bölgesel aydınlatma; TX-98 aktarım odasında önbelleğe alınan ince Canvas dokusu ve servis detayları. Yeni görsel veya ses dosyası eklenmedi.
- BM9: Tüm sahnelerde tek ortak tesis ses seviyesi ve sessize al/geri aç kontrolü; etkin sesin seviyesi anında güncellenir, kaynak başına oynatma tercihi ayrı kalır. Değişen bölüm adı ve kısa, tıklamaları engellemeyen özgün kapı geçişi TR/EN/JA destekler. Hareket kapalıysa geçiş yoktur. Saha kamerası 45° dönüşte kısa yumuşatma kullanır ve H/OS dönüşünde yönü korur; yerel kayıt şemaları değişmemiştir.

- BM10 — **The Facility Is Alive:** M-04 makine salonunda ters yönlerde dönen özgün ekstraksiyon fanları, amber durum ışığı, iki döner kamera gövdesi ve dört SVC servis terminali. Tümü prosedürel WebGL geometrisidir; yeni oyun dosyası, ses veya görüntü varlığı yoktur.
- O-12 gözlem odasından CAM M-04 / CAM D-01 arasında geçiş; yavaş tarama ve görüntüyü sabitleme. Düşük hareket tercihinde kamera ve fanlar sabittir; WebGL yoksa iki şematik görünüm ve bakım kayıtları kullanılabilir. Saha görünümü gizliyken animasyon döngüsü durur.
- D-01 / M-04 / O-12 / M-08 bölümlerinde isteğe bağlı dört bakım kaydı; belirtilen bakış açısına dönünce SVC bağlantısı açılır. Bulunan kaydın panel göstergesi yeşile döner. Kayıtlar ayrı bakım arşivinden tekrar okunabilir. TR/EN/JA, klavye ve dokunmatik kontroller desteklenir. Yeni `maintenance` dizisi mevcut saha kaydının geri uyumlu parçasıdır; 4/4 personel günlüğü, asansör erişimi, H/OS ve final koşulları değişmez. Saha sıfırlaması hem günlükleri hem bakım notlarını siler; diğer bölüm kayıtlarını değiştirmez.


- BM11 — **Facility Conditions:** R-17 olayının mevcut kaydı beş tesis durumunu belirler: normal vardiya, arşiv yankısı, yalıtılmış yankı, uzlaştırılmış arşiv ve korunan yankı. Ana terminal, kontrol odası, saha durumu (kamera uyarısı dahil) ve H/OS kayıt monitörü aynı durum bilgisini TR/EN/JA olarak gösterir.
- WebGL saha aydınlatması, sis rengi, çalışma lambalarının ve konsolların renkleri, fan hızları ve M-08 arşivindeki kurgusal kayıt kapsülü karara göre değişir. Korunan yankı üst katta mavi bir araştırma kapsülü olarak görünür. Yeni görsel/ses dosyası yoktur; geometri ve shader özgündür. CSS yedek görünümde durum ışığı ve renk değişimi korunur; 3B kapsül ve fan hareketleri WebGL gerektirir.
- Yeni localStorage anahtarı yoktur: son olay kararı, doğrulanmış rota veya tamamlanmış dört araştırma görevi durumun kaynağıdır. Olay kaydı sıfırlanırsa, görevler tamamlanmışsa uyarı moduna, değilse normal vardiyaya dönülür. Laboratuvar kaydı sıfırlansa bile daha önce doğrulanmış olay sonucu korunur. Hareket kapalıyken animasyonlar durur. BM11 kurgusal bir görsel simülasyondur; gerçek tesis, arşiv veya cihaz kontrolü yoktur.


- BM12 — **Facility Expansion / West Service Route:** özgün P-06 prototip atölyesi, S-09 sinyal kayıt odası ve bağımsız L-02 yük asansörünün iki durağıyla saha altı duraktan ona genişletildi. M-04 soğutma rölesi kaydı her iki üst kat güzergâhını açar. Ana L-01 rotası veya M-04 → P-06 → L-02 (L-0/L-1) → S-09 → O-12 batı bağlantısı çift yönlü kullanılabilir. Oda/kat değiştirme animasyonları gerçek prosedürel modeldeki kapı açıklıkları, hareketli platform ve geçiş güzergâhlarıyla eşleşir.
- P-06 ölçüm cihazları, çekmeceleri ve devre tezgâhı; S-09 bant kayıt bankası ve dönen makaraları; L-02 platformu ve ayrı kapıları tamamen özgün WebGL geometrisidir. BM11 tesis koşulları bu odaların aydınlatmasını ve makara hızlarını etkiler. WebGL yoksa şematik görünümden aynı güzergâh ve notlar çalışır. Düşük hareket tercihinde geçiş anında gerçekleşir, makaralar sabittir. Yeni resim, müzik veya harici kütüphane eklenmedi.
- İki isteğe bağlı batı hattı notu, mevcut `hazeyn-sector-h-field-survey-v1` verisindeki doğrulanmış `westNotes` dizisinde saklanır. Önceki kayıtlarla geri uyumludur; dört ana personel günlüğünü, dört bakım notunu, H/OS ve final gereksinimlerini değiştirmez. Saha sıfırlaması yeni notları da temizler. TR/EN/JA, harita düğmeleri, dokunmatik ve W/S/ok/E klavye kontrolleri desteklenir.

- BM13 — **Interactive Equipment:** M-04'te iki sanal fanın akış dengesi, P-06'da frekans/genlik/DC ofset kontrollü OSC-17 osiloskopu ve S-09'da üç özgün 12 saniyelik sentetik dalga izinden oluşan REC-17 bant arşivi. Bant seçme, oynatma/duraklatma, sarma, konum seçimi ve salt okunur örnek doğrulaması. Bant cihazı görsel sinyal simülasyonudur; ses, gerçek kayıt ya da mikrofon erişimi yoktur. M-04 test konsolu tesis durumunu değiştirmez.
- Canvas 2D cihaz panelleri ve P-06'daki merkezi WebGL osiloskop ekranı aynı ayarları kullanır; S-09 makaraları bant konumuna göre döner. Hareket kapalıyken dekoratif animasyonlar sabittir; kullanıcı başlattığı bant zamanlamasını kontrol edebilir. WebGL kullanılamadığında cihaz kontrolleri ve Canvas çizimleri şema modunda çalışır.
- Üç isteğe bağlı test mührü, mevcut saha kaydındaki geri uyumlu `equipment` dizisine kaydedilir. Cihaz ayarları oturum içindir; doğrulama mühürleri yeniden yüklemede korunur. Saha sıfırlaması ekipman kayıtlarını da temizler. Eski günlükler, batı hattı notları, bakım, olay ve final koşulları değişmemiştir. Erişilebilir klavye kontrolleri, TR/EN/JA metinleri ve mobil düzen. Yeni resim veya ses dosyası eklenmedi.

- BM14 — **The Research Shift / SHIFT-17:** isteğe bağlı personel görev kartı, 6 görev grubu ve 17 zorunlu kanıt. Dört laboratuvar referansı, bir olay sonucu, dört personel günlüğü, iki batı hattı notu ve üç cihaz mührü, iki H/OS SEALED dosyası ve bir TX-98 sonucu. Önceden kazanılmış kayıtlar sayılır; grup sırası zorunlu değildir. Bakım kayıtları, ikinci olay sonucu, H-00 ve ek final sonuçları bonus kanıtlardır.
- Vardiya kartı mevcut denetleyicilerin doğrulanmış kayıtlarını salt okunur olarak takip eder. Araştırma terminalindeki görev düğmesi uygun bölüme yönlendirir; saha rotasında bağlı bir sonraki durağı gösterir, ışınlanma veya yeni geçiş kilidi yoktur. Mobil kart kapatılabilir. Türkçe, İngilizce, Japonca ve düşük hareket tercihi korunur.
- Yerel `hazeyn-sector-h-shift-v1` kaydı yalnızca isteğe bağlı en fazla 32 karakterlik rumuzu, kabul durumunu ve mühürlenmiş raporun kanıt anlık görüntüsünü saklar. Mühür 17/17 koşulunda kullanıcı tarafından oluşturulur; rapor seçili dilde UTF-8/BOM metin dosyası olarak indirilebilir. Gerçek personel kimliği veya kriptografik imza değildir. Görevler daha sonra sıfırlansa bile tarihsel rapor korunur. Vardiyayı sıfırlamak diğer kayıtları silmez. Yeni görsel, ses veya harici bağımlılık yoktur.

- BM15 — **Environmental Storytelling:** on durağa özgü, tesisin beş olay durumuna ve mühürlü vardiya raporuna tepki veren metin anons hattı. Altı ana odada ayrı, salt okunur duvar terminalleri: yerel kayıt veya eğitim mührü durumu ve özgün personel notları. Geçişte ve CCTV modunda yerel terminal kapatılır; şema modunda da çalışır. TR/EN/JA desteklenir.
- Altı özgün prosedürel WebGL pano, ortam durumuyla değişen tarama göstergesi ve vardiya devir lambası eklenmiştir. Mühürlü rapor yeşil devir lambasıyla gösterilir; olay durumu ve erişim kuralları değişmez. Hareket kapalıyken raster sabittir. Yeni kayıt anahtarı, zorunlu görev, ses dosyası veya harici varlık eklenmemiştir.

- BM16 — **Immersion & Final Polish:** üç bölgesel, isteğe bağlı ortam sesi (aktarım hattı, makine/atölye, arşiv/gözlem). İki yeni özgün yapay zekâ üretimi döngü (`h17-machine-ambience.mp3`, `h17-archive-ambience.mp3`); hareket açıkken yumuşak çapraz geçiş, düşük hareket tercihinde doğrudan değişim.
- BM16: yedi bağımsız özgün İngilizce saha anonsu (`h17-pa-*.mp3`) ve seçili dilde TR/EN/JA altyazı. Sesli anons ayrı düğmeyle etkinleştirilir, varışta çalar ve ortam sesini geçici olarak kısar. Hareket halinde veya CCTV görünümünde anons durur; ortak tesis ses seviyesi ve sessize alma her iki kaynağı kontrol eder. Saha bölümünden ayrılınca ya da sekme gizlenince sesler durur; yeniden açma kullanıcıya bağlıdır. Yeni yerel kayıt anahtarı yoktur. Oyun sesleri veya müziği kullanılmamıştır.
- BM16: prosedürel bölgesel sıcak/soğuk aydınlatma, konsol ışık yayılımı, CRT tarama katmanı ve durak geçişi sırasında kaynak/hedef oda ve kat göstergesi. Düşük hareket ve WebGL'siz şema görünümü desteklenir; mevcut tesis koşulları, ilerleme kayıtları ve görevler korunur.
- Doğrulama: yeni MP3'lerin çözülmesi, süre/seviye kontrolleri ve tarayıcı oynatma durumları; dinleyerek telaffuz ve ses kalitesini değerlendirme henüz yapılmadı.

- BM17 — **Release Candidate:** H/OS kayıt monitöründeki olay sonucu sayacının veri anahtarı eşlemesi düzeltildi. Teslim kılavuzu için `yayin_linki.txt` eklendi; ZIP kök düzeni ve boyut sınırı belgelendi.

- BM17 doğrulaması (1 Ocak 2027): ayrı tarayıcı kökeninde sıfır kayıtla 4/4 laboratuvar görevi, 2/2 olay sonucu ve H-00, 4/4 saha günlüğü, 2/2 batı notu, 3/3 ekipman mührü, 4/4 bakım kaydı, 2/2 H/OS proje dosyası, 3/3 final ve 17/17 vardiya kanıtı gerçek arayüz üzerinden tamamlandı. H-00 kartı ve vardiya TXT dışa aktarımı oluştu; PNG 1000×560 doğrulandı. Yenileme sonrası kayıtlar ve mühür korundu; saha sıfırlaması diğer sonuçları ve tarihsel raporu silmedi.
- 320px Japonca görünümde yedi portal sayfası × üç tema (21 kombinasyon), Sector H tamamlanmış final/vardiya üç dilde, ayrıca H/OS, olay ve saha ekranları taşma olmadan çalıştı. Portalda müzik açıkken ana menü geçişi ve Café → Sector H bağlantısı doğrulandı. 8 HTML, 20 CSS, 28 JS dosyasında gömülü CSS/JS, olay özniteliği, kırık yerel referans veya yinelenen ID bulunmadı; JavaScript sözdizimi ve MP3 çözme denetimleri temiz. Testler beta dalında yapıldı; mevcut GitHub Pages ana portalı erişilebilir, BM17 henüz ana dalda yayınlanmadı.
- BM17 performans incelemesi: sahadaki mevcut yaklaşık 25 FPS çizim sınırı, sabit WebGL tamponları, düşük hareket koşulu ve gizli sekmede çizimin durdurulması korundu. Ayrı cihazlarda FPS/CPU profili çıkarılmadı; performans artışı iddia edilmez. Teslim paketi oluşturulmadı.
