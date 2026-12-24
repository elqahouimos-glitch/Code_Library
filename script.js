// مصفوفة شاملة تحتوي على جميع ملفات مكتبة الأكواد الـ 17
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
  // 11. التخطيط الشبكي والمرن
  {
    file: "flexbox-grid.html",
    title: "تخطيط Flexbox و Grid",
    desc: "أمثلة عملية لتوزيع العناصر وبناء الشبكات المتجاوبة في CSS.",
    lang: "CSS",
  },
  // 12. التأثيرات الحركية
  {
    file: "animations-effects.html",
    title: "الحركات والتأثيرات البصرية",
    desc: "تأثيرات انتقال وحركة سلسة (Transitions & Animations) للعناصر.",
    lang: "CSS",
  },
  // 13. عارض الصور المتحرك
  {
    file: "slider.html",
    title: "عارض الصور (Slider)",
    desc: "شرائح عرض تفاعلية للتنقل بين الصور أو البطاقات بسلاسة.",
    lang: "JS",
  },
  // 14. نظام التبويبات
  {
    file: "tabs.html",
    title: "نظام التبويبات (Tabs)",
    desc: "تقسيم المحتوى إلى تبويبات متعددة للتبديل بينها دون إعادة تحميل.",
    lang: "JS",
  },
  // 15. الإشعارات المنبثقة السريعة
  {
    file: "toast.html",
    title: "إشعارات سريعة (Toast)",
    desc: "رسائل تنبيه أنيقة تظهر وتختفي تلقائياً في زاوية الشاشة.",
    lang: "JS",
  },
  // 16. تنسيق الصور والوسائط
  {
    file: "media.html",
    title: "الصور والوسائط المتعددة",
    desc: "طرق عرض وتنسيق الصور والفيديوهات بشكل متجاوب مع جميع الشاشات.",
    lang: "HTML",
  },
  // 17. تجربة الترجمة وتعدد اللغات
  {
    file: "test_translet.html",
    title: "تعدد اللغات والترجمة",
    desc: "نموذج لتبديل لغة واتجاه الصفحة بين العربية والإنجليزية.",
    lang: "JS",
  },
  // 18. أوامر Git الأساسية (بطاقة جديدة بدون ملف HTML)
  // 18. أوامر Git الأساسية والمتقدمة (محدّثة)
  {
    // عنوان الشارة العلوية
    badge: "Git Commands",
    // عنوان البطاقة الرئيسي
    title: "أوامر Git الأساسية والمتقدمة",
    // وصف مختصر للبطاقة
    desc: "مرجع شامل لأوامر الرفع، إدارة الفروع، التراجع عن التعديلات، وحل التعارضات.",
    // اسم اللغة الذي يظهر في الشارة البرتقالية
    lang: "BASH",
    // الكود النصي الشامل (أساسي + متقدم) مفصولاً بأسطر جديدة \n
    code: `# === 1. الأوامر الأساسية للرفع ===\ngit init\ngit add .\ngit commit -m "تحديث جديد"\ngit push origin main\n\n# === 2. إدارة الفروع (Branches) ===\n# إنشاء فرع جديد والانتقال إليه فوراً\ngit checkout -b feature-name\n# العودة إلى الفرع الرئيسي\ngit checkout main\n# دمج الفرع الجديد مع الفرع الرئيسي\ngit merge feature-name\n# حذف الفرع بعد الانتهاء منه\ngit branch -d feature-name\n\n# === 3. التراجع وحفظ العمل مؤقتاً ===\n# حفظ التعديلات مؤقتاً دون عمل Commit\ngit stash\n# استرجاع التعديلات المحفوظة مؤقتاً\ngit stash pop\n# التراجع عن آخر Commit مع إبقاء الملفات معدلة\ngit reset --soft HEAD~1\n\n# === 4. الفحص والسجل ===\n# عرض سجل التعديلات بشكل مختصر وملون\ngit log --oneline --graph --all`,
  },
      // 19. بطاقة أوامر Cmder الطرفية الشاملة (إضافة جديدة)
    {
        // عنوان الشارة العلوية
        badge: "Cmder Terminal",
        // عنوان البطاقة الرئيسي
        title: "أوامر Cmder الطرفية الشاملة",
        // وصف مختصر لمحتوى البطاقة
        desc: "مرجع منظم لأهم أوامر إدارة الملفات والمجلدات، تهيئة الفلاشة (Diskpart)، وأوامر الشبكة والـ IP.",
        // تصنيف اللغة ليظهر ضمن زر BASH / Git في الفلترة
        lang: "BASH",
        // مجموعة الأوامر مقسمة إلى 3 أقسام مع تعليق عربي فوق كل أمر
        code: `# ==========================================\n# 1. قسم التعامل مع الملفات والمجلدات\n# ==========================================\n# عرض محتويات المجلد الحالي\ndir\n# عرض جميع الملفات بما فيها المخفية (أمر Linux مدعوم في Cmder)\nls -la\n# الدخول إلى مجلد معين\ncd folder_name\n# الرجوع خطوة واحدة للخلف\ncd ..\n# الانتقال المباشر إلى القرص الرئيسي\ncd \\\n# إنشاء مجلد جديد\nmkdir new_folder\n# إنشاء ملف نصي فارغ\ntouch index.html\n# نسخ ملف من مكان إلى آخر\ncopy file.txt D:\\backup\\\n# نسخ مجلد كامل بجميع محتوياته\nxcopy folder_name D:\\backup\\ /E /I\n# نقل ملف أو مجلد أو إعادة تسميته\nmove old_name.txt new_name.txt\n# حذف ملف محدد\ndel file.txt\n# حذف مجلد فارغ\nrmdir empty_folder\n# حذف مجلد غير فارغ بالكامل بالقوة\nrmdir /s /q full_folder\n# تنظيف شاشة الطرفية\ncls\n\n# ==========================================\n# 2. قسم فرمتة وتهيئة الفلاشة (Diskpart)\n# ==========================================\n# فتح أداة إدارة الأقراص (تتطلب تشغيل Cmder كمسؤول)\ndiskpart\n# عرض جميع الأقراص المتصلة بالجهاز لمعرفة رقم الفلاشة\nlist disk\n# تحديد الفلاشة (استبدل X برقم الفلاشة بدقة لتجنب فرمتة القرص الصلب)\nselect disk X\n# مسح جميع البيانات والأقسام من الفلاشة بالكامل\nclean\n# إنشاء قسم أساسي جديد على الفلاشة\ncreate partition primary\n# تهيئة الفلاشة بنظام NTFS السريع (أو استبدلها بـ fat32)\nformat fs=ntfs quick\n# إعطاء حرف تلقائي للفلاشة لتظهر في النظام\nassign\n# الخروج من أداة إدارة الأقراص\nexit\n\n# ==========================================\n# 3. قسم الشبكة وعناوين الـ IP\n# ==========================================\n# عرض عنوان IPv4 وعنوان الراوتر (Default Gateway)\nipconfig\n# عرض تفاصيل الشبكة الكاملة بما فيها عنوان الماك (MAC Address)\nipconfig /all\n# إفراغ ذاكرة التخزين المؤقت للـ DNS لحل مشاكل تصفح المواقع\nipconfig /flushdns\n# تجديد عنوان الـ IP من الراوتر\nipconfig /release && ipconfig /renew\n# فحص سرعة واستقرار الاتصال بموقع أو سيرفر معين\nping google.com\n# تتبع مسار الاتصال لمعرفة أين يحدث بطء أو انقطاع\ntracert google.com\n# عرض جميع الاتصالات والمنافذ المفتوحة حالياً على جهازك\nnetstat -an\n# عرض كلمات مرور شبكات الواي فاي المحفوظة على الجهاز\nnetsh wlan show profiles`
    },
    // 20. بطاقة أوامر Bash الشاملة (إضافة جديدة)
    {
        // عنوان الشارة العلوية
        badge: "Bash Commands",
        // عنوان البطاقة الرئيسي
        title: "أوامر Bash الأساسية والمتقدمة",
        // وصف مختصر لمحتوى البطاقة
        desc: "مرجع منظم لأهم أوامر نظام لينكس و Git Bash للتنقل، إدارة الملفات، الصلاحيات، والبحث.",
        // تصنيف اللغة ليظهر ضمن زر BASH / Git في الفلترة
        lang: "BASH",
        // مجموعة الأوامر مقسمة إلى 4 أقسام مع تعليق عربي فوق كل أمر
        code: `# ==========================================\n# 1. قسم التنقل وعرض المسارات والمحتوى\n# ==========================================\n# عرض المسار الكامل للمجلد الحالي الذي تقف بداخله\npwd\n# عرض الملفات والمجلدات في المسار الحالي\nls\n# عرض جميع الملفات مع التفاصيل والمخفية وحجم الملفات\nls -lah\n# الدخول إلى مجلد معين\ncd folder_name\n# العودة خطوة واحدة للخلف\ncd ..\n# الانتقال المباشر إلى مجلد المستخدم الرئيسي (Home)\ncd ~\n# تنظيف شاشة الطرفية\nclear\n\n# ==========================================\n# 2. قسم إنشاء ونسخ ونقل وحذف الملفات\n# ==========================================\n# إنشاء مجلد جديد\nmkdir new_folder\n# إنشاء مجلدات متداخلة دفعة واحدة\nmkdir -p parent/child/sub\n# إنشاء ملف جديد فارغ\ntouch index.html\n# نسخ ملف إلى مسار آخر\ncp file.txt backup/file.txt\n# نسخ مجلد كامل بجميع محتوياته\ncp -r folder_name backup_folder\n# نقل ملف أو مجلد أو إعادة تسميته\nmv old_name.txt new_name.txt\n# حذف ملف محدد\nrm file.txt\n# حذف مجلد كامل بجميع محتوياته بالقوة (استخدمه بحذر)\nrm -rf folder_name\n\n# ==========================================\n# 3. قسم قراءة الملفات والبحث بداخلها\n# ==========================================\n# عرض محتوى ملف نصي بالكامل في الطرفية\ncat file.txt\n# عرض أول 10 أسطر من الملف\nhead file.txt\n# عرض آخر 10 أسطر من الملف\ntail file.txt\n# البحث عن كلمة معينة داخل ملف أو مجلد\ngrep "search_word" file.txt\n# البحث عن ملف بالاسم داخل المجلد الحالي والفرعية\nfind . -name "*.html"\n\n# ==========================================\n# 4. قسم الصلاحيات والنظام (Permissions & System)\n# ==========================================\n# منح صلاحية التنفيذ لملف سكربت\nchmod +x script.sh\n# عرض العمليات والبرامج التي تعمل حالياً في النظام\ntop\n# عرض المساحة المتوفرة والمستخدمة في الأقراص\ndf -h\n# عرض سجل آخر الأوامر التي كتبتها في الطرفية\nhistory`
    },
      // 21. بطاقة هيدر كحلي متجاوب مع شعار SVG (إضافة جديدة)
    {
        // اسم الملف الذي أنشأته للتو
        file: "header.html",
        // عنوان البطاقة الرئيسي
        title: "هيدر كحلي ثابت ومتجاوب",
        // وصف مختصر لمحتوى البطاقة
        desc: "ترويسة موقع ثابتة باللون الكحلي الغامق تضم صورة مؤطرة وشعار SVG مدمج وتجاوب كامل مع الهواتف.",
        // تصنيف اللغة ليظهر ضمن زر HTML في الفلترة
        lang: "HTML"
    },
    // 22. بطاقة أوامر إزالة وتثبيت حزمة أوفيس الشاملة (إضافة جديدة)
    {
        // عنوان الشارة العلوية للبطاقة
        badge: "PowerShell / Office",
        // عنوان البطاقة الرئيسي
        title: "أوامر حذف أوفيس من الجذور وإعادة تثبيته",
        // وصف مختصر لمحتوى البطاقة
        desc: "مرجع مرتب لأوامر PowerShell الناجحة لإيقاف خدمات أوفيس، تنظيف بقاياه من السجل، وتثبيت نسخة جديدة نظيفة.",
        // تصنيف اللغة ليظهر ضمن زر BASH / Git في الفلترة
        lang: "BASH",
        // مجموعة الأوامر مقسمة إلى 3 مراحل مع تعليق عربي فوق كل أمر
        code: `# ==========================================\n# 1. إيقاف العمليات وحذف أوفيس من الجذور\n# ==========================================\n# إيقاف جميع برامج وخدمات أوفيس العالقة بالقوة\nStop-Process -Name "winword", "excel", "powerpnt", "outlook", "msaccess", "mspub", "officeclicktorun", "officec2rclient" -Force -ErrorAction SilentlyContinue\n\n# إيقاف خدمة التحديثات والتشغيل الخاصة بأوفيس\nStop-Service -Name "ClickToRunSvc" -Force -ErrorAction SilentlyContinue\n\n# حذف مجلدات أوفيس الرئيسية من مسارات البرامج وبيانات النظام\nRemove-Item -Path "C:\\Program Files\\Microsoft Office", "C:\\Program Files (x86)\\Microsoft Office", "C:\\ProgramData\\Microsoft\\Office", "$env:LOCALAPPDATA\\Microsoft\\Office" -Recurse -Force -ErrorAction SilentlyContinue\n\n# حذف اختصارات أوفيس القديمة المتبقية في قائمة ابدأ\nRemove-Item -Path "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Microsoft Office*", "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Word.lnk", "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Excel.lnk", "C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\PowerPoint.lnk" -Recurse -Force -ErrorAction SilentlyContinue\n\n# تنظيف مفاتيح أوفيس من سجل النظام لمنع التعارض\nRemove-Item -Path "HKLM:\\SOFTWARE\\Microsoft\\Office", "HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\Office", "HKCU:\\SOFTWARE\\Microsoft\\Office", "HKLM:\\SYSTEM\\CurrentControlSet\\Services\\ClickToRunSvc" -Recurse -Force -ErrorAction SilentlyContinue\n\n# ==========================================\n# 2. إعداد وتثبيت حزمة أوفيس الكاملة (ODT)\n# ==========================================\n# الدخول إلى مجلد التثبيت الذي تم استخراج ملفات الأداة بداخله\ncd Offece\n\n# إنشاء ملف الإعدادات لتحديد تحميل أوفيس 64-بت بالعربية والإنجليزية\n'<Configuration><Add OfficeClientEdition="64" Channel="PerpetualVL2021"><Product ID="ProPlus2021Volume"><Language ID="en-us" /><Language ID="ar-sa" /></Product></Add><Display Level="Full" AcceptEULA="TRUE" /></Configuration>' | Out-File -FilePath "config.xml" -Encoding UTF8\n\n# بدء عملية التحميل والتثبيت المباشر من خوادم مايكروسوفت\n./setup.exe /configure config.xml\n\n# ==========================================\n# 3. تنظيف مجلدات التثبيت المؤقتة بعد الانتهاء\n# ==========================================\n# حذف مجلد التثبيت المؤقت من سطح المكتب\nRemove-Item -Path "$env:USERPROFILE\\Desktop\\Offece" -Recurse -Force -ErrorAction SilentlyContinue\n\n# حذف مجلد التثبيت المؤقت من القرص C\nRemove-Item -Path "C:\\OfficeSetup" -Recurse -Force -ErrorAction SilentlyContinue`
    },

      // 23. بطاقة اختصارات Emmet السريعة (إضافة جديدة)
   {
    badge: "VS Code • Emmet",
    title: "اختصارات Emmet لكتابة الكود بسرعة",
    desc: "مرجع لأهم اختصارات HTML5 و CSS3 في محرر VS Code لإنشاء الهياكل والتنسيقات بضغطة Tab.",
    lang: "HTML",
    code: "/* ========================================================\n   1. اختصارات HTML5 الأساسية والهياكل السريعة\n   ======================================================== */\n!                  /* هيكل صفحة HTML5 كامل (DOCTYPE + head + body) */\nlink:css           /* ربط ملف التنسيق الخارجي style.css */\nscript:src         /* ربط ملف الجافاسكريبت الخارجي */\nmeta:vp            /* وسم التجاوب مع شاشات الهاتف (Viewport) */\n.card              /* إنشاء <div class="card"></div> */\n#header            /* إنشاء <div id="header"></div> */\nsection.hero#home  /* وسم section بكلاس hero ومعرّف home */\n\n/* ========================================================\n   2. اختصارات التداخل (>) والتكرار (*) والترقيم ($)\n   ======================================================== */\nnav>ul>li*5>a{رابط $}              /* قائمة تنقل من 5 روابط مرقمة */\nul>li.item$*4{عنصر رقم $}          /* قائمة عناصر مرقمة تلقائياً */\nh2+p+a.btn{اقرأ المزيد}            /* عنوان يليه فقرة يليها زر */\n.grid>.card*3>h3{عنوان}+p{وصف}     /* شبكة من 3 بطاقات متكاملة */\ntable>tr*3>td*4{بيانات}            /* جدول من 3 صفوف و 4 أعمدة */\n\n/* ========================================================\n   3. اختصارات النماذج والمدخلات (Forms & Inputs)\n   ======================================================== */\nform:post          /* نموذج إرسال بيانات POST */\ninput:text         /* حقل إدخال نصي */\ninput:email        /* حقل بريد إلكتروني */\ninput:password     /* حقل كلمة مرور */\ninput:checkbox     /* مربع اختيار (Checkbox) */\nselect>option*3    /* قائمة منسدلة بـ 3 خيارات */\nbtn:s              /* زر إرسال النموذج (Submit) */\n\n/* ========================================================\n   4. اختصارات CSS3 السريعة (التنسيق والأبعاد)\n   ======================================================== */\ndf                 /* display: flex; */\nfdc                /* flex-direction: column; */\njcc                /* justify-content: center; */\njcsb               /* justify-content: space-between; */\naic                /* align-items: center; */\ndg                 /* display: grid; */\ngtc                /* grid-template-columns: repeat(); */\nm0                 /* margin: 0; */\np20                /* padding: 20px; */\nw100p              /* width: 100%; */\nh100vh             /* height: 100vh; */\nbgc                /* background-color: #fff; */\nc                  /* color: #000; */\nfz18               /* font-size: 18px; */\nfwb                /* font-weight: bold; */\ntac                /* text-align: center; */\ntdn                /* text-decoration: none; */\nbdrs10             /* border-radius: 10px; */\nbxsh               /* box-shadow: 0 0 0 #000; */\nposr               /* position: relative; */\nposa               /* position: absolute; */\ncurp               /* cursor: pointer; */\ntrs                /* transition: all 0.3s ease; */"
  },

];

