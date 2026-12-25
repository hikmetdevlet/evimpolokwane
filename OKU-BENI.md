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

Taslaklar yalnızca `npm run dev` ile kendi bilgisayarınızda görünür. **Blog** bağlantısı ilk yazı yayınlanınca menüye kendiliğinden eklenir.

## Neyi nerede değiştiririm?

| Ne | Dosya (`web/` içinde) |
|---|---|
| Telefon, adres, saatler, duyuru | `src/data/site.ts` |
| Haftalık menü | `src/data/menu.ts` |
| Yaş grupları, TÜZDER oyunları | `src/data/programmes.ts` |
| Öğretmenler | `src/data/team.ts` |
| Sık sorulan sorular | `src/data/faqs.ts` |
| İç ve dış alan fotoğrafı | `src/assets/photos/indoor.jpg`, `outdoor.jpg` |
| PDF'ler | `public/downloads/application-form.pdf`, `fee-structure.pdf`, `code-of-conduct.pdf` |

Fotoğraf ve PDF'leri bu adlarla koymanız yeterli, sayfada kendiliğinden çıkarlar.

`npm run dev` ile bakarken kesik çizgili kutular görürsünüz. Bunlar eksik bilgi notlarıdır ve canlı sitede görünmez.
