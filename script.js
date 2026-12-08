# تحديث ملف script.js لإضافة كلاسات التلوين المطابقة لـ VS Code تلقائياً
python -c '
import os, json

cards = [
    {"file": "Card.html", "title": "بطاقة عرض خفيفة", "desc": "تصميم بطاقة متناسقة تضم صورة وعنواناً ووصفاً وزر تفاعل.", "lang": "HTML"},
    {"file": "border.html", "title": "أشكال إطارات الأزرار", "desc": "مرجع بصري لجميع أنواع الحدود في CSS (متصل، منقط، متقطع...).", "lang": "CSS"},
    {"file": "accordion.html", "title": "قائمة أسئلة شائعة", "desc": "عناصر قابلة للفتح والإغلاق عند النقر مع تغيير الأيقونة.", "lang": "HTML"},
    {"file": "input1.html", "title": "جميع حقول الإدخال (Inputs)", "desc": "مرجع شامل لكافة أنواع حقول الإدخال والقوائم في HTML.", "lang": "HTML"},
    {"file": "footer.html", "title": "تذييل صفحة متجاوب", "desc": "قسم سفلي منظم بأعمدة للروابط السريعة وحقوق الملكية.", "lang": "HTML"},
    {"file": "dark-mode.html", "title": "الوضع الليلي (Dark Mode)", "desc": "زر للتبديل بين الوضع النهاري والليلي مع حفظ الاختيار تلقائياً.", "lang": "JS"},
    {"file": "scroll-tools.html", "title": "شريط التقدم وزر الصعود", "desc": "أدوات تفاعلية لمتابعة التمرير والعودة السريعة لأعلى الصفحة.", "lang": "JS"},
    {"file": "navbar.html", "title": "شريط تنقل متجاوب", "desc": "قائمة تنقل علوية متجاوبة مع جميع الشاشات والأجهزة.", "lang": "HTML"},
    {"file": "modal.html", "title": "نافذة منبثقة (Modal)", "desc": "صندوق حوار منبثق لعرض التنبيهات أو النماذج فوق الصفحة.", "lang": "HTML"}
]

for c in cards:
    if os.path.exists(c["file"]):
        with open(c["file"], "r", encoding="utf-8") as f:
            c["code"] = f.read()
    else:
        c["code"] = f"<!-- الملف {c[\"file\"]} غير موجود في المجلد -->"

js_content = f"""// مصفوفة تحتوي على كافة البطاقات مع الأكواد الكاملة المسحوبة من الملفات الحقيقية
const cardsData = {json.dumps(cards, ensure_ascii=False, indent=4)};

// دالة لتأمين رموز HTML حتى تظهر كنص برمجي داخل الصندوق الأسود
function escapeHTML(str) {{
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}}

// الوصول إلى حاوية الشبكة وبناء جميع البطاقات تلقائياً
const container = document.getElementById("cardsContainer");
cardsData.forEach(item => {{
    const card = document.createElement("article");
    card.className = "code-card";
    // تحديد كلاس اللغة لتلوين الكود بأسلوب VS Code
    const prismLang = item.lang === "JS" ? "language-javascript" : "language-html";
    
    card.innerHTML = `
        <div class="card-header" onclick="toggleCard(this)">
            <div class="card-top-bar">
                <span class="dropdown-arrow">▼ عرض الكود</span>
                <span class="file-badge">${{item.file}}</span>
            </div>
            <h2 class="card-title">${{item.title}}</h2>
            <p class="card-desc">${{item.desc}}</p>
        </div>
        <div class="code-dropdown">
            <div class="code-actions">
                <button class="action-btn copy-btn" onclick="copyCode(this)">📋 نسخ الكود</button>
                <a href="${{item.file}}" target="_blank" class="action-btn preview-btn">👁️ معاينة الصفحة</a>
            </div>
            <div class="code-box-wrapper">
                <span class="lang-badge">${{item.lang}}</span>
                <pre class="${{prismLang}}"><code class="${{prismLang}}">${{escapeHTML(item.code)}}</code></pre>
            </div>
        </div>
    `;
    container.appendChild(card);
}});

// تفعيل التلوين البرمجي على جميع الصناديق فور تحميل الصفحة
if (typeof Prism !== "undefined") {{
    Prism.highlightAll();
}}

// دالة فتح وإغلاق القائمة المنسدلة
function toggleCard(headerElement) {{
    const card = headerElement.parentElement;
    card.classList.toggle("active");
    const arrow = headerElement.querySelector(".dropdown-arrow");
    arrow.textContent = card.classList.contains("active") ? "▲ إخفاء الكود" : "▼ عرض الكود";
}}

// دالة نسخ الكود الكامل إلى الحافظة
function copyCode(buttonElement) {{
    const dropdown = buttonElement.closest(".code-dropdown");
    const codeText = dropdown.querySelector("pre code").innerText;
    navigator.clipboard.writeText(codeText).then(() => {{
        const originalText = buttonElement.innerText;
        buttonElement.innerText = "✅ تم النسخ!";
        buttonElement.classList.add("copied");
        setTimeout(() => {{
            buttonElement.innerText = originalText;
            buttonElement.classList.remove("copied");
        }}, 2000);
    }});
}}
"""

with open("script.js", "w", encoding="utf-8") as out:
    out.write(js_content)

print("✅ تم تفعيل ألوان VS Code في script.js بنجاح!")
'
