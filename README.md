# دربك — التصميم الجديد (معاينة فقط) · Darbak Stir Design (Preview Only)

> **الحالة: معاينة للمراجعة، ليست الموقع الحي.** الموقع الحقيقي يبقى على
> https://darbak.site كما هو، ولم يُلمس. هذا المستودع لعرض التصميم الجديد
> وفحصه قبل أي قرار تبديل.
>
> **Status: review preview, not the live site.** The real site stays at
> https://darbak.site untouched. This repo exists to review and audit the
> new design before any swap decision.

## ما هذا المشروع؟ · What is this?

- نفس صفحات موقع دربك وروابطها وعناوينها ونصوصها **حرفيًا كما هي** —
  لا إعادة صياغة، لا حذف، لا إضافة كلام. التغيير في التصميم فقط:
  التخطيط، شكل الخط ووزنه وتباعده، البطاقات، الظلال، الحركة.
- التصميم بأسلوب Stir: فكرة واحدة خاصة بالعلامة (خط «الدرب» الذهبي الذي
  يربط المدن)، صور حقيقية تُعرض كاملة، ولمسات دقيقة (توازن أسطر العناوين،
  ظلال متطبقة ملوّنة، زوايا متداخلة، أرقام ثابتة العرض، حركة عند التمرير
  تحترم تقليل الحركة).
- الألوان الأصلية ثابتة: أبيض وكحلي وبيج، وضع فاتح فقط. بدون أسعار،
  وبدون تقييمات أو ادعاءات مخترعة.

- Same Darbak pages, URLs, titles and copy **verbatim** — no rewriting,
  no deletions, no added marketing text. Only the design changes: layout,
  type shape/weight/spacing, cards, shadows, motion.
- Stir-style method: one brand idea (the golden «الدرب» route line),
  real photos shown in full, micro-polish (balanced heading breaks,
  layered tinted shadows, nested corners, tabular numbers, scroll arrival
  with reduced-motion support).
- Original colours kept: white, navy, beige, light only. No prices, no
  invented ratings or claims.

## حماية الفهرسة · Indexing safety

هذه المعاينة ممنوعة من الفهرسة حتى لا تنافس الموقع الحي:
`robots.txt` يمنع الكل، وكل صفحة تحمل `noindex,follow`، والروابط
الأساسية (canonical) تشير إلى darbak.site. خطوات التبديل الكاملة في
[SWAP.md](SWAP.md)، ونتائج التدقيق في [docs/AUDIT.md](docs/AUDIT.md).

This preview is blocked from indexing so it never competes with the live
site: `robots.txt` disallows all, every page carries `noindex,follow`,
and canonicals point to darbak.site. Full swap steps: [SWAP.md](SWAP.md).
Audit results: [docs/AUDIT.md](docs/AUDIT.md).

## البنية · Structure

- نفس بنية الموقع الحي: `index.html`، `booking.html`، `hotels/`،
  `articles/` (17 مقالًا)، صفحات المدن والخدمات، `404.html`،
  `sitemap.xml` (35 رابطًا)، `assets/` (الصور والخطوط).
- `css/style.css` الأساسي + `css/stir-design.css` طبقة التصميم الجديدة.
- `js/i18n.js` ثم `js/main.js` ثم `js/stir-design.js` (الحركة فقط).
