
let currentLang = "ar";

const skillsData = {
    ar: {
        titles: [
            "Python & Java",
            "الذكاء الاصطناعي",
            "الخوارزميات",
            "تطوير الويب",
            "العمل الجماعي"
        ],

        texts: [
            "أمتلك أساسًا جيدًا في البرمجة باستخدام Java و Python لتطوير الحلول والتطبيقات وبناء المنطق البرمجي.",
            "استكشاف تقنيات الذكاء الاصطناعي وفهم مفاهيمه وتطبيقاته للاستفادة منها في تطوير حلول مبتكرة.",
            "فهم أساسيات الخوارزميات والمنطق البرمجي وتحليل المشكلات لبناء حلول فعالة.",
            "تطوير صفحات ومواقع ويب باستخدام HTML و CSS مع التركيز على التصميم المتجاوب.",
            "أجيد التواصل وإدارة الوقت والعمل الجماعي."
        ]
    },

    en: {
        titles: [
            "Python & Java",
            "Artificial Intelligence",
            "Algorithms",
            "Web Development",
            "Teamwork"
        ],

        texts: [
            "Strong background in Java and Python development.",
            "Exploring AI technologies and innovative solutions.",
            "Understanding algorithms and problem solving.",
            "Developing responsive websites using HTML and CSS.",
            "Communication and teamwork skills."
        ]
    }
};


/* =========================
   LANGUAGE CONTENT
========================= */

