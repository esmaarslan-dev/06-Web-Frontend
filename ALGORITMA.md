# Proje 5: Modern Görev Planlayıcı ve Canlı Döviz Kartı (HTML5, BootStrap 5 & ES6+ JS)

## 1. Girdi (Input) | İşlemler (Process) | Çıktılar (Output) |
| :--- | :--- | :--- |
| Görev Metni ('string')<br>Sayfa Yüklendiğinde API isteği ('fetch') | 1. Boş görev girişini kontrol et; doluysa DOM listesine yeni görev kartı ekle ve SweetAlert2 ile bildirim göster.<br>2. Göreve tıklanınca tamamlandı çizgisi çek, sil butonunda listeden kaldır.<br>3. 'async/await' ve 'fetch' ile güncel USD/EUR kurlarını çekip ekrana bas. | Dinamik Görev Listesi ve<br>Canlı Döviz Kuru Kartı |

## 2. Türkçe Sözde Kod (Pseudocode)
1. BAŞLA
2. Sayfa yüklendiğinde ('DOMContentLoaded') canlı döviz APı'sine asenkron 'fetch' isteği at.
3. Gelen JSOn verisinden USD ve EUR kurlarını ayıkla ve ilgili HTML kartlarını yazdır (Hata olursa yakala).
4. Kullanıcı "Ekle" butonuna bastığında input değerini oku.
5. EĞER input boş İSE: SweetAlert2 ile uyarı göster.
6. DEĞİLSE: Yeni bir '<li>' elemanı oluştur, görev listesine ekle , inputu temizle ve başarı bildirimi göster. 
7. BİTİR

## 3. Meramid Akış Diyagramı
''' mermaid
flowchart TD
    A([sayfa Yüklendi]) --> B[Asenkron Fetch: Döviz API]
    B --> C{Veri Geldi mi?}
    C -- Evet --> D[USD & EUR Kartlarını Güncelle]
    C -- Hayır --> E[Hata Mesajı Göster]
    A --> F[/Kullanıcı Görev Girer/]
    F --> G{Metin Boş mu?}
    G -- Evet --> H[SweetAlert2 Uyarı]
    G -- Hayır --> I[DOM Listesine Görev Ekle]
'''    