# Seslerin kaynakları ve lisansları

Blok flüt ve metronom sesini uygulama kendisi üretir ([js/audio.js](../js/audio.js)). Öteki enstrümanların sesi bu klasördeki kısa kayıtlardan gelir. Kayıtlar tek kanala indirildi, kısaltıldı, ses düzeyleri eşitlendi ve MP3 olarak yeniden kodlandı.

| Klasör | Kaynak | Yapan | Lisans | Ne yapıldı |
|---|---|---|---|---|
| `piano/` | [Salamander Grand Piano](https://github.com/Tonejs/audio/tree/master/salamander) | Alexander Holm | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Kısaltıldı, yeniden kodlandı |
| `guitar/` | [FreePats · Spanish classical guitar](https://freepats.zenvoid.org/Guitar/acoustic-guitar.html) (2019-06-18) | FreePats projesi | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Kısaltıldı, yeniden kodlandı |
| `mandolin/` | [Versilian Community Sample Library](https://github.com/sgossner/VCSL) · Strumstick (Finger) | Versilian Studios ve katkıda bulunanlar | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | **Mandolin kaydı değildir.** Üç telli bir çalgının iki kaydı, mandolinin çift teli gibi 5 sent ve 8 ms arayla üst üste bindirildi, tınısı ayarlandı |
| `trumpet/` | [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) · Trumpet, sustain | Versilian Studios | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Kısaltıldı, tizleri biraz kısıldı |
| `baritone/` | [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) · Tenor Trombone, sustain | Versilian Studios | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | **Bariton kaydı değildir.** Tenor trombon kaydı, baritonun yumuşak sesine yaklaşması için süzüldü |

Dosya adı, kaydın duyulan perdesidir (MIDI numarası; 60 = orta Do). Akort farkları ve düzeyler [js/voices.js](../js/voices.js) içindedir. Kayıtlar değişirse [js/version.js](../js/version.js) içindeki `SOUND_EDITION` artırılır; yoksa kurulu uygulamalar eskisini kullanmayı sürdürür.