const translations = {
    ar: {
        nav: [
            "نبذة",
            "المهارات",
            "رحلتي التقنية",
            "الدورات والشهادات",
            "السيرة الذاتية",
            "تواصل"
        ],

        navTitle: "ريماس فقيه",
        navSubtitle: "طالبة علوم حاسب",

        heroGreeting: "أهلا ، أنا",
        heroName: "ريماس فقيه",
        heroSubtitle: "طالبة علوم حاسب | جامعة أم القرى",
        heroDescription:
            "طالبة علوم حاسب في جامعة أم القرى، شغوفة ببناء الحلول التقنية وصناعة تجارب رقمية ذات أثر. أسعى للجمع بين التفكير البرمجي والإبداع التصميمي لتطوير مشاريع تجمع بين الكفاءة والجمال وتحويل الأفكار إلى تجارب عملية مميزة.",

        skillsTitle: "مجرّتي التقنية",
        skillsDescription:
            "كل مهارة هي نجمة في مدار التطوير المستمر. اضغط على النجوم للاستكشاف.",

        skillNames: [
            "Python & Java",
            "الذكاء الاصطناعي",
            "الخوارزميات",
            "تطوير الويب",
            "العمل الجماعي"
        ],

        projectsTitle: "رحلتي التقنية",
        projectsDescription:
            "من الأفكار إلى التجارب والمشاريع التقنية.",

       projectTitles: [
    "دائرة حسابية باستخدام Breadboard",
    "لعبة القصة التفاعلية",
    "نظام إدارة المواقف الذكية | SmartPark 🚗"
],

      projectDescriptions: [
    "مشروع يعتمد على تصميم دائرة حسابية باستخدام الـ Breadboard لتنفيذ عمليتي الجمع والطرح، مع تطبيق المفاهيم الأساسية للدوائر الإلكترونية والتوصيلات لبناء نموذج عملي وظيفي.",
    "مشروع لعبة تفاعلية تدور حول طالب يمر بمراحل مختلفة داخل المدرسة، تبدأ من الفصل الدراسي ثم المكتبة وصولاً إلى غرفة الألغاز. تعتمد التجربة على حل اللغز لمتابعة الرحلة والخروج من المدرسة، حيث لا يمكن التقدم دون إكماله بشكل صحيح، مع إضافة مؤثرات صوتية لتعزيز تجربة المستخدم.",
    "يهدف الموقع إلى تسهيل عملية البحث عن موقف جامعي قبل الوصول إلى الجامعة، والمساعدة في تجنّب الازدحام والوقت والجهد المبذول في البحث عن موقف، من خلال منصة رقمية تتيح للمستخدم الاطلاع على المواقف المتاحة وحجزها مسبقًا."
],

        coursesTitle: "الدورات والشهادات",
        coursesDescription: "محطات تعلم وخبرات تقنية مستمرة.",

        courseTitles: [
            "مفاهيم الذكاء الاصطناعي وتطبيقاته المتقدمة",
            "مبادئ الذكاء الاصطناعي",
            "تنظيم الفعاليات الافتراضية في الميتافيرس",
            "دورة Java",
            "JavaScript",
            "HTML",
            "DOM",
            "CSS",
            "Bootstrap",
            "Introduction to Computer Networking",
            "Introduction to Cloud Security"
        ],

        cvTitle: "السيرة الذاتية",
        cvDescription:
            "يمكنك الاطلاع على سيرتي الذاتية أو تحميلها مباشرة.",
        cvView: "عرض السيرة الذاتية",
        cvDownload: "تحميل CV",

        contactTitle: "تواصل معي",
        linkedIn: "لينكدإن",

        footerCopyright:
            "© 2026 ريماس فقيه . جميع الحقوق محفوظة",
        footerDescription: "صمم بشغف ليعكس القصة."
    },

    en: {
        nav: [
            "About",
            "Skills",
            "Technical Journey",
            "Courses & Certificates",
            "Resume",
            "Contact"
        ],

        navTitle: "Remas Faqih",
        navSubtitle: "Computer Science Student",

        heroGreeting: "Hello, I'm",
        heroName: "Remas Faqih",
        heroSubtitle:
            "Computer Science Student | Umm Al-Qura University",

        heroDescription:
            "Computer Science student at Umm Al-Qura University, passionate about building technical solutions and creating impactful digital experiences. I aim to combine programming thinking with creative design to transform ideas into practical experiences.",

        skillsTitle: "My Tech Galaxy",
        skillsDescription:
            "Every skill is a star in the journey of continuous growth. Click the stars to explore.",

        skillNames: [
            "Python & Java",
            "Artificial Intelligence",
            "Algorithms",
            "Web Development",
            "Teamwork"
        ],

        projectsTitle: "Technical Journey",
        projectsDescription:
            "From ideas to technical experiences.",

      projectTitles: [
    "Breadboard Arithmetic Circuit",
    "Interactive Story Game",
    "Smart Parking Management System | SmartPark 🚗"
],

projectDescriptions: [
    "Project based on designing an arithmetic circuit using a breadboard to perform addition and subtraction operations while applying electronic circuit concepts to build a functional prototype.",
    "Interactive game project centered around a student progressing through different stages inside a school, starting from the classroom, then the library, and finally the puzzle room. The experience relies on solving puzzles to continue the journey and exit the school, with sound effects added to enhance the user experience.",
    "The website aims to simplify the process of finding a university parking space before arriving at campus, helping users avoid congestion and save time and effort. It provides a digital platform where users can view available parking spaces and reserve them in advance."
],

        coursesTitle: "Courses & Certificates",
        coursesDescription: "Continuous learning journey.",

        courseTitles: [
            "Artificial Intelligence Concepts and Advanced Applications",
            "Principles of Artificial Intelligence",
            "Organizing Virtual Events in the Metaverse",
            "Java Course",
            "JavaScript",
            "HTML",
            "DOM",
            "CSS",
            "Bootstrap",
            "Introduction to Computer Networking",
            "Introduction to Cloud Security"
        ],

        cvTitle: "Resume",
        cvDescription:
            "You can view or download my resume directly.",
        cvView: "View Resume",
        cvDownload: "Download CV",

        contactTitle: "Contact Me",
        linkedIn: "LinkedIn",

        footerCopyright:
            "© 2026 Remas Faqih. All Rights Reserved",
        footerDescription: "Designed with passion."
    }
};


/* =========================
   APPLY LANGUAGE
========================= */

