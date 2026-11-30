# عدسة — عالم التصوير الفوتوغرافي

مدونة تصوير عربية مبنية بـ React وVite وTailwind CSS v4، ضمن تمرين عملي على التوجيه (Routing) باستخدام `react-router-dom`.

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يطبعه Vite، عادةً `http://localhost:5173`.

```bash
npm run build
npm run preview
```

## المسارات

| المسار | الصفحة | الفكرة |
| --- | --- | --- |
| `/` | Home | المسار الافتراضي داخل التخطيط المشترك |
| `/blog` | Blog | حالة البحث والتصفية في `useSearchParams` |
| `/blog/:id` | BlogDetails | مقطع ديناميكي مع `useParams` |
| `*` | NotFound | مسار بديل لأي عنوان غير معروف |

## حالة المدونة في الرابط

`/blog?search=الضوء&category=بورتريه&page=2&view=list`

- `search`: بحث غير حساس لحالة الأحرف في عنوان المقال.
- `category`: القسم المختار، والقيم مأخوذة من بيانات المقالات.
- `page`: رقم الصفحة، ستة مقالات في الصفحة.
- `view`: `grid` أو `list`، ويُستخدم مكوّن `PostCard` نفسه في الحالتين.

يُعاد ضبط الصفحة إلى الأولى عند تغيير البحث أو القسم، وتبقى النتائج كما هي بعد التحديث أو الرجوع في المتصفح.

## البنية

```text
src/
  data/posts.json
  layouts/MainLayout.jsx
  components/
    Navbar.jsx  Footer.jsx  PostCard.jsx  SearchBar.jsx
    CategoryFilter.jsx  ViewToggle.jsx  Pagination.jsx
    SectionHeading.jsx  ScrollToTop.jsx
  pages/
    Home.jsx  Blog.jsx  BlogDetails.jsx  NotFound.jsx
  utils/formatDate.js
  App.jsx
  main.jsx
  index.css
```

## ملاحظات

- المحتوى عربي بالكامل واتجاه الصفحة `rtl`.
- البيانات محلية من `src/data/posts.json`، ولا توجد طلبات شبكة أو خادم.
- ألوان الهوية معرّفة في `@theme` داخل `src/index.css`، ويمكن استخدامها كأدوات Tailwind مثل `bg-accent` و`text-accent`.
- الشعار في `public/logo.png` ويُستخدم في الشريط والتذييل وأيقونة المتصفح. لاستبداله ضع شعارك بالاسم نفسه.
