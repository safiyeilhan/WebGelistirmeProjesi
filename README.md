# TuneVault

Kişisel müzik arşivi oluşturma, düzenleme, puanlama ve filtreleme yapabileceğiniz modern web uygulaması. Veriler tarayıcıdaki `LocalStorage` üzerinde kalıcı olarak saklanır.

## Özellikler

- **Tam CRUD Desteği:** Yeni şarkı ekleme, mevcut kayıtları güncelleme, tekil silme ve onay pencereli tüm arşivi temizleme.
- **Arama, Filtreleme ve Sıralama:** Şarkı, sanatçı, albüm veya türe göre arama; tür ve favori filtreleme; yeni eklenen, puan, süre (`mm:ss` / saniye) ve alfabetik sıralama.
- **Akıllı Süre Yönetimi:** Girilen süreleri düzenli `mm:ss` formatına çevirme, toplam arşiv süresini hesaplama ve süreye göre sıralama.
- **Canlı Özet Kartları:** Toplam parça sayısı, favori sayısı, ortalama puan ve toplam süre göstergeleri.
- **Kalıcı Yerel Depolama:** Sayfa yenilendiğinde veya tarayıcı kapatılıp açıldığında kayıtların korunması.

## Kullanılan Teknolojiler

- **React** & **Vite**
- **Tailwind CSS**
- **Lucide React**
- **Browser LocalStorage**

## Kurulum ve Çalıştırma

Projeyi yerel ortamda çalıştırmak için:

```bash
npm install
npm run dev