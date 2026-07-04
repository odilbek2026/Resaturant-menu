# 🍽️ Baraka Restaurant — Ofitsiant Dashboardi

Next.js (React) asosida qurilgan restoran boshqaruv paneli. 4 ta sahifadan iborat:

- **Stollar** — 6 ta stol chiroyli joylashtirilgan. Band stol ustiga bosilsa, o'sha stolning cheki chiqadi. Chekni sichqoncha bilan sudrab, "Chekni yakunlash" maydoniga tashlasangiz — buyurtma yakunlanadi va **Arxiv** sahifasiga o'tadi.
- **Menyu** — Ofitsiant uchun chiroyli card ko'rinishidagi menyu (taomlar, ichimliklar, desertlar). Stol tanlab, taom/ichimlik qo'shilsa, narxlar avtomatik hisoblanadi va tanlangan stolga buyurtma yuboriladi.
- **Aktiv** — Hozirda ochiq (yakunlanmagan) barcha cheklar ro'yxati.
- **Arxiv** — Yakunlangan barcha cheklar tarixi va umumiy tushum statistikasi.

Barcha ma'lumotlar quyidagi MockAPI endpointda saqlanadi:
```
https://69ce56e233a09f831b7d52bf.mockapi.io/test/test
```

## O'rnatish va ishga tushirish

```bash
npm install
npm run dev
```

So'ngra brauzerda [http://localhost:3000](http://localhost:3000) manzilini oching.

## Ishlab chiqarish uchun build

```bash
npm run build
npm start
```

## Texnologiyalar

- Next.js 14 (Pages Router)
- React 18
- CSS Modules (tashqi kutubxonasiz, toza CSS)
- MockAPI.io — ma'lumotlar bazasi o'rnida

## Papka tuzilishi

```
restaurant-dashboard/
├── pages/
│   ├── _app.js
│   ├── index.js        → /stollar ga yo'naltiradi
│   ├── stollar.js       → Stollar sahifasi
│   ├── menyu.js         → Menyu sahifasi
│   ├── aktiv.js         → Aktiv buyurtmalar
│   └── arxiv.js         → Arxiv
├── components/
│   ├── Layout.js        → Navigatsiya
│   ├── TableCard.js      → Stol vizuali
│   └── Receipt.js       → Chek (draggable)
├── lib/
│   ├── api.js           → MockAPI so'rovlari
│   └── menuData.js      → Menyu ma'lumotlari
└── styles/globals.css
```
# Resaturant-menu
