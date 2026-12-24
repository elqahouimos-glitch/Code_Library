# ⚡ دليل اختصارات Emmet السريعة في VS Code

مرجع عملي لأهم اختصارات **Emmet** لتسريع كتابة أكواد **HTML5** و **CSS3** بضغطة زر (`Tab` أو `Enter`).

---

## 1. اختصارات HTML الأساسية

| الاختصار | النتيجة (Output) | الوصف |
| :--- | :--- | :--- |
| `!` | هيكل صفحة HTML5 كامل | ينشئ `<!DOCTYPE html>` مع `<head>` و `<body>` |
| `link:css` | `<link rel="stylesheet" href="style.css">` | ربط ملف التنسيق الخارجي |
| `script:src` | `<script src=""></script>` | ربط ملف الجافاسكريبت الخارجي |
| `.card` | `<div class="card"></div>` | إنشاء `div` بكلاس محدد |
| `#header` | `<div id="header"></div>` | إنشاء `div` بمعرّف `id` محدد |
| `section.hero#home` | `<section id="home" class="hero"></section>` | وسم مخصص مع `id` و `class` معاً |

---

## 2. اختصارات التداخل والتكرار والترقيم

| الرمز | المثال | الوظيفة |
| :--- | :--- | :--- |
| **`>`** | `nav>ul>li>a` | إنشاء عناصر متداخلة (أب وابن) |
| **`+`** | `h2+p+a.btn` | إنشاء عناصر متجاورة في نفس المستوى |
| **`*`** | `ul>li*5` | تكرار العنصر بعدد محدد |
| **`{}`** | `a.btn{اضغط هنا}` | إضافة نص داخل الوسم مباشرة |
| **`$`** | `li.item$*3{عنصر $}` | ترقيم تلقائي (`1, 2, 3`) في الكلاسات والنصوص |

### مثال تطبيقي لبناء بطاقة مشروع كاملة في سطر واحد:
```emmet
.project-card>h3{اسم المشروع}+p{وصف مختصر للمشروع}+.project-buttons>a.btn*2
```

---

## 3. اختصارات النماذج والمدخلات (Forms)

| الاختصار | النتيجة |
| :--- | :--- |
| `form:post` | `<form action="" method="post"></form>` |
| `input:text` | `<input type="text" name="" id="">` |
| `input:email` | `<input type="email" name="" id="">` |
| `input:password` | `<input type="password" name="" id="">` |
| `btn:s` | `<button type="submit"></button>` |

---

## 4. اختصارات CSS السريعة

| الاختصار | الخاصية الناتجة |
| :--- | :--- |
| `df` | `display: flex;` |
| `jcc` | `justify-content: center;` |
| `jcsb` | `justify-content: space-between;` |
| `aic` | `align-items: center;` |
| `dg` | `display: grid;` |
| `m10` | `margin: 10px;` |
| `p20-10` | `padding: 20px 10px;` |
| `w100p` | `width: 100%;` |
| `h100vh` | `height: 100vh;` |
| `bgc` | `background-color: #fff;` |
| `bd+` | `border: 1px solid #000;` |
| `bdrs10` | `border-radius: 10px;` |
| `posr` / `posa` | `position: relative;` / `position: absolute;` |

---

## ��� ميزة تغليف النصوص (Wrap with Abbreviation)
1. حدد الأسطر التي تريد تغليفها في محرر **VS Code**.
2. اضغط **`Ctrl + Shift + P`** واكتب **`Emmet: Wrap with Abbreviation`**.
3. اكتب الوسم المطلوب (مثل `ul>li*`) واضغط **`Enter`** لتغليف كل سطر تلقائياً.

---
**إعداد: ELAROUUI** | Front-End Web Developer
