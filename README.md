# BSM447 Dönem Ödevi — Formula 1 2025 Takımlar Puan Durumu

- **Öğrenci No:** B211210552
- **Konu ve Varyant:** K15-b — Formula 1 Puan Durumu (2025 Takımlar)
- **Kullanılan API:** `https://api.jolpi.ca/ergast/f1/2025/constructorstandings/`
- **Ek Kural:** 8. Son 5 arama (arama kutusu altında çip olarak gösterilir, dokununca arama yapılır)
- **Kalıcı Veri Yöntemi:** `AsyncStorage` (`@react-native-async-storage/async-storage`)

## Özellikler
- **Liste Ekranı:** 2025 Formula 1 takımlar puan durumunu API'den canlı çeker, `FlatList` (`keyExtractor: constructorId`) ile listeler. Her satırda sıra, takım adı, puan, lidere puan farkı (`-x`) ve ilk 3 sıraya Altın/Gümüş/Bronz rozet gösterilir.
- **Arama ve Son 5 Arama (Ek Kural 8):** Büyük/küçük harfe duyarsız arama yapar; son 5 arama çip olarak listelenir ve `AsyncStorage` ile kalıcı olarak saklanır.
- **Detay Ekranı:** Seçilen takımı `route.params` ile alır; puan, galibiyet, uyruk ve lidere puan farkını gösterir. "Kaydet / Kaydedilenlerden Çıkar" düğmesi buradadır.
- **Kaydedilenler Ekranı:** Kaydedilen takımları `AsyncStorage` üzerinden kalıcı olarak listeler; uygulama kapatılıp açıldığında veriler korunur.

## Ekran Görüntüleri
<img width="912" height="605" alt="image" src="https://github.com/user-attachments/assets/b5f730db-c680-4b88-92c0-83e8b6953602" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1683fb0c-01ce-4f56-9c99-518b811b85cd" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b045f52d-7e03-41da-bd12-640f2a4022f5" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/31cc0095-7f1f-4d0b-85ce-563aa9219b9e" />
<img width="740" height="1600" alt="WhatsApp Image 2026-12-14 at 11 42 34 PM (1)" src="https://github.com/user-attachments/assets/7bc8fefb-9c25-4d9d-9c70-d6adf0422edd" />
<img width="740" height="1600" alt="WhatsApp Image 2026-12-14 at 11 42 35 PM" src="https://github.com/user-attachments/assets/e6ba5a13-0e6f-4d57-9896-2533def7ebd1" />
<img width="740" height="1600" alt="WhatsApp Image 2026-12-14 at 11 42 34 PM" src="https://github.com/user-attachments/assets/b34699db-eb4d-47ea-b6e8-8f7defac3c96" />

## APK ve Ekran Kaydı Bağlantıları
- **Android APK İndirme Bağlantısı: https://expo.dev/accounts/saadshomry/projects/bsm447-odev-b211210552/builds/dba4cc82-39d7-4474-a79e-f49203a0221f
- **Uygulama Ekran Kaydı: https://github.com/Saadalshomry/bsm447-odev-B211210552/blob/main/uygulama%20videosu.mp4

