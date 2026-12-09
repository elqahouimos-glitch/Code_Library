// مصفوفة تحتوي على بيانات جميع بطاقات مكتبة الأكواد
// مصفوفة شاملة تحتوي على جميع ملفات مكتبة الأكواد الـ 16 الظاهرة في مشروعك
// مصفوفة شاملة تحتوي على جميع ملفات مكتبة الأكواد الـ 17 الظاهرة في مشروعك
const cardsData = [
  // 1. بطاقة عرض خفيفة
  {
    file: "Card.html",
    title: "بطاقة عرض خفيفة",
    desc: "تصميم بطاقة متناسقة تضم صورة وعنواناً ووصفاً وزر تفاعل.",
    lang: "HTML",
  },
  // 2. أشكال إطارات الأزرار
  {
    file: "border.html",
    title: "أشكال إطارات الأزرار",
    desc: "مرجع بصري لجميع أنواع الحدود في CSS (متصل، منقط، متقطع...).",
    lang: "CSS",
  },
  // 3. قائمة أسئلة شائعة
  {
    file: "accordion.html",
    title: "قائمة أسئلة شائعة",
    desc: "عناصر قابلة للفتح والإغلاق عند النقر مع تغيير الأيقونة.",
    lang: "HTML",
  },
  // 4. جميع حقول الإدخال
  {
    file: "input1.html",
    title: "جميع حقول الإدخال (Inputs)",
    desc: "مرجع شامل لكافة أنواع حقول الإدخال والقوائم في HTML.",
    lang: "HTML",
  },
  // 5. تذييل صفحة متجاوب
  {
    file: "footer.html",
    title: "تذييل صفحة متجاوب",
    desc: "قسم سفلي منظم بأعمدة للروابط السريعة وحقوق الملكية.",
    lang: "HTML",
  },
  // 6. الوضع الليلي
  {
    file: "dark-mode.html",
    title: "الوضع الليلي (Dark Mode)",
    desc: "زر للتبديل بين الوضع النهاري والليلي مع حفظ الاختيار تلقائياً.",
    lang: "JS",
  },
  // 7. أدوات التمرير
  {
    file: "scroll-tools.html",
    title: "شريط التقدم وزر الصعود",
    desc: "أدوات تفاعلية لمتابعة التمرير والعودة السريعة لأعلى الصفحة.",
    lang: "JS",
  },
  // 8. شريط تنقل متجاوب
  {
    file: "navbar.html",
    title: "شريط تنقل متجاوب",
    desc: "قائمة تنقل علوية متجاوبة مع جميع الشاشات والأجهزة.",
    lang: "HTML",
  },
  // 9. نافذة منبثقة
  {
    file: "modal.html",
    title: "نافذة منبثقة (Modal)",
    desc: "صندوق حوار منبثق لعرض التنبيهات أو النماذج فوق الصفحة.",
    lang: "HTML",
  },
  // 10. تنسيق النصوص والقوائم
  {
    file: "typography-lists.html",
    title: "تنسيق النصوص والقوائم",
    desc: "مرجع لتنسيق العناوين والفقرات وأنواع القوائم المرتبة وغير المرتبة.",
    lang: "HTML",
  },
  // 11. التخطيط الشبكي والمرن (مضاف)
  {
    file: "flexbox-grid.html",
    title: "تخطيط Flexbox و Grid",
    desc: "أمثلة عملية لتوزيع العناصر وبناء الشبكات المتجاوبة في CSS.",
    lang: "CSS",
  },
  // 12. التأثيرات الحركية (مضاف)
  {
    file: "animations-effects.html",
    title: "الحركات والتأثيرات البصرية",
    desc: "تأثيرات انتقال وحركة سلسة (Transitions & Animations) للعناصر.",
    lang: "CSS",
  },
  // 13. عارض الصور المتحرك (مضاف)
  {
    file: "slider.html",
    title: "عارض الصور (Slider)",
    desc: "شرائح عرض تفاعلية للتنقل بين الصور أو البطاقات بسلاسة.",
    lang: "JS",
  },
  // 14. نظام التبويبات (مضاف)
  {
    file: "tabs.html",
    title: "نظام التبويبات (Tabs)",
    desc: "تقسيم المحتوى إلى تبويبات متعددة للتبديل بينها دون إعادة تحميل.",
    lang: "JS",
  },
  // 15. الإشعارات المنبثقة السريعة (مضاف)
  {
    file: "toast.html",
    title: "إشعارات سريعة (Toast)",
    desc: "رسائل تنبيه أنيقة تظهر وتختفي تلقائياً في زاوية الشاشة.",
    lang: "JS",
  },
  // 16. تنسيق الصور والوسائط (مضاف)
  {
    file: "media.html",
    title: "الصور والوسائط المتعددة",
    desc: "طرق عرض وتنسيق الصور والفيديوهات بشكل متجاوب مع جميع الشاشات.",
    lang: "HTML",
  },
  // 17. تجربة الترجمة وتعدد اللغات (مضاف)
  {
    file: "test_translet.html",
    title: "تعدد اللغات والترجمة",
    desc: "نموذج لتبديل لغة واتجاه الصفحة بين العربية والإنجليزية.",
    lang: "JS",
  },
];

