// 1. تبديل الوضع الليلي / النهاري مع حفظ الاختيار
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "doha_portfolio_theme";

function applyTheme(mode) {
  const isLight = mode === "light";
  document.body.classList.toggle("light-mode", isLight);
  if (themeToggle) {
    themeToggle.textContent = isLight ? "الوضع الداكن" : "الوضع الفاتح";
  }
}

const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextMode = document.body.classList.contains("light-mode") ? "dark" : "light";
    localStorage.setItem(THEME_KEY, nextMode);
    applyTheme(nextMode);
  });
}

// 2. تمرير ناعم عند الضغط على روابط القائمة
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetSelector = link.getAttribute("href");
    if (!targetSelector || targetSelector === "#") return;
    const target = document.querySelector(targetSelector);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// 3. تأثير كتابة تلقائية في الواجهة الرئيسية
const heroSubtitle = document.querySelector(".hero-content p");
if (heroSubtitle) {
  const phrases = [
    "مهندسة معلوماتية ومطوّرة ويب — أُحوّل الأفكار إلى صفحات ويب منظّمة ومشاريع أكاديمية متكاملة.",
    "طالبة BAIT في الجامعة الافتراضية السورية — HTML5، CSS3، JavaScript، Git، وقواعد البيانات.",
    "إعداد مشاريع جامعية، حلقات بحث، عروض تقديمية، وملفات Word وExcel باحترافية."
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      heroSubtitle.textContent = currentPhrase.slice(0, charIndex);
      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      charIndex--;
      heroSubtitle.textContent = currentPhrase.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(typeLoop, isDeleting ? 35 : 65);
  }

  typeLoop();
}

// 4. ظهور تدريجي للأقسام والبطاقات عند التمرير
const animatedElements = document.querySelectorAll(
  ".section, .skill-card, .project-card"
);

if ("IntersectionObserver" in window && animatedElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  animatedElements.forEach((el) => {
    el.classList.add("reveal-item");
    observer.observe(el);
  });
}

// 5. تحديث السنة تلقائياً في الفوتر
const footerText = document.querySelector(".footer p");
if (footerText) {
  footerText.textContent = © ${new Date().getFullYear()} المهندسة ضحى الديب;
}

// 6. نسخ البريد الإلكتروني عند الضغط على زر التواصل (إذا كان mailto)
const contactLink = document.querySelector('#contact a[href^="mailto:"]');
if (contactLink) {
  contactLink.addEventListener("click", async () => {
    const email = contactLink.getAttribute("href").replace("mailto:", "");
    if (!email || email === "your-email@example.com") return;
    try {
      await navigator.clipboard.writeText(email);
      const originalText = contactLink.textContent;
      contactLink.textContent = "تم نسخ الإيميل ✓";
      setTimeout(() => {
        contactLink.textContent = originalText;
      }, 2000);
    } catch (_) {
      // تجاهل في حال عدم توفر صلاحية الحافظة
    }
  });
}