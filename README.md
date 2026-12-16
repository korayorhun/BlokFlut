# BlokFlüt

Alto (Fa) blok flüt için adım adım çalışma uygulaması: nota, hangi deliklerin kapanacağını gösteren flüt resmi ve ayarlanabilir hız. İçinde marşlar (**İzmir Marşı**, **Amalimiz Efkarımız**, **Neşide-i Zafer**, **Alay Marşı**, **Kaçanik Marşı** kısa sürümü), **klasik eserler** (ünlü ezgiler: Brahms'ın Ninni'si, Greensleeves, Mozart'ın Eine kleine Nachtmusik'i, Petzold'un Menuet'i, Bach'ın Air'i, Beethoven'ın Für Elise'i; alto flüt için yazılanlar: Händel'in blok flüt sonatlarından bölümler, Marcello'nun Ciaccona'sı) ve yeni başlayanlar için 16 adımlık **Adım adım** yolu var: ilk sesten (Mi) başlayıp sol el, sağ el, çatal parmak Si♭, Fa majör gamı, bağlı çalma, noktalı marş ritmi, başparmak yarım ince sesler ve İzmir Marşı'nın notalarına kadar gider. Her adımın başlığının altında kısa bir çalışma notu durur.

**Uygulamayı aç:** https://korayorhun.github.io/BlokFlut/

![BlokFlüt: soldaki flüt çalınacak notanın parmak pozisyonunu, sağdaki nota şarkıyı gösterir](img/screenshot-wide.png)

![Akış görünümü: notalar ve parmak çubukları sağdan sola akar, mavi çizgiye gelince çalınır](img/screenshot-flow.png)

## Kurulum

Bağlantıyı açmak yeter. Uygulama gibi kendi simgesiyle açmak için:

- **Windows, Mac, Linux (Edge, Chrome):** uygulamanın sağ üstündeki **Yükle** düğmesi ya da adres çubuğundaki "Uygulamayı yükle" simgesi.
- **Android (Chrome):** menü → **Uygulamayı yükle** (ya da **Ana ekrana ekle**).
- **iPhone, iPad (Safari):** Paylaş → **Ana Ekrana Ekle**.

Bir kez açıldıktan sonra internet olmadan da çalışır.

## Güncellemeler

Kendiliğinden gelir. Uygulama her açılışta ve açık kaldıkça birkaç saatte bir yeni sürüme bakar, varsa arka planda indirir. Açılıştan hemen sonra hazır olursa kendini yeniler; sonradan gelirse altta **Yenile** düğmesi çıkar, basmasan da bir sonraki açılışta yeni sürüme geçer.

## Kullanım

1. Üstten şarkıyı seç; yeni başlıyorsan **Adım adım** grubundaki 1. adımdan başla. Soldaki flüt, çalman gereken notanın parmak pozisyonunu gösterir: dolu delik kapalı, boş delik açık. Yarım dolu başparmak: deliği tırnakla kapat, üstte küçük bir aralık bırak.
2. → ve ← ile notaları tek tek gez; her adımda nota çalar.
3. Hızı düşür (%50–70), **Metronom**'u aç, **Çal**'a bas. Uygulama bir ölçü sayar, sonra başlar.
4. Zorlandığın yerde **Döngü**'yü aç: seçili ölçüler tekrar tekrar çalar. Ayarlardan "her turda %5 hızlan"ı seçersen tempo kendiliğinden artar.
5. **Dinle** (mikrofon): ekrandaki notayı çaldığında uygulama seni duyar ve sıradaki notaya geçer.
6. **Akış** (başlığın sağında): notalar sağdan sola akar, mavi çizgiye geldiği anda çalınır. Alttaki sekiz şerit deliklerdir; çubuk sürdükçe o delik kapalı kalır, yani sıradaki parmak değişimi önceden görünür. Akışı sürükleyerek gezebilir, bir notaya dokunup oraya gidebilirsin. Telefonu yan çevirince notalar bütün ekrana yayılır.

### Notası olmayan eseri kulaktan çalışma (YouTube)

**Dinleyerek çalış** düğmesine (telefonda şarkı listesinin sonundaki “YouTube bağlantısı ekle…”ye) bas ve videonun bağlantısını yapıştır.

![Dinleyerek çalış: solda mikrofonun duyduğu nota ve parmağı, sağda YouTube videosu ve tekrar eden bölüm](img/screenshot-video.png)

- **Hız:** %25–100. Sesin perdesi değişmez.
- **Son 5 saniye:** az önce duyduğun yer tekrar tekrar çalar. Başını ve sonunu − + ile ya da çubuktaki uçları sürükleyerek ayarla; **‹ Bölüm ›** aynı uzunluktaki önceki ya da sonraki yere geçer.
- **Sıra bende:** video her turdan sonra bölüm kadar susar, o arada sen çalarsın.
- **Mikrofonu aç:** video susunca çaldığın notanın adı ve parmağı görünür, sırayla yazılır.

Video YouTube'un kendi oynatıcısında açılır (gizliliği artırılmış `youtube-nocookie.com`); uygulama videoyu indirmez ve bu bölümü açmadıkça YouTube'a bağlanmaz. Videodan önce reklam çıkabilir; bitince ya da atlayınca düğmeler çalışır. Bazı videoların sahipleri başka sitelerde oynatmaya izin vermez; o zaman aynı eserin başka bir kaydını dene.

Eşlik ettiğin kayıt başka bir tondaysa **Ayarlar → Ton** ile yarım ses kaydır; hızı alttaki **Hız** çubuğuyla kayda uydur.

| Tuş | İş |
|---|---|
| Boşluk | Çal / durdur |
| → ← | Sonraki / önceki nota |
| Home | Başa dön |
| + − | Hızı %5 artır / azalt |
| M | Metronom |
| L | Döngü |
| A | Nota / akış görünümü |
| N | Nota adlarını göster / gizle |
| ? | Yardım |

Parmak tablosu **barok (İngiliz)** sistemdir; alto flütlerin çoğu böyledir. Flütünde "German" yazıyorsa bazı notaların parmak pozisyonu farklıdır.

## Yeni şarkı ekleme

**Nota ekle** düğmesiyle:

- **Do-Re-Mi** yaz: `Do Re Mi Fa | Sol:2 Sol:2 | La La La La | Sol:4`. `:2` iki vuruş, `|` ölçü çizgisi, `Sol#` diyez, `Sib` bemol, `ince Do` bir oktav yukarı.
- **ABC** notası yapıştır.
- **MusicXML** (`.musicxml`, `.xml`, `.mxl`) ya da **MIDI** (`.mid`) dosyası seç; ezgi (en üstteki ses) alınır.
- **Klasörden yükle** ya da birden çok dosya seç: içindeki bütün nota dosyaları bir kerede eklenir, daha önce eklenenler atlanır, nota dosyası olmayanlar (PDF, resim) yok sayılır. Notalarını bilgisayarında bir klasörde tutabilir, yeni dosya koydukça klasörü yeniden seçebilirsin. Telefonda klasör yerine birden çok dosya seçilir.

Eklediğin şarkılar yalnız o cihazda saklanır; **Eklediklerim** sekmesinden `.abc` dosyası olarak indirebilirsin. **Hepsini yedekle** bütün eklediklerini tek bir ABC dosyasına koyar; başka bir cihazda **Yedekten yükle** ile hepsi geri gelir (zaten ekli olanlar atlanır). Bu dosyayı kendi özel deponda saklayabilirsin. Bir şarkıyı herkese kalıcı eklemek için ABC'sini [songs/library.js](songs/library.js)'e ekleyip yeni sürüm yayınla.

## Geliştirme

Derleme adımı yok: düz HTML, CSS ve JavaScript. Yerelde denemek için klasörü bir web sunucusuyla sun ve http://127.0.0.1:8765/ adresini aç:

```
python -m http.server 8765 --bind 127.0.0.1
```

`index.html` dosyadan çift tıklayarak da açılır, ama kurulum ve internetsiz çalışma yalnız http(s) üzerinde olur.

- **Testler:** sunucu açıkken `tests/run.ps1` (PowerShell; Edge ya da Chrome'u görünmez açar) ya da tarayıcıda http://127.0.0.1:8765/tests/. Sonuç `RESULT: PASS` olmalı. Adrese `?sw` eklenirse kurulum ve internetsiz çalışma da denenir; yayından sonra canlı sitede: `tests/run.ps1 -Url https://korayorhun.github.io/BlokFlut/tests/?sw -Budget 40000`.
- **Yeni sürüm:** [js/version.js](js/version.js)'teki sürümü artırıp yayınla. Önbellek adı bu sürümden gelir; artırılmazsa kurulu uygulamalar değişikliği almaz. Yeni bir dosya eklediysen [sw.js](sw.js)'teki `ASSETS` listesine de yaz (testler eksiği yakalar).

| Dosya | İçerik |
|---|---|
| `js/notes.js` | Nota adları ve parmak tablosu |
| `js/recorder.js` | Flüt çizimi |
| `js/score.js` | Nota okuma, ton kaydırma, nota çizimi (abcjs) |
| `js/player.js` | Zamanlayıcı: çalma, metronom, döngü |
| `js/flow.js` | Akış görünümü: sağdan sola akan notalar ve parmaklar |
| `js/audio.js` | Flüt sesi (Web Audio) |
| `js/importers.js` | Do-Re-Mi, MusicXML ve MIDI okuyucular |
| `js/pitch.js` | Mikrofonla perde algılama |
| `js/video.js` | Dinleyerek çalış: YouTube oynatıcısı, tekrar eden bölüm, duyulan notalar |
| `js/app.js` | Arayüz |
| `songs/library.js` | Şarkılar |
| `sw.js`, `manifest.webmanifest` | Kurulum, internetsiz çalışma, güncelleme |

## Lisans

[MIT](LICENSE.txt) © 2026 Koray Orhun.

Nota çizimi [abcjs](https://github.com/paulrosen/abcjs) ile yapılır (MIT, [vendor/abcjs-LICENSE.md](vendor/abcjs-LICENSE.md)). Uygulamadaki bütün notalar kamu malı eserlerdir: bestecileri 70 yıldan uzun süre önce öldü ya da ezgi anonimdir. Her şarkının kaynağı ABC'sindeki yorumlarda yazar. Marşlar Millî Savunma Bakanlığı Müzik Arşivi'nin özgün partilerinden, Händel ve Marcello'nun notaları Mutopia Project dizgilerinden (Björn Sothmann, CC BY-SA 3.0; yalnız kamu malı eserin notaları), ünlü ezgiler Mutopia'nın kamu malı (Public Domain) dizgilerinden alındı. Telifi süren eserler eklenmez; onlar için **Nota ekle** kullanılır, eklenen nota yalnız o cihazda kalır.