// دالة ذكية لتلوين الكود بألوان VS Code في تمريرة واحدة دون تداخل
// دالة شاملة لتلوين أكواد HTML و CSS و JS بألوان VS Code الساطعة
function highlightVSCode(rawCode) {
  // تأمين رموز HTML الأساسية لمنع تنفيذها كصفحة
  const escaped = rawCode
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // فحص وتلوين التعليقات، النصوص، الوسوم، الخصائص، والأرقام في خطوة واحدة
  return escaped.replace(
    /(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/|\/\/.*)|(".*?"|'.*?')|(&lt;\/?[a-zA-Z0-9-]+|\b(?:function|const|let|var|return|if|else|async|await)\b)|(\b[a-zA-Z-]+)(?=\s*=|\s*:)|(\b\d+(?:px|rem|em|%|s|vh|vw)?\b)/g,
    function (match, comment, str, tag, attr, num) {
      // تلوين التعليقات البرمجية بالأخضر
      if (comment) return `<span class="vs-comment">${comment}</span>`;
      // تلوين النصوص بين علامات التنصيص بالبرتقالي
      if (str) return `<span class="vs-string">${str}</span>`;
      // تلوين الوسوم والكلمات المفتاحية بالأزرق
      if (tag) return `<span class="vs-tag">${tag}</span>`;
      // تلوين خصائص HTML و CSS بالسماوي الفاتح
      if (attr) return `<span class="vs-attr">${attr}</span>`;
      // تلوين الأرقام ووحدات القياس بالأخضر الفاتح
      if (num) return `<span class="vs-number">${num}</span>`;
      // إرجاع باقي النص كما هو
      return match;
    },
  );
}

