# Nosk - Modern Task & Note Management

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?style=for-the-badge&logo=firebase)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.11-764ABC?style=for-the-badge&logo=redux)

**Profesyonel seviyede not ve görev yönetim uygulaması**

</div>

---

## ✨ Özellikler

- 📝 **Not Yönetimi** - Notlarınızı oluşturun, düzenleyin ve organize edin
- ✅ **Görev Takibi** - Görevlerinizi kategorize edin ve ilerlemelerini takip edin
- 🏷️ **Etiketleme Sistemi** - Notları ve görevleri etiketlerle ilişkilendirin
- 🔗 **Akıllı Bağlantılar** - Notlar, görevler ve etiketler arasında ilişki kurun
- 🔍 **Arama & Filtreleme** - Gelişmiş arama ve filtreleme seçenekleri
- 🌙 **Dark Mode** - Göz yormayan karanlık tema desteği
- 📱 **Responsive Tasarım** - Tüm cihazlarda uyumlu arayüz
- ☁️ **Cloud Sync** - Firebase Firestore ile gerçek zamanlı senkronizasyon

---

## 🛠️ Teknoloji Stack

| Kategori             | Teknoloji                          |
| -------------------- | ---------------------------------- |
| **Frontend**         | React 19, TypeScript               |
| **State Management** | Redux Toolkit, React-Redux         |
| **Backend/Database** | Firebase Firestore                 |
| **Routing**          | React Router DOM 7                 |
| **Animations**       | Framer Motion                      |
| **Styling**          | Vanilla CSS (Custom Design System) |
| **Charts**           | Chart.js, React-ChartJS-2          |
| **Build Tool**       | Vite                               |

---

## 🏗️ Mimari

Bu proje, modern React best practice'lerini takip eder:

```
src/
├── components/     # UI Bileşenleri
├── hooks/          # Custom Hooks (useNotes, useTasks, usePagination, vb.)
├── pages/          # Sayfa bileşenleri
├── redux/          # Redux slices, selectors, store
├── services/       # Firestore API servisleri
├── firebase/       # Firebase konfigürasyonu
└── index.css       # Global stiller ve design tokens
```

### Mimari Prensipler

- **Custom Hooks**: İş mantığı bileşenlerden ayrıştırılarak hook'larda toplanmıştır
- **Async Thunks**: Firestore işlemleri `createAsyncThunk` ile yönetilir
- **Memoized Selectors**: Performans için `createSelector` kullanılır
- **Type Safety**: Tam TypeScript desteği

---

## 🚀 Kurulum

```bash
# Repoyu klonla
git clone https://github.com/kullanici-adi/nosk.git

# Proje dizinine gir
cd nosk

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

### Firebase Kurulumu

1. [Firebase Console](https://console.firebase.google.com/) üzerinden yeni bir proje oluşturun
2. Firestore Database'i aktifleştirin
3. `src/firebase/firebase.ts` dosyasındaki config bilgilerini güncelleyin

---

## 📸 Ekran Görüntüleri

### Dashboard

Modern ve minimalist dashboard tasarımı ile tüm verilerinize tek bakışta ulaşın.

### Dark Mode

Göz yorgunluğunu azaltan, özenle tasarlanmış karanlık tema.

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

<div align="center">

**⭐ Beğendiyseniz yıldız vermeyi unutmayın!**

</div>
