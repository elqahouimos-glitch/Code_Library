// مصفوفة تحتوي على أسماء ملفاتك الفعلية وعناوينها ووصفها ولغتها
const cardsData = [
  {
    file: "Card.html",
    title: "بطاقة عرض خفيفة",
    desc: "تصميم بطاقة متناسقة تضم صورة وعنواناً ووصفاً وزر تفاعل.",
    lang: "HTML",
  },
  {
    file: "border.html",
    title: "أشكال إطارات الأزرار",
    desc: "مرجع بصري لجميع أنواع الحدود في CSS (متصل، منقط، متقطع...).",
    lang: "CSS",
  },
  {
    file: "accordion.html",
    title: "قائمة أسئلة شائعة",
    desc: "عناصر قابلة للفتح والإغلاق عند النقر مع تغيير الأيقونة.",
    lang: "HTML",
  },
  {
    file: "input1.html",
    title: "جميع حقول الإدخال (Inputs)",
    desc: "مرجع شامل لكافة أنواع حقول الإدخال والقوائم في HTML.",
    lang: "HTML",
  },
  {
    file: "footer.html",
    title: "تذييل صفحة متجاوب",
    desc: "قسم سفلي منظم بأعمدة للروابط السريعة وحقوق الملكية.",
    lang: "HTML",
  },
  {
    file: "dark-mode.html",
    title: "الوضع الليلي (Dark Mode)",
    desc: "زر للتبديل بين الوضع النهاري والليلي مع حفظ الاختيار تلقائياً.",
    lang: "JS",
  },
  {
    file: "scroll-tools.html",
    title: "شريط التقدم وزر الصعود",
    desc: "أدوات تفاعلية لمتابعة التمرير والعودة السريعة لأعلى الصفحة.",
    lang: "JS",
  },
  {
    file: "navbar.html",
    title: "شريط تنقل متجاوب",
    desc: "قائمة تنقل علوية متجاوبة مع جميع الشاشات والأجهزة.",
    lang: "HTML",
  },
  {
    file: "modal.html",
    title: "نافذة منبثقة (Modal)",
    desc: "صندوق حوار منبثق لعرض التنبيهات أو النماذج فوق الصفحة.",
    lang: "HTML",
  },
];

// دالة لتأمين رموز HTML حتى تظهر كنص برمجي ولا تُنفذ كصفحة
function escapeHTML(str) {
  // استبدال الرموز الخاصة بصيغتها النصية الآمنة
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// الوصول إلى حاوية الشبكة في صفحة HTML
const container = document.getElementById("cardsContainer");

// المرور على كل عنصر في المصفوفة وبناء بطاقته وإضافتها للصفحة
cardsData.forEach((item) => {
  // إنشاء عنصر البطاقة
  const card = document.createElement("article");
  // إضافة كلاس التنسيق للبطاقة
  card.className = "code-card";
  // تخزين اسم الملف داخل سمة مخصصة لاستخدامه عند الفتح
  card.dataset.file = item.file;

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
                <pre><code>جاري تحميل الكود الكامل...</code></pre>
            </div>
        </div>
    `;

  // إضافة البطاقة الجاهزة إلى الشبكة الرئيسية
  container.appendChild(card);
});

// دالة فتح وإغلاق القائمة المنسدلة وسحب محتوى الملف الفعلي تلقائياً
// دالة فتح وإغلاق القائمة المنسدلة وسحب محتوى الملف الفعلي تلقائياً
async function toggleCard(headerElement) {
  // الوصول إلى عنصر البطاقة الأب
  const card = headerElement.parentElement;
  // تبديل حالة الفتح والإغلاق
  card.classList.toggle("active");

  // تحديث نص السهم حسب الحالة
  const arrow = headerElement.querySelector(".dropdown-arrow");
  const isOpen = card.classList.contains("active");
  arrow.textContent = isOpen ? "▲ إخفاء الكود" : "▼ عرض الكود";

  // إذا تم فتح البطاقة ولم يتم تحميل كود الملف بعد، نقوم بجلبه الآن
  if (isOpen && !card.dataset.loaded) {
    // تحديد عنصر الكود داخل الصندوق الأسود
    const codeElement = card.querySelector("pre code");
    // الحصول على اسم الملف المطلوب
    const fileName = card.dataset.file;

    try {
      // جلب محتوى الملف الفعلي من نفس المسار الحالي
      const response = await fetch(`./${fileName}`);

      // التحقق من وجود الملف؛ إذا كان غير موجود نعرض رقم الخطأ
      if (!response.ok) {
        throw new Error(
          `لم يتم العثور على الملف (${fileName}) - رمز الخطأ: ${response.status}`,
        );
      }

      // قراءة النص الكامل للملف
      const fullCode = await response.text();
      // عرض الكود الكامل داخل الصندوق الأسود بعد تأمينه
      codeElement.innerHTML = escapeHTML(fullCode);
      // وضع علامة أن الملف تم تحميله لعدم تكرار الطلب
      card.dataset.loaded = "true";
    } catch (error) {
      // عرض السبب الدقيق للمشكلة داخل الصندوق الأسود ليسهل حله
      codeElement.textContent = `⚠️ تعذر تحميل الملف: ${error.message}\nتأكد من أن شريط العنوان في المتصفح يبدأ بـ http://127.0.0.1:5500 وأن اسم الملف مطابق تماماً.`;
    }
  }
}

// دالة نسخ الكود البرمجي الكامل إلى الحافظة
function copyCode(buttonElement) {
  // الوصول إلى حاوية القائمة المنسدلة
  const dropdown = buttonElement.closest(".code-dropdown");
  // استخراج النص البرمجي الكامل من الصندوق الأسود
  const codeText = dropdown.querySelector("pre code").innerText;

  // تنفيذ النسخ وتغيير شكل الزر مؤقتاً
  navigator.clipboard.writeText(codeText).then(() => {
    // حفظ النص الأصلي للزر
    const originalText = buttonElement.innerText;
    // تغيير النص واللون لتأكيد النسخ
    buttonElement.innerText = "✅ تم نسخ الكود الكامل!";
    buttonElement.classList.add("copied");

    // إعادة الزر لحالته الطبيعية بعد ثانيتين
    setTimeout(() => {
      buttonElement.innerText = originalText;
      buttonElement.classList.remove("copied");
    }, 2000);
  });
}
