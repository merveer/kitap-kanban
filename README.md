# 📚 KitapKanban — Kişisel Okuma Takip & Kütüphane Panosu

**TNCGroup — Web Geliştirme; Yapay Zeka Proje Yönergesi** kapsamında geliştirilmiş, modern arayüzlü ve `LocalStorage` destekli üç sütunlu Kanban kitap takip uygulamasıdır.

> **Canlı Demo:** `<!-- Yayına aldıktan sonra Netlify / Vercel linkinizi buraya ekleyin -->`  
> **GitHub Deposu:** https://github.com/merveer/kitap-kanban

---

## 🖼️ Proje Ekran Görüntüleri

### Aydınlık Tema (Ana Pano)
![KitapKanban Aydınlık Tema](./screenshots/ana-ekran.png)

### Karanlık Tema
![KitapKanban Karanlık Tema](./screenshots/karanlik-tema.png)

---

## 🎯 Proje Açıklaması

**KitapKanban**, kullanıcıların okuma alışkanlıklarını düzenli ve görsel bir şekilde takip etmelerini sağlar. Kitaplar **Okunacak**, **Okunuyor** ve **Bitti** olmak üzere üç Kanban sütununda organize edilir. Tüm kitap verileri, yıllık okuma hedefi ve tema tercihi tarayıcının `LocalStorage` alanında kalıcı olarak saklanır.

### Öne Çıkan Özellikler

