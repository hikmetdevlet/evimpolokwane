# Evim Preschool sitesi: kısa rehber

## Bu güncellemeyi kurmak

Klasör: `C:\evimweb\evimpolokwane`. VS Code terminalinde sırayla:

1. Eldeki hâli yedekleyin (`git status` ile gizli dosya olmadığına bakın):
   ```
   cd C:\evimweb\evimpolokwane
   git add .
   git commit -m "Yeni tasarimdan once"
   ```
   "nothing to commit" yazarsa sorun yok, devam edin.
2. Eski kaynak klasörünü silin. **Bunu atlamayın**, eski sayfalar yenilerle çakışır:
   ```
   Remove-Item -Recurse -Force web\src
   ```
3. Zip'in içindekileri `C:\evimweb\evimpolokwane` içine çıkarın, üzerine yazmayı onaylayın.
4. Deneyin:
   ```
   cd web
   npm install
   npm run dev
   ```
5. Beğendiyseniz yayınlayın:
   ```
   npm run build
   cd ..
   git add .
   git commit -m "Yeni tasarim ve blog"
   git push
   ```

Geri dönmek isterseniz: `git revert HEAD` ve `git push`.

## Blog yazmak

### Tarayıcıdan (en kolayı)
1. https://app.pagescms.org adresine GitHub hesabınızla girin.
2. Yalnızca `evimpolokwane` deposuna izin verin.
3. **Blog** bölümünde yeni yazı açın: başlık, tarih, fotoğraf, metin.
4. **Draft** kapalıysa yazı kaydedince yayınlanır. Site bir iki dakikada güncellenir.

VS Code'da çalışmadan önce `git pull` yapın, çünkü yazılar doğrudan GitHub'a kaydedilir.

### VS Code'dan
```
cd web
npm run new-post -- "Healthy lunch ideas"
```
Yazı `web/src/content/blog/` içinde açılır. Bitince `draft: true` satırını `draft: false` yapıp push edin.

Fotoğrafı `web/src/assets/blog/` içine koyun ve üst bölüme ekleyin:
```
cover: ../../assets/blog/ogle-yemegi.jpg
coverAlt: A plate with chicken, rice and vegetables
```

Taslaklar yalnızca `npm run dev` ile kendi bilgisayarınızda görünür. Yayınlanan yazılar **Parents' Corner** sayfasında kendiliğinden görünür.

## Veliler için etkinlik eklemek

Pages CMS'te **Activities for parents** bölümünde yeni kayıt açın: başlık, tema, yaş, PDF ve sayfanın bir resmi. **Draft** kapalıysa kaydedince Parents' Corner sayfasında görünür.

Hazır 19 etkinlik `web/src/content/activities/`, PDF'leri `web/public/activities/` içindedir. `evim-activity-pack.pdf` bu 19 sayfanın tek dosyasıdır, yeni eklediğiniz etkinlikler ona kendiliğinden girmez.

**This week at home** bölümü her pazartesi sıradaki üç etkinliğe geçer. Listesi `web/src/data/weekly.ts` içindedir.

## Neyi nerede değiştiririm?

| Ne | Dosya (`web/` içinde) |
|---|---|
| Gizlilik ve kullanım şartları | `src/pages/privacy.astro`, `src/pages/terms.astro` |
| Bilgi Sorumlusu (POPIA) | `src/data/site.ts` |
| Güvenlik başlıkları | `vercel.json` |
| Günlük program | `src/data/routine.ts` |
| Güvenlik kuralları | `src/data/safety.ts` |
| Ücretler | `src/data/fees.ts` ve `public/downloads/fee-structure.pdf`, ayrıca `faqs.ts` ve `programmes.ts` |
| NPO ve EMIS numarası | `src/data/site.ts` |
| Telefon, adres, saatler, duyuru | `src/data/site.ts` |
| Haftalık menü | `src/data/menu.ts` |
| Yaş grupları, TÜZDER oyunları | `src/data/programmes.ts` |
| Öğretmenler | `src/data/team.ts` |
| Sık sorulan sorular | `src/data/faqs.ts` |
| İç ve dış alan fotoğrafı | `src/assets/photos/indoor.jpg`, `outdoor.jpg` |
| PDF'ler | `public/downloads/application-form.pdf`, `fee-structure.pdf`, `code-of-conduct.pdf` |

Fotoğraf ve PDF'leri bu adlarla koymanız yeterli, sayfada kendiliğinden çıkarlar.

`npm run dev` ile bakarken kesik çizgili kutular görürsünüz. Bunlar eksik bilgi notlarıdır ve canlı sitede görünmez.

## Güvenlik kuralı (vercel.json)

Site yalnızca kendi dosyalarını çalıştırır. Dışarıdan bir araç (Google Analytics, sohbet penceresi, Facebook) eklenirse tarayıcı onu engeller. Böyle bir araç eklemeden önce ziyaretçiden onay istemek gerekir. Blogda video için adresi `https://www.youtube-nocookie.com/embed/...` biçiminde kullanın.