// الوصول إلى حاوية الشبكة في صفحة HTML
const container = document.getElementById("cardsContainer");

// المرور على كل عنصر في المصفوفة وبناء بطاقته
// المرور على كل عنصر في المصفوفة وبناء بطاقته تلقائياً
// المرور على كل عنصر في المصفوفة وبناء بطاقته تلقائياً
cardsData.forEach((item) => {
  // إنشاء عنصر البطاقة
  const card = document.createElement("article");
  // إضافة كلاس التنسيق للبطاقة
  card.className = "code-card";

  // 👇 هذا هو مكان السطر الجديد: تخزين نوع اللغة في البطاقة لاستخدامه في الفلترة
  card.dataset.lang = item.lang;

  // تحديد نص الشارة العلوية (اسم الملف أو اسم التصنيف)
  const badgeText = item.file || item.badge || "Code";
  // إظهار زر المعاينة فقط إذا كانت البطاقة مرتبطة بملف HTML حقيقي
  const previewButtonHTML = item.file
    ? `<a href="${item.file}" target="_blank" class="action-btn preview-btn">👁️ معاينة الصفحة</a>`
    : "";

  // إذا كان الكود مكتوباً مباشرة (مثل أوامر Git) نعرضه فوراً، وإلا ننتظر جلبه من الملف
  const initialCode = item.code
    ? highlightVSCode(item.code)
    : "جاري تحميل الكود...";

  // تخزين البيانات للاستخدام عند الفتح
  if (item.file) card.dataset.file = item.file;
  if (item.code) card.dataset.loaded = "true";

  // بناء محتوى البطاقة الداخلي
  card.innerHTML = `
        <div class="card-header" onclick="toggleCard(this)">
            <div class="card-top-bar">
                <span class="dropdown-arrow">▼ عرض الكود</span>
                <span class="file-badge">${badgeText}</span>
            </div>
            <h2 class="card-title">${item.title}</h2>
            <p class="card-desc">${item.desc}</p>
        </div>
        <div class="code-dropdown">
            <div class="code-actions">
                <button class="action-btn copy-btn" onclick="copyCode(this)">📋 نسخ الكود</button>
                ${previewButtonHTML}
            </div>
            <div class="code-dropdown-spacer"></div>
            <div class="code-box-wrapper" title="اسحب الزاوية البرتقالية لتكبير الصندوق">
                <span class="lang-badge">${item.lang}</span>
                <pre><code>${initialCode}</code></pre>
            </div>
        </div>
    `;

  // إضافة البطاقة إلى الشبكة
  container.appendChild(card);
});

