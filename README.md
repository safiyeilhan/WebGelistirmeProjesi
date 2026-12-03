# TuneVault

Kisisel muzik arsivi, sarkilara puan verme, favori kayitlari yonetme ve tarayici `localStorage` ile kalici veri saklama ozellikleri sunan React tabanli web uygulamasi.

## Ozellikler

* **Sarki Ekleme, Listeleme, Guncelleme ve Silme:** Sarki adi, sanatci, album, tur, sure (`mm:ss` veya saniye) ve 1-5 arasi yildiz puani ile yeni sarki ekleme, mevcut kayitlari guncelleme ve onay penceresiyle silme.
* **Otomatik Eklenme Tarihi:** Yeni eklenen sarkilara eklenme tarihinin otomatik atanmasi ve kartlarda sure bilgisiyle birlikte gosterilmesi.
* **Arama, Tur Filtreleme ve Siralama:** Sarki, sanatci, album veya ture gore arama; tur bazli filtreleme; yeni eklenen, puan, sure ve alfabetik (A-Z) siralama secenekleri.
* **Favorilerim ve Profilim Gorunumu:** `Favorilerim` ile favori sarkilari suzme, ust menuden `Profilim` gorunumune gecerek tum arsiv ile ozet bilgileri (toplam parca, favori sayisi, ortalama puan ve son kayit tarihi) inceleme.
* **Iki Ondalikli Ortalama Puan:** Arsivdeki sarkilarin ortalama puaninin iki ondalik basamak (`0.00/5`) olarak gosterilmesi.

## Proje Yapisi

* `src/Components/` — `Navbar.jsx`, `TrackForm.jsx` ve `TrackList.jsx` bilesenleri
* `src/Pages/` — `HomePage.jsx` ana sayfa ve gorunum yonetimi
* `src/Interfaces/` — `trackData.jsx` veri olusturma, tur secenekleri ve bicimlendirme yardimcilari

## Kullanilan Teknolojiler

* React
* Vite
* Tailwind CSS
* Lucide React
* Browser `localStorage`

## Kurulum ve Calistirma

```bash
npm install
npm run dev