// دالة لتلوين الكود بألوان VS Code الساطعة مباشرة دون الحاجة لمكتبات خارجية
// دالة ذكية لتلوين الكود بألوان VS Code في خطوة واحدة دون تداخل الكلاسات
function highlightVSCode(rawCode) {
  // تأمين رموز HTML الأساسية أولاً
  const escaped = rawCode
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // فحص وتلوين التعليقات، النصوص، الوسوم، والخصائص في تمريرة واحدة لمنع التداخل
  return escaped.replace(
    /(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/)|(".*?"|'.*?')|(&lt;\/?[a-zA-Z0-9-]+)|(\b[a-zA-Z-]+)(?==)/g,
    function (match, comment, str, tag, attr) {
      // تلوين التعليقات باللون الأخضر
      if (comment) return `<span class="vs-comment">${comment}</span>`;
      // تلوين النصوص بين علامات التنصيص باللون البرتقالي
      if (str) return `<span class="vs-string">${str}</span>`;
      // تلوين وسوم HTML باللون الأزرق الساطع
      if (tag) return `<span class="vs-tag">${tag}</span>`;
      // تلوين أسماء الخصائص باللون السماوي الفاتح
      if (attr) return `<span class="vs-attr">${attr}</span>`;
      // إرجاع باقي النص كما هو
      return match;
    },
  );
}

// الوصول إلى حاوية الشبكة وبناء البطاقات
const container = document.getElementById("cardsContainer");

cardsData.forEach((item) => {
  const card = document.createElement("article");
  card.className = "code-card";
  card.dataset.file = item.file;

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
            <div class="code-box-wrapper" title="اسحب الزاوية السفلية اليمنى لتكبير الصندوق">
                <span class="lang-badge">${item.lang}</span>
                <pre><code>جاري تحميل الكود...</code></pre>
            </div>
        </div>
    `;
  container.appendChild(card);
});

// دالة فتح وإغلاق القائمة المنسدلة وسحب محتوى الملف وتلوينه
async function toggleCard(headerElement) {
  const card = headerElement.parentElement;
  card.classList.toggle("active");

  const arrow = headerElement.querySelector(".dropdown-arrow");
  const isOpen = card.classList.contains("active");
  arrow.textContent = isOpen ? "▲ إخفاء الكود" : "▼ عرض الكود";

  if (isOpen && !card.dataset.loaded) {
    const codeElement = card.querySelector("pre code");
    const fileName = card.dataset.file;

    try {
      const response = await fetch(`./${fileName}`);
      if (!response.ok) throw new Error("تعذر العثور على الملف");

      const fullCode = await response.text();
      // تطبيق التلوين الساطع مباشرة
      codeElement.innerHTML = highlightVSCode(fullCode);
      card.dataset.loaded = "true";
    } catch (error) {
      codeElement.textContent =
        "⚠️ افتح الموقع عبر رابط GitHub Pages أو Live Server لعرض الكود.";
    }
  }
}

// دالة نسخ الكود البرمجي الصافي إلى الحافظة
function copyCode(buttonElement) {
  const dropdown = buttonElement.closest(".code-dropdown");
  const codeText = dropdown.querySelector("pre code").innerText;

  navigator.clipboard.writeText(codeText).then(() => {
    const originalText = buttonElement.innerText;
    buttonElement.innerText = "✅ تم النسخ!";
    buttonElement.classList.add("copied");

    setTimeout(() => {
      buttonElement.innerText = originalText;
      buttonElement.classList.remove("copied");
    }, 2000);
  });
}