// دالة فتح وإغلاق القائمة المنسدلة وتحديد اتجاه التمدد الذكي
async function toggleCard(headerElement) {
  // الوصول إلى عنصر البطاقة الأب
  const card = headerElement.parentElement;
  // تبديل حالة الفتح والإغلاق
  card.classList.toggle("active");

  // تحديث نص السهم حسب الحالة
  const arrow = headerElement.querySelector(".dropdown-arrow");
  const isOpen = card.classList.contains("active");
  arrow.textContent = isOpen ? "▲ إخفاء الكود" : "▼ عرض الكود";

  // تحديد موقع البطاقة في الشاشة لضبط اتجاه التمدد نحو الداخل
  if (isOpen) {
    // حساب إحداثيات البطاقة بالنسبة للشاشة
    const rect = card.getBoundingClientRect();
    // حساب منتصف عرض الشاشة
    const screenCenter = window.innerWidth / 2;
    // إزالة أي اتجاه سابق
    card.classList.remove("expand-left", "expand-right");

    // إذا كانت البطاقة في النصف الأيمن تتمدد نحو اليسار، وإذا كانت في الأيسر تتمدد نحو اليمين
    if (rect.left + rect.width / 2 > screenCenter) {
      card.classList.add("expand-left");
    } else {
      card.classList.add("expand-right");
    }
  }

  // جلب محتوى الملف الكامل وتلوينه عند الفتح لأول مرة
  if (isOpen && !card.dataset.loaded) {
    // تحديد عنصر الكود
    const codeElement = card.querySelector("pre code");
    // الحصول على اسم الملف
    const fileName = card.dataset.file;

    try {
      // طلب الملف من الخادم
      const response = await fetch(`./${fileName}`);
      // التأكد من وجود الملف
      if (!response.ok) throw new Error("تعذر العثور على الملف");
      // قراءة النص الكامل
      const fullCode = await response.text();
      // تلوين الكود وعرضه داخل الصندوق
      codeElement.innerHTML = highlightVSCode(fullCode);
      // تسجيل أن الملف تم تحميله
      card.dataset.loaded = "true";
    } catch (error) {
      // رسالة تنبيه عند الفتح بدون خادم
      codeElement.textContent =
        "⚠️ افتح الموقع عبر رابط GitHub Pages أو Live Server لعرض الكود.";
    }
  }
}

