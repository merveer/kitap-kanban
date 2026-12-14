# Proje Planlama ve Veri Modeli Dokümanı

> Bu doküman, **TNCGroup Web Geliştirme; Yapay Zeka Proje Yönergesi** kapsamında **Adım 4 (Yapay Zeka ile Planlama)** gereksinimini karşılamak üzere hazırlanmıştır.

---

## 1. Uygulama Fikri ve Amaç

**KitapKanban**, kullanıcıların kişisel okuma alışkanlıklarını görsel bir Kanban panosu üzerinden yönetmesini sağlayan modern bir web uygulamasıdır. Kullanıcılar okumak istedikleri, aktif olarak okudukları ve bitirdikleri kitapları üç sütunlu yapı üzerinde takip edebilir; sayfa ilerlemesini güncelleyebilir, puan ve kişisel not ekleyebilir ve verilerini tarayıcılarının `LocalStorage` alanında güvenle saklayabilir.

---

## 2. Ekranlar ve Kullanıcı Akışları

1. **Üst Yönetim Çubuğu (Header)**
   - Marka kimliği, gerçek zamanlı arama kutusu (kitap adı, yazar, notlar).
   - JSON dışa aktarma, JSON içe aktarma, örnek verileri geri yükleme, aydınlık/karanlık tema geçişi ve **Yeni Kitap Ekle** butonu.
2. **İstatistik ve Yıllık Hedef Paneli (StatsBar)**
   - Toplam kitap sayısı, şu an okunan, tamamlanan, toplam okunan sayfa sayısı.
   - Etkileşimli `+ / -` butonlarıyla ayarlanabilir **Yıllık Okuma Hedefi** ilerleme çubuğu.
3. **Filtreleme ve Sıralama Çubuğu (FilterBar)**
   - Kategori rozetleri (Roman, Bilim Kurgu, Klasik, Tarih & Bilim, Yazılım & Teknoloji vb.).
   - Sıralama seçenekleri (En Yeni, A-Z, Puan, İlerleme Yüzdesi).
4. **Üç Sütunlu Kanban Panosu (`Okunacak`, `Okunuyor`, `Bitti`)**
   - Her kitap kartında özel kitap sırtı efektli kapak alanı (veya harici kapak URL'si), yazar adı, kategori rozeti, 5 yıldızlı puanlama, kişisel not önizlemesi, okuma ilerleme çubuğu (`+10 sf`, `+25 sf` hızlı artırma) ve sütunlar arası **durum değiştirme butonları** + **sürükle-bırak (Drag & Drop)** desteği.
5. **Kitap Ekleme / Düzenleme Modalı (`BookModal`)**
   - Form doğrulama, kapak renk teması seçici, isteğe bağlı kapak URL'si, sayfa sayısı, puan ve not alanları.
6. **Silme Onay Modalı (`DeleteConfirmModal`) ve Bildirimler (`Toast`)**
   - Yanlışlıkla silmeyi önleyen onay penceresi ve her işlemde kullanıcıya anlık geri bildirim.

---

## 3. Bileşen Mimarisi

```text
App
├── Header
├── StatsBar
├── FilterBar
├── KanbanColumn (x3: Okunacak, Okunuyor, Bitti)
│   └── BookCard (xN)
├── BookModal
├── DeleteConfirmModal
└── Toast
```

---

## 4. Veri Modeli (`LocalStorage`)

Uygulama sunucusuz (stateless frontend) çalışır ve üç `LocalStorage` anahtarı kullanır:

| Anahtar | Tür | Açıklama |
| --- | --- | --- |
| `kitap-kanban-books-v1` | `Book[]` | Kullanıcının tüm kitap kayıtları |
| `kitap-kanban-goal-v1` | `number` | Yıllık kitap okuma hedefi (varsayılan: `12`) |
| `kitap-kanban-theme-v1` | `boolean` | Karanlık tema tercihi (`true` / `false`) |

### `Book` Nesne Şeması

```json
{
  "id": "book-3",
  "title": "Dune",
  "author": "Frank Herbert",
  "genre": "Bilim Kurgu",
  "status": "reading",
  "totalPages": 712,
  "currentPage": 428,
  "rating": 5,
  "coverTheme": "indigo",
  "coverUrl": "",
  "notes": "Arrakis gezegenindeki ekoloji ve felsefe kurgusu olağanüstü.",
  "createdAt": "2026-11-20T09:15:00.000Z"
}
```

- `status` değerleri: `'to-read'` | `'reading'` | `'completed'`
- `coverTheme` değerleri: `'crimson'` | `'indigo'` | `'emerald'` | `'amber'` | `'violet'` | `'slate'`
