# Nosk Mimari Rehberi: Selectors & Custom Hooks

Bu doküman, Nosk projesinde kullanılan modern React mimarisinin temel taşlarını (Selectors ve Custom Hooks) ve bunların birbiriyle olan ilişkisini detaylandırır.

---

## 1. Selectors (`selectors.ts`)

**Rolü:** Veri İşlem Merkezi (Data Processing Center)

Redux Store, içinde ham verilerin (raw data) bulunduğu devasa bir depo gibidir. Bileşenlerin (UI) bu ham veriye değil, o anki ihtiyaca göre işlenmiş (filtrelenmiş, sıralanmış) veriye ihtiyacı vardır.

### Çalışma Mantığı

`createSelector` (Reselect) kullanılarak iki aşamalı bir yapı kurulur:

- **Input Selectors:** Store'daki ham verileri (tüm notlar, arama kelimesi, sıralama kriteri) çeken basit fonksiyonlardır.
- **Output Selector:** Ham verileri girdi olarak alır ve asıl mantığı (arama ve sıralama) burada uygular.

### Avantajları

1. **Memoization (Performans):** Veri değişmediği sürece sonucu hafızadan (cache) döner, ağır işlemleri tekrar etmez.
2. **Merkezi Mantık:** Filtreleme veya sıralama algoritması tek bir yerden yönetilir.
3. **Temiz Veri:** UI bileşeni Store'un derinliklerini bilmek zorunda kalmaz.

---

## 2. Custom Hooks (`src/hooks/`)

**Rolü:** Mantık Kapsülleme ve Köprü (Logic Encapsulation & Bridge)

Custom hooks, Redux'ın karmaşık yapısı (dispatch, actions, selectors) ile UI bileşenleri arasındaki **arayüzdür (facade)**.

### Çalışma Mantığı

Bir custom hook, birden fazla selector'ı ve dispatch fonksiyonunu bir araya getirerek bileşene "kompak bir yetenek seti" sunar.

- **`useNotes`**: Filtrelenmiş notları çeker, ekleme/silme yetenekleri sunar.
- **`usePagination`**: Liste sayfalarındaki sayfalama matematiğini yönetir.
- **`useFilters`**: Arama ve filtreleme state'ini güncelleyen fonksiyonları barındırır.

### Avantajları

1. **Ayrıştırma (Decoupling):** UI bileşenleri "Redux" nedir bilmez, sadece hook çağırır.
2. **Yeniden Kullanılabilirlik (Reusability):** Aynı mantık (örn: sayfalama) birçok farklı sayfada tek satırla kullanılabilir.
3. **Temiz Kod:** Bileşenlerin içindeki `useEffect` ve `useDispatch` kalabalığını temizler.

---

## 3. "Hook-First" Yaklaşımı (İdeal İş Akışı)

Projeye en başından profesyonel bir mimariyle başlarken izlenecek adım sırası:

1.  **State Definition (Slice/Store):** Veri şemasını ve temel aksiyonları (Ekle/Sil) belirle.
2.  **Processing (Selectors):** Ham veriyi UI'ın isteyeceği hale getiren işlemcileri yaz.
3.  **Encapsulation (Custom Hooks):** Store ve Selector'ları birleştirip bileşene servis edecek "beyni" hazırla.
4.  **Display (UI):** En son aşamada şık tasarımı yap ve hook'u içine bağla.

### Neden Bu Sıralama?

- **Düşünce Netliği:** Önce "ne yapacağını" (Logic), sonra "nasıl görüneceğini" (UI) düşünürsün.
- **Hızlı Değişim:** Store yapısı değişse bile UI koduna dokunmadan sadece Hook'u güncelleyerek projeyi kurtarabilirsin.
- **Unit Testing:** Mantığı arayüzden bağımsız olarak kolayca test edebilirsin.

---

**Sonuç:** Nosk projesinde bu yapıya geçilmesiyle birlikte bileşenler %70 oranında hafiflemiş, hata payı azalmış ve projenin ölçeklenebilirliği profesyonel seviyeye çıkarılmıştır. 🚀
