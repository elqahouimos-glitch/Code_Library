// مصفوفة تحتوي على بيانات جميع بطاقات مكتبة الأكواد مع تعليق عربي لكل عنصر
const cardsData = [
  {
    file: "Card.html",
    title: "بطاقة عرض خفيفة",
    desc: "تصميم بطاقة متناسقة تضم صورة وعنواناً ووصفاً وزر تفاعل.",
    lang: "HTML",
    code: `<div class="card">\n  <img src="image.jpg" alt="صورة">\n  <h3>عنوان البطاقة</h3>\n  <p>وصف مختصر للمحتوى.</p>\n  <button>اقرأ المزيد</button>\n</div>`,
  },
  {
    file: "border.html",
    title: "أشكال إطارات الأزرار",
    desc: "مرجع بصري لجميع أنواع الحدود في CSS (متصل، منقط، متقطع...).",
    lang: "CSS",
    code: `.btn-solid  { border: 2px solid #2563eb; }\n.btn-dashed { border: 2px dashed #2563eb; }\n.btn-dotted { border: 2px dotted #2563eb; }`,
  },
  {
    file: "accordion.html",
    title: "قائمة أسئلة شائعة",
    desc: "عناصر قابلة للفتح والإغلاق عند النقر مع تغيير الأيقونة.",
    lang: "HTML",
    code: `<details>\n  <summary>ما هو هذا المكون؟</summary>\n  <p>قائمة منسدلة لعرض الإجابات بوضوح.</p>\n</details>`,
  },
  {
    file: "input1.html",
    title: "جميع حقول الإدخال (Inputs)",
    desc: "مرجع شامل لكافة أنواع حقول الإدخال والقوائم في HTML.",
    lang: "HTML",
    code: `<input type="text" placeholder="الاسم الكامل">\n<input type="email" placeholder="البريد الإلكتروني">\n<input type="password" placeholder="كلمة المرور">`,
  },
  {
    file: "footer.html",
    title: "تذييل صفحة متجاوب",
    desc: "قسم سفلي منظم بأعمدة للروابط السريعة وحقوق الملكية.",
    lang: "HTML",
    code: `<footer class="site-footer">\n  <p>جميع الحقوق محفوظة &copy; 2026 ELAROUUI</p>\n</footer>`,
  },
  {
    file: "dark-mode.html",
    title: "الوضع الليلي (Dark Mode)",
    desc: "زر للتبديل بين الوضع النهاري والليلي مع حفظ الاختيار تلقائياً.",
    lang: "JS",
    code: `document.body.classList.toggle('dark-theme');\nlocalStorage.setItem('theme', 'dark');`,
  },
  {
    file: "scroll-tools.html",
    title: "شريط التقدم وزر الصعود",
    desc: "أدوات تفاعلية لمتابعة التمرير والعودة السريعة لأعلى الصفحة.",
    lang: "JS",
    code: `window.scrollTo({ top: 0, behavior: 'smooth' });`,
  },
  {
    file: "navbar.html",
    title: "شريط تنقل متجاوب",
    desc: "قائمة تنقل علوية متجاوبة مع جميع الشاشات والأجهزة.",
    lang: "HTML",
    code: `<nav class="navbar">\n  <a href="#" class="logo">ELAROUUI</a>\n  <ul class="nav-links">\n    <li><a href="#">الرئيسية</a></li>\n  </ul>\n</nav>`,
  },
  {
    file: "modal.html",
    title: "نافذة منبثقة (Modal)",
    desc: "صندوق حوار منبثق لعرض التنبيهات أو النماذج فوق الصفحة.",
    lang: "HTML",
    code: `<dialog id="myModal">\n  <p>محتوى النافذة المنبثقة</p>\n  <button onclick="myModal.close()">إغلاق</button>\n</dialog>`,
  },
];

// دالة لتأمين رموز HTML حتى تظهر كنص برمجي داخل الصندوق الأسود ولا تُنفذ كصفحة
function escapeHTML(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// الوصول إلى حاوية الشبكة في صفحة HTML
const container = document.getElementById("cardsContainer");

// المرور على كل عنصر في المصفوفة وبناء بطاقته وإضافتها للصفحة
cardsData.forEach((item) => {
  // إنشاء عنصر البطاقة
  const card = document.createElement("article");
  card.className = "code-card";

  // تعبئة محتوى البطاقة بالقائمة المنسدلة والأزرار وصندوق الكود الأسود
  card.innerHTML = `
        <div class="card-header" onclick="toggleCard(this)">
            <div class="card-top-bar">
                <span class="dropdown-arrow">▼ عرض الكود</span>
                <span class="file-badge">${item.file}</span>
            </div>
            <h2 class="card-title">${item.title}</h2>
            <p class="card-desc">${item.desc}</p>
        </div>
        <div class="code-dropdown">
            <div class="code-actions">
                <button class="action-btn copy-btn" onclick="copyCode(this)">📋 نسخ الكود</button>
                <a href="${item.file}" target="_blank" class="action-btn preview-btn">👁️ معاينة الصفحة</a>
            </div>
            <div class="code-box-wrapper">
                <span class="lang-badge">${item.lang}</span>
                <pre><code>${escapeHTML(item.code)}</code></pre>
            </div>
        </div>
    `;

  // إضافة البطاقة الجاهزة إلى الشبكة الرئيسية
  container.appendChild(card);
});

// دالة فتح وإغلاق القائمة المنسدلة عند الضغط على رأس البطاقة
function toggleCard(headerElement) {
  // الوصول إلى عنصر البطاقة الأب
  const card = headerElement.parentElement;
  // تبديل حالة الفتح والإغلاق
  card.classList.toggle("active");
  // تحديث نص السهم حسب الحالة
  const arrow = headerElement.querySelector(".dropdown-arrow");
  arrow.textContent = card.classList.contains("active")
    ? "▲ إخفاء الكود"
    : "▼ عرض الكود";
}

// دالة نسخ الكود البرمجي إلى الحافظة
function copyCode(buttonElement) {
  // الوصول إلى حاوية القائمة المنسدلة
  const dropdown = buttonElement.closest(".code-dropdown");
  // استخراج النص البرمجي من الصندوق الأسود
  const codeText = dropdown.querySelector("pre code").innerText;

  // تنفيذ النسخ وتغيير شكل الزر مؤقتاً
  navigator.clipboard.writeText(codeText).then(() => {
    const originalText = buttonElement.innerText;
    buttonElement.innerText = "✅ تم النسخ!";
    buttonElement.classList.add("copied");

    // إعادة الزر لحالته الطبيعية بعد ثانيتين
    setTimeout(() => {
      buttonElement.innerText = originalText;
      buttonElement.classList.remove("copied");
    }, 2000);
  });
}
