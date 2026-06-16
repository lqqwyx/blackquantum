# BlackQuantum Aİ

Next.js 14 (App Router) tabanlı sohbet arayüzü.

## Yerelde çalıştırma
```
npm install
npm run dev
```
http://localhost:3000

## Vercel'e deploy
1. Bu klasörü GitHub reposuna yükle (veya `vercel` CLI ile doğrudan deploy et: `npm i -g vercel && vercel`).
2. Vercel dashboard'da "New Project" → repoyu seç → Framework otomatik "Next.js" algılanır → Deploy.
3. Build komutu: `next build`, Output: otomatik (.next).

## Yapı
- `app/page.js` — tüm arayüz mantığı (intro animasyonu, tema toggle, sohbet, duygu algılama)
- `app/globals.css` — tüm stiller ve animasyonlar (siyah/beyaz tema CSS değişkenleriyle)
- `app/layout.js` — sayfa başlığı/meta

## Sonraki adımlar (istersen)
- `generateReply` fonksiyonunu gerçek bir API çağrısına (örn. kendi backend'in veya bir LLM) bağlayarak yanıtları zenginleştirebilirsin.
- Duygu kelime listelerini (`NEGATIVE_WORDS`, `POSITIVE_WORDS`, `GREETINGS`) genişleterek algıyı iyileştirebilirsin.