- **Üç Sütunlu Kanban Panosu:** `Okunacak`, `Okunuyor` ve `Bitti` sütunları arasında **durum değiştirme butonları** veya **sürükle-bırak (Drag & Drop)** ile hızlı geçiş.
- **Zengin Kitap Kartları:** Kitap sırtı efektli özel renkli kapak tasarımı (veya isteğe bağlı kapak görseli URL'si), yazar adı, renkli kategori rozeti, 5 yıldızlı puanlama ve kişisel not önizlemesi.
- **Sayfa İlerleme Takibi:** `Okunuyor` sütunundaki kitaplarda ilerleme çubuğu ve tek tıkla `+10 sf` / `+25 sf` sayfa güncelleme (son sayfaya ulaşıldığında otomatik olarak `Bitti` sütununa taşınır).
- **Özet İstatistikler ve Yıllık Hedef:** Toplam kitap, okunuyor, tamamlanan, toplam okunan sayfa sayısı ve `+ / -` butonlarıyla ayarlanabilir **Yıllık Okuma Hedefi** ilerleme kartı.
- **Arama, Filtreleme ve Sıralama:** Kitap adı, yazar veya notlarda anlık arama; kategoriye göre filtreleme; en yeni, alfabetik (A-Z), puan ve ilerlemeye göre sıralama.
- **Karanlık / Aydınlık Tema:** Tek tıkla tema değişimi ve tercihin `LocalStorage` üzerinde saklanması.
- **JSON Yedekleme & Geri Yükleme:** Kütüphaneyi JSON dosyası olarak dışa aktarma, içe aktarma ve tek tıkla örnek verileri sıfırlama.
- **Duyarlı (Responsive) Tasarım:** Masaüstü, tablet ve mobil ekranlara tam uyumlu düzen.

---

## 🛠️ Kullanılan Teknolojiler

| Kategori | Teknoloji |
| --- | --- |
| **Arayüz Kütüphanesi** | React 19 |
| **Derleme Aracı** | Vite 6 |
| **Stil / CSS** | Tailwind CSS v4 |
| **İkonlar** | Lucide React |
| **Veri Saklama** | Web LocalStorage API (Özel `useLocalStorage` Hook) |
| **Sürüm Kontrolü** | Git & GitHub |
| **Yayına Alma** | Netlify / Vercel (`netlify.toml` ve `vercel.json` yapılandırmaları hazır) |

---

## 🤖 Yapay Zekanın Kullanıldığı Aşamalar

Bu proje, yönergeye uygun şekilde **Antigravity IDE** ve **Gemini** yapay zeka asistanı kullanılarak geliştirilmiştir:

1. **Planlama ve Veri Modeli Tasarımı (Adım 4):**
   - Uygulama fikri, kullanıcı akışları, bileşen ağacı ve `LocalStorage` veri şeması yapay zeka ile birlikte planlandı ([docs/PLAN.md](./docs/PLAN.md)).
2. **Proje İskeleti ve Yapılandırma (Adım 3):**
   - Vite + React + Tailwind CSS v4 kurulumu, `netlify.toml` ve `vercel.json` dağıtım ayarları oluşturuldu.
3. **Bileşen Geliştirme ve Stil Tasarımı (Adım 5):**
   - `Header`, `StatsBar`, `FilterBar`, `KanbanColumn`, `BookCard`, `BookModal`, `DeleteConfirmModal` ve `Toast` bileşenleri modüler yapıda üretildi.
   - Kitap kapakları için özel CSS sırt gölgesi, renkli kategori rozetleri, sürükle-bırak vurgulama ve karanlık tema renk paleti tasarlandı.
4. **Hata Ayıklama ve Doğrulama (Adım 5):**
   - Production derlemesi (`npm run build`) doğrulandı, karanlık tema Tailwind v4 `@custom-variant` yapılandırması ve sayfa ilerleme sınır durumları (0 ve toplam sayfa aşımı) kontrol edildi.
5. **Dokümantasyon (Adım 7):**
   - Kurulum adımları, proje mimarisi, veri modeli ve teslim dokümantasyonu (`README.md` ve `docs/PLAN.md`) yapay zeka desteğiyle hazırlandı.

### Örnek Geliştirme İstemleri
- *"React, Vite ve Tailwind CSS kullanarak 'Okunacak', 'Okunuyor' ve 'Bitti' sütunlarından oluşan bir kitap takip Kanban panosu tasarla. Kartlarda kapak alanı, yazar adı, sayfa ilerlemesi ve durum değiştirme butonları olsun."*
- *"Verileri tarayıcının LocalStorage alanında saklayan yeniden kullanılabilir bir `useLocalStorage` hook'u yaz ve JSON dışa/içe aktarma desteği ekle."*

---

## 📂 Proje Klasör Yapısı

```text
kitap-kanban/
├── docs/
│   └── PLAN.md                  # Planlama, bileşen mimarisi ve veri modeli
├── screenshots/
│   ├── ana-ekran.png            # Aydınlık tema ekran görüntüsü
│   └── karanlik-tema.png        # Karanlık tema ekran görüntüsü
├── src/
│   ├── components/
│   │   ├── BookCard.jsx         # Kitap kartı, kapak, puan, ilerleme ve durum butonları
│   │   ├── BookModal.jsx        # Kitap ekleme / düzenleme penceresi
│   │   ├── DeleteConfirmModal.jsx
│   │   ├── FilterBar.jsx        # Kategori filtreleri ve sıralama
│   │   ├── Header.jsx           # Arama, tema, JSON yedekleme ve ekle butonu
│   │   ├── KanbanColumn.jsx     # Sürükle-bırak destekli Kanban sütunu
│   │   ├── StatsBar.jsx         # Özet istatistik kartları ve yıllık hedef
│   │   └── Toast.jsx            # İşlem bildirimleri
│   ├── data/
│   │   └── initialBooks.js      # Örnek başlangıç verileri, kategoriler ve temalar
│   ├── hooks/
│   │   └── useLocalStorage.js   # Kalıcı depolama hook'u
│   ├── App.jsx                  # Ana uygulama bileşeni
│   ├── index.css                # Tailwind CSS ve özel stiller
│   └── main.jsx                 # Uygulama giriş noktası
├── index.html
├── netlify.toml                 # Netlify dağıtım yapılandırması
├── vercel.json                  # Vercel dağıtım yapılandırması
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js `v18+` ve `npm`

### Adımlar

```bash
# 1. Depoyu klonlayın
git clone https://github.com/merveer/kitap-kanban.git
cd kitap-kanban

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açarak uygulamayı görüntüleyebilirsiniz.

### Production Derlemesi

```bash
npm run build
npm run preview
```

---

## 🌐 Yayına Alma (Netlify / Vercel)

Proje doğrudan yayına alınmaya hazırdır:

- **Netlify:** GitHub deponuzu Netlify'a bağladığınızda `netlify.toml` sayesinde `npm run build` ve `dist` klasörü otomatik algılanır. Alternatif olarak `npm run build` sonrası oluşan `dist/` klasörünü [Netlify Drop](https://app.netlify.com/drop) ekranına sürükleyip bırakabilirsiniz.
- **Vercel:** GitHub deponuzu Vercel'e aktarın; Vite projesi otomatik tanınır ve yayına alınır.

---

## 🎓 Eğitim Programı Bilgisi

Bu proje, **TNCGroup — Web Geliştirme; Yapay Zeka Proje Yönergesi** kapsamında hazırlanmıştır.
