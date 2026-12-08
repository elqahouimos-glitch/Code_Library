// مصفوفة تحتوي على بيانات جميع بطاقات مكتبة الأكواد
const cardsData = [
    { file: "Card.html", title: "بطاقة عرض خفيفة", desc: "تصميم بطاقة متناسقة تضم صورة وعنواناً ووصفاً وزر تفاعل.", lang: "HTML" },
    { file: "border.html", title: "أشكال إطارات الأزرار", desc: "مرجع بصري لجميع أنواع الحدود في CSS (متصل، منقط، متقطع...).", lang: "CSS" },
    { file: "accordion.html", title: "قائمة أسئلة شائعة", desc: "عناصر قابلة للفتح والإغلاق عند النقر مع تغيير الأيقونة.", lang: "HTML" },
    { file: "input1.html", title: "جميع حقول الإدخال (Inputs)", desc: "مرجع شامل لكافة أنواع حقول الإدخال والقوائم في HTML.", lang: "HTML" },
    { file: "footer.html", title: "تذييل صفحة متجاوب", desc: "قسم سفلي منظم بأعمدة للروابط السريعة وحقوق الملكية.", lang: "HTML" },
    { file: "dark-mode.html", title: "الوضع الليلي (Dark Mode)", desc: "زر للتبديل بين الوضع النهاري والليلي مع حفظ الاختيار تلقائياً.", lang: "JS" },
    { file: "scroll-tools.html", title: "شريط التقدم وزر الصعود", desc: "أدوات تفاعلية لمتابعة التمرير والعودة السريعة لأعلى الصفحة.", lang: "JS" },
    { file: "navbar.html", title: "شريط تنقل متجاوب", desc: "قائمة تنقل علوية متجاوبة مع جميع الشاشات والأجهزة.", lang: "HTML" },
    { file: "modal.html", title: "نافذة منبثقة (Modal)", desc: "صندوق حوار منبثق لعرض التنبيهات أو النماذج فوق الصفحة.", lang: "HTML" }
];

// دالة لتأمين رموز HTML حتى تظهر كنص برمجي ولا تُنفذ كصفحة
function escapeHTML(str) {
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;");
}

// الوصول إلى حاوية الشبكة في صفحة HTML
const container = document.getElementById("cardsContainer");

// المرور على كل عنصر في المصفوفة وبناء بطاقته وإضافتها للصفحة
cardsData.forEach(item => {
    // إنشاء عنصر البطاقة
    const card = document.createElement("article");
    card.className = "code-card";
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
                <pre class="language-html"><code class="language-html">جاري تحميل الكود...</code></pre>
            </div>
        </div>
    `;

    // إضافة البطاقة الجاهزة إلى الشبكة الرئيسية
    container.appendChild(card);
});

// دالة فتح وإغلاق القائمة المنسدلة وسحب محتوى الملف الفعلي تلقائياً وتلوينه
async function toggleCard(headerElement) {
    // الوصول إلى عنصر البطاقة الأب
    const card = headerElement.parentElement;
    // تبديل حالة الفتح والإغلاق
    card.classList.toggle("active");

    // تحديث نص السهم حسب الحالة
    const arrow = headerElement.querySelector(".dropdown-arrow");
    const isOpen = card.classList.contains("active");
    arrow.textContent = isOpen ? "▲ إخفاء الكود" : "▼ عرض الكود";

    // إذا تم فتح البطاقة ولم يتم تحميل كود الملف بعد، نقوم بجلبه وتلوينه الآن
    if (isOpen && !card.dataset.loaded) {
        const codeElement = card.querySelector("pre code");
        const fileName = card.dataset.file;

        try {
            // جلب محتوى الملف الكامل من الخادم أو GitHub Pages
            const response = await fetch(`./${fileName}`);
            if (!response.ok) throw new Error("تعذر العثور على الملف");
            
            // قراءة النص الكامل للملف
            const fullCode = await response.text();
            // وضع الكود داخل الصندوق وتأمينه
            codeElement.innerHTML = escapeHTML(fullCode);
            
            // تفعيل ألوان VS Code على هذا الصندوق تحديداً
            if (typeof Prism !== "undefined") {
                Prism.highlightElement(codeElement);
            }
            
            // وضع علامة أن الملف تم تحميله لعدم تكرار الطلب
            card.dataset.loaded = "true";
        } catch (error) {
            // رسالة توضيحية في حال فتح الملف محلياً بدون خادم
            codeElement.textContent = "⚠️ لعرض الكود الكامل وتلوينه، افتح الموقع عبر رابط GitHub Pages أو إضافة Live Server.";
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