// دالة نسخ الكود البرمجي الكامل إلى الحافظة
function copyCode(buttonElement) {
  // الوصول إلى حاوية القائمة المنسدلة
  const dropdown = buttonElement.closest(".code-dropdown");
  // استخراج النص الصافي للكود
  const codeText = dropdown.querySelector("pre code").innerText;

  // نسخ النص إلى الحافظة
  navigator.clipboard.writeText(codeText).then(() => {
    // حفظ النص الأصلي للزر
    const originalText = buttonElement.innerText;
    // تغيير نص ولون الزر للتأكيد
    buttonElement.innerText = "✅ تم النسخ!";
    buttonElement.classList.add("copied");

    // إعادة الزر لحالته الطبيعية بعد ثانيتين
    setTimeout(() => {
      buttonElement.innerText = originalText;
      buttonElement.classList.remove("copied");
    }, 2000);
  });
}
// متغير لحفظ التصنيف المحدد حالياً (الافتراضي: عرض الكل)
let currentCategory = "ALL";

// دالة تغيير التصنيف عند الضغط على أحد أزرار اللغات
function setCategory(category, clickedButton) {
  // تحديث المتغير بالتصنيف الجديد المختار
  currentCategory = category;

  // إزالة كلاس التفعيل من جميع أزرار الفلترة
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  // إضافة كلاس التفعيل للزر الذي ضغط عليه المستخدم الآن
  clickedButton.classList.add("active");

  // استدعاء دالة التصفية لتحديث البطاقات المعروضة فوراً
  filterCards();
}