function applyLanguage(lang) {

    currentLang = lang;

    const content = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.getElementById("langBtn").innerText =
        lang === "ar" ? "EN" : "AR";


    /* NAVBAR */

    const navLinks = document.querySelectorAll("nav a");

    content.nav.forEach((text, index) => {
        if (navLinks[index]) {
            navLinks[index].innerText = text;
        }
    });

    document.querySelector("nav h1").innerText =
        content.navTitle;

    document.querySelector("nav p").innerText =
        content.navSubtitle;


    /* HERO */

    const heroSpans = document.querySelectorAll("#about h1 span");

    heroSpans[0].innerText = content.heroGreeting;
    heroSpans[1].innerText = content.heroName;

    document.querySelector("#about .text-purple-300").innerText =
        content.heroSubtitle;

    document.querySelector("#about .text-slate-300").innerText =
        content.heroDescription;


    /* SKILLS */

    document.querySelector("#skills h2").innerText =
        content.skillsTitle;

    document.querySelector("#skills .text-slate-300").innerText =
        content.skillsDescription;

    const skillNames = document.querySelectorAll(".skill-float p");

    content.skillNames.forEach((text, index) => {
        if (skillNames[index]) {
            skillNames[index].innerText = text;
        }
    });


    /* PROJECTS */

    document.querySelector("#projects h2").innerText =
        content.projectsTitle;

    document.querySelector("#projects .text-slate-400").innerText =
        content.projectsDescription;

    const projectCards = document.querySelectorAll(
        "#projects .grid > .card"
    );

    projectCards.forEach((card, index) => {

        const title = card.querySelector("h3");
        const description = card.querySelector("p.text-slate-300");

        if (title) {
            title.innerText = content.projectTitles[index];
        }

        if (description) {
            description.innerText = content.projectDescriptions[index];
        }
    });
/* SMARTPARK LINK BUTTON */

const smartParkButton = document.querySelector(
    "#projects a[href*='smart-park-sdfm.vercel.app']"
);

if (smartParkButton) {
    smartParkButton.innerText =
        lang === "en" ? "Visit Website" : "زيارة الموقع";
}
    /* COURSES */

    document.querySelector("#courses h2").innerText =
        content.coursesTitle;

    document.querySelector("#courses .text-slate-400").innerText =
        content.coursesDescription;

    const courseTitles = document.querySelectorAll("#courses h3");

    content.courseTitles.forEach((text, index) => {
        if (courseTitles[index]) {
            courseTitles[index].innerText = text;
        }
    });


    /* CV */

    document.querySelector("#cv h2").innerText =
        content.cvTitle;

    document.querySelector("#cv p").innerText =
        content.cvDescription;

    const cvLinks = document.querySelectorAll("#cv a");

    if (cvLinks[0]) {
        cvLinks[0].innerText = content.cvView;
    }

    if (cvLinks[1]) {
        cvLinks[1].innerText = content.cvDownload;
    }


    /* CONTACT */

    document.querySelector("#contact h2").innerText =
        content.contactTitle;

    const linkedInLink = document.querySelector(
        "#contact a[href*='linkedin.com']"
    );

    if (linkedInLink) {
        linkedInLink.innerText = content.linkedIn;
    }


    /* FOOTER */

    const footerParagraphs = document.querySelectorAll("footer p");

    if (footerParagraphs[0]) {
        footerParagraphs[0].innerText = content.footerCopyright;
    }

    if (footerParagraphs[1]) {
        footerParagraphs[1].innerText = content.footerDescription;
    }
}


/* =========================
   LANGUAGE SWITCH
========================= */

function toggleLanguage() {

    const newLang = currentLang === "ar" ? "en" : "ar";

    applyLanguage(newLang);
}


/* =========================
   SKILLS POPUP
========================= */

function openSkill(icon, title, text) {

    let index = skillsData.ar.titles.indexOf(title);

    if (index === -1) {
        index = skillsData.en.titles.indexOf(title);
    }

    if (index === -1) {
        index = 0;
    }

    document.getElementById("popupIcon").innerHTML = icon;

    document.getElementById("popupTitle").innerText =
        skillsData[currentLang].titles[index];

    document.getElementById("popupText").innerText =
        skillsData[currentLang].texts[index];

    const popup = document.getElementById("skillPopup");

    popup.classList.remove("hidden");
    popup.classList.add("flex");
}


/* =========================
   CLOSE POPUP
========================= */

function closeSkill() {

    const popup = document.getElementById("skillPopup");

    popup.classList.add("hidden");
    popup.classList.remove("flex");
}
