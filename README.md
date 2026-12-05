# Second Brain — تطبيق الإنتاجية

تطبيق إنتاجية بواجهة موبايل مبني بـ **React 18 + Vite 6 + Tailwind CSS 4**، مُصدَّر من Figma Make
(ملف `Untitled.fig` على درايف) ومندمج في هذا المستودع.

وصف التطبيق من إعدادات Figma: *"A minimalist productivity app that helps users organize tasks,
projects, goals, and habits with clear insights and seamless life management."*

## التشغيل

يتطلب Node 22 و pnpm 10 (مثبّتان في `.mise.toml`).

```bash
pnpm install
pnpm dev      # خادم التطوير على المنفذ 8443 افتراضيًا (أو $PORT)
pnpm build    # بناء للإنتاج إلى dist/
pnpm preview  # معاينة بناء الإنتاج
```

## الشاشات

التطبيق ملف واحد (`src/app/App.tsx`) ينتقل بين 18 شاشة:

`splash` · `onboarding` · `login` · `home` · `calendar` · `tasks` · `projects` ·
`project-detail` · `notes` · `goals` · `stats` · `profile` · `add` · `search` ·
`notifications` · `health` · `ai` · `watch`

شريط التنقل السفلي يضم خمسة أقسام: Home، Calendar، Tasks، Health، AI، مع زر إضافة عائم.

## البنية

```
src/
  main.tsx                  نقطة الدخول
  app/App.tsx               التطبيق كاملًا (الشاشات والمكوّنات)
  app/components/ui/        مكوّنات shadcn/ui (Radix + Tailwind)
  app/components/figma/     ImageWithFallback
  styles/                   fonts / tailwind / theme
vite.config.ts              إعداد Vite الأساسي (+ allowedHosts للمعاينة)
vite.figma.config.ts        غلاف Figma Make (أصول، aliases، site config)
.figma/                     سكربتات وإعدادات Figma Make و Code Layers
guidelines/Guidelines.md    إرشادات المشروع لوكيل Figma Make
```

## الاعتماديات الرئيسية

- `react` 18.3.1 · `react-dom` 18.3.1 · `react-router` 7.13
- `recharts` 2.15 — الرسوم البيانية
- `lucide-react` — الأيقونات
- `@radix-ui/*` + `shadcn/ui` — مكوّنات الواجهة
- `tailwindcss` 4.1 + `@tailwindcss/vite`

يستخدم المشروع `pnpm` مع قفل `pnpm-lock.yaml`، و Vite مقيّد على الإصدار 6.3.5 عبر override.

## ملاحظات الدمج

- استُبدلت محتويات المستودع السابقة بالكامل بمشروع Figma.
- أُعيد توليد `pnpm-lock.yaml` لأن القفل المصدَّر لم يكن متوافقًا مع `package.json`
  (5 حزم dev ناقصة من القفل).
- أُضيف `server.allowedHosts` في `vite.config.ts` للسماح لمضيف المعاينة الخارجي.
- أُضيفت حزمتا `@tailwindcss/oxide` و `esbuild` إلى `onlyBuiltDependencies` في
  `pnpm-workspace.yaml` لتنفيذ سكربتات البناء الأصلية.

## الترخيص والحقوق

المشروع يحتوي مكوّنات من [shadcn/ui](https://ui.shadcn.com/) (رخصة MIT) — انظر `ATTRIBUTIONS.md`.