// دالة تصفية البطاقات بناءً على نص البحث والتصنيف المختار معاً
function filterCards() {
  // قراءة النص المكتوب في مربع البحث وتحويله لحروف صغيرة
  const searchText = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();
  // جلب جميع البطاقات الموجودة في الشبكة
  const allCards = document.querySelectorAll(".code-card");
  // متغير لحساب عدد البطاقات المطابقة
  let visibleCount = 0;

  // المرور على كل بطاقة لفحص مدى مطابقتها للبحث والتصنيف
  allCards.forEach((card) => {
    // استخراج عنوان البطاقة ووصفها واسم ملفها
    const title = card.querySelector(".card-title").textContent.toLowerCase();
    const desc = card.querySelector(".card-desc").textContent.toLowerCase();
    const badge = card.querySelector(".file-badge").textContent.toLowerCase();
    // قراءة لغة البطاقة المخزنة مسبقاً
    const cardLang = card.dataset.lang;

    // التحقق من تطابق التصنيف (الكل أو نفس اللغة المختارة)
    const matchesCategory =
      currentCategory === "ALL" || cardLang === currentCategory;
    // التحقق من وجود كلمة البحث في العنوان أو الوصف أو اسم الملف
    const matchesSearch =
      title.includes(searchText) ||
      desc.includes(searchText) ||
      badge.includes(searchText);

    // إظهار البطاقة إذا حققت الشرطين معاً، وإخفاؤها إن لم تطابق
    if (matchesCategory && matchesSearch) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  // إظهار رسالة عدم وجود نتائج إذا كان العدد يساوي صفراً
  const noResultsMsg = document.getElementById("noResultsMsg");
  if (noResultsMsg) {
    noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
  }
}
// =========================================================
// برمجة الزر العائم للعودة السريعة إلى الأعلى (Scroll to Top)
// =========================================================

// الوصول إلى عنصر الزر العائم في الصفحة
const scrollTopBtn = document.getElementById("scrollTopBtn");

// مراقبة حركة التمرير (Scroll) في نافذة المتصفح
// مراقبة حركة التمرير (Scroll) في نافذة المتصفح
window.addEventListener("scroll", () => {
  // إذا نزل المستخدم مسافة تتجاوز 100 بكسل فقط، نظهر الزر العائم فوراً
  if (window.scrollY > 100 || document.documentElement.scrollTop > 100) {
    // إظهار الزر العائم
    scrollTopBtn.style.display = "block";
  } else {
    // إخفاء الزر العائم عند العودة لأعلى الصفحة
    scrollTopBtn.style.display = "none";
  }
});

// دالة إرجاع الصفحة إلى الأعلى بانسيابية عند النقر على الزر
function scrollToTop() {
  // تنفيذ التمرير السلس إلى النقطة صفر في أعلى الصفحة
  window.scrollTo({
    // تحديد الوجهة في أقصى أعلى الصفحة
    top: 0,
    // جعل حركة الصعود ناعمة وسلسة بدلاً من القفز المفاجئ
    behavior: "smooth",
  });
}
