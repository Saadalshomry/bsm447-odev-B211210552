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




## APK ve Ekran Kaydı Bağlantıları
- **Android APK İndirme Bağlantısı:
- **Uygulama Ekran Kaydı: 

