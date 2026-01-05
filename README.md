# Lara+ — Premium Store (LaraFactory-inspired, better UX)

مشروع متجر إلكتروني حديث جاهز للتشغيل:
- Next.js (App Router) + Tailwind
- RTL/LTR (AR/EN)
- Currency switch (ILS/USD visual)
- Mega Menu متعدد المستويات
- Shop page فيها: Search + Sort + Price filter + Category/Subcategory
- Wishlist + Cart + Checkout (Mock payment)
- Auth modal + OTP flow (Mock)
- WhatsApp floating button
- SEO basics + robots + sitemap

---

## تشغيل المشروع

1) ثبّت الحزم:
```bash
npm install
```

2) شغّل التطوير:
```bash
npm run dev
```

افتح:
- http://localhost:3000  (رح يحولك تلقائيًا لـ /ar)

---

## How to run on Windows (final verified steps)

1) Install Node.js 18 or 20 (LTS).
2) Run:
```bash
npm install
npm run dev
```
3) Open http://localhost:3000 (auto-redirects to /ar).

---

## هيكل الملفات (مختصر)

- `app/[locale]/...` صفحات الموقع (Home / Shop / Product / Cart / Checkout / About / Contact / Policies / Wishlist / Account)
- `app/api/...` API Routes (Mock جاهزة للربط لاحقًا)
- `src/data/*.json` Seed data (categories + products)
- `src/i18n/*.json` ترجمة AR/EN
- `src/components/*` مكونات الواجهة
- `src/store/shop.ts` Zustand store (cart + wishlist + auth + currency) مع persist

---

## ملاحظات مهمة
- الدفع Mock Placeholder (حسب المتطلبات).
- الـ OTP Mock (أي رقم 6 خانات بيشتغل).
- الصور Placeholder من picsum/unsplash.
- جاهز للتطوير: ربط DB حقيقية + بوابة دفع + شحن.

## Admin Dashboard (موجودة الآن ✅)

- Login: `/ar/admin/login` أو `/en/admin/login`
- بعد الدخول: `/ar/admin` (Products / Categories / Orders / Settings)

### بيانات الدخول الافتراضية
- Password: `admin123`  (تقدر تغيّرها من `.env`)

> ملاحظة: التخزين في هذه النسخة عبر JSON داخل `src/data/*` بهدف السرعة. مناسب للـ MVP والتجربة.
> للإنتاج: ننقلها لـ SQLite/Postgres بسهولة لاحقًا.
