// Language translations
const translations = {
    en: {
        companyName: "Red Sea Alternative Energy",
        loginText: "Login",
        signupText: "Sign Up",
        loginBtnText: "Login",
        signupBtnText: "Sign Up",
        forgotPasswordText: "Forgot password?",
        orText: "or continue with",
        orText2: "or continue with",
        googleText: "Google",
        facebookText: "Facebook",
        googleText2: "Google",
        facebookText2: "Facebook",
        termsText: "I accept all terms & conditions",
        emailPlaceholder: "Email address",
        passwordPlaceholder: "Password",
        namePlaceholder: "Full name"
    },
    ar: {
        companyName: "البحر الأحمر للطاقة لحلول الطاقه البديلة",
        loginText: "تسجيل الدخول",
        signupText: "إنشاء حساب",
        loginBtnText: "تسجيل الدخول",
        signupBtnText: "إنشاء حساب",
        forgotPasswordText: "نسيت كلمة المرور؟",
        orText: "أو المتابعة مع",
        orText2: "أو المتابعة مع",
        googleText: "جوجل",
        facebookText: "فيسبوك",
        googleText2: "جوجل",
        facebookText2: "فيسبوك",
        termsText: "أوافق على جميع الشروط والأحكام",
        emailPlaceholder: "البريد الإلكتروني",
        passwordPlaceholder: "كلمة المرور",
        namePlaceholder: "الاسم الكامل"
    },
    fr: {
        companyName: "Mer Rouge Énergie Alternative",
        loginText: "Connexion",
        signupText: "S'inscrire",
        loginBtnText: "Connexion",
        signupBtnText: "S'inscrire",
        forgotPasswordText: "Mot de passe oublié ?",
        orText: "ou continuer avec",
        orText2: "ou continuer avec",
        googleText: "Google",
        facebookText: "Facebook",
        googleText2: "Google",
        facebookText2: "Facebook",
        termsText: "J'accepte tous les termes et conditions",
        emailPlaceholder: "Adresse e-mail",
        passwordPlaceholder: "Mot de passe",
        namePlaceholder: "Nom complet"
    },
    es: {
        companyName: "Mar Rojo Energía Alternativa",
        loginText: "Iniciar Sesión",
        signupText: "Registrarse",
        loginBtnText: "Iniciar Sesión",
        signupBtnText: "Registrarse",
        forgotPasswordText: "¿Olvidaste tu contraseña?",
        orText: "o continúa con",
        orText2: "o continúa con",
        googleText: "Google",
        facebookText: "Facebook",
        googleText2: "Google",
        facebookText2: "Facebook",
        termsText: "Acepto todos los términos y condiciones",
        emailPlaceholder: "Correo electrónico",
        passwordPlaceholder: "Contraseña",
        namePlaceholder: "Nombre completo"
    },
    de: {
        companyName: "Rotes Meer Alternative Energie",
        loginText: "Anmelden",
        signupText: "Registrieren",
        loginBtnText: "Anmelden",
        signupBtnText: "Registrieren",
        forgotPasswordText: "Passwort vergessen?",
        orText: "oder fortfahren mit",
        orText2: "oder fortfahren mit",
        googleText: "Google",
        facebookText: "Facebook",
        googleText2: "Google",
        facebookText2: "Facebook",
        termsText: "Ich akzeptiere alle Geschäftsbedingungen",
        emailPlaceholder: "E-Mail-Adresse",
        passwordPlaceholder: "Passwort",
        namePlaceholder: "Vollständiger Name"
    }
};

// Language names mapping
const languageNames = {
    en: 'English', 
    ar: 'العربية', 
    fr: 'Français', 
    es: 'Español', 
    de: 'Deutsch'
};

// Get elements
const body = document.getElementById('body');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const languageDropdown = document.getElementById('languageDropdown');
const langMenu = document.getElementById('langMenu');
const currentLang = document.getElementById('currentLang');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const tabIndicator = document.getElementById('tabIndicator');
const formContent = document.getElementById('formContent');

// Theme functionality
let isDarkTheme = false;

themeToggle.addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    
    if (isDarkTheme) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
});

// Language functionality
let currentLanguage = 'en';

languageDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
    languageDropdown.classList.toggle('active');
});

document.addEventListener('click', () => {
    languageDropdown.classList.remove('active');
});

// Language selection
document.querySelectorAll('.lang-item').forEach(item => {
    item.addEventListener('click', (e) => {
        const lang = e.target.getAttribute('data-lang');
        if (lang && translations[lang]) {
            currentLanguage = lang;
            updateLanguage(lang);
            currentLang.innerHTML = `<i class="fas fa-globe"></i> ${languageNames[lang]} <i class="fas fa-chevron-down"></i>`;
            languageDropdown.classList.remove('active');
            
            // Update RTL for Arabic and Hebrew
            if (lang === 'ar') {
                document.documentElement.setAttribute('dir', 'rtl');
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
            }
        }
    });
});

function updateLanguage(lang) {
    const t = translations[lang];
    
    // Update all text elements
    Object.keys(t).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.textContent = t[key];
        }
    });

    // Update placeholders
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    const signupName = document.getElementById('signupName');
    const signupEmail = document.getElementById('signupEmail');
    const signupPassword = document.getElementById('signupPassword');

    if (loginEmail) loginEmail.placeholder = t.emailPlaceholder;
    if (loginPassword) loginPassword.placeholder = t.passwordPlaceholder;
    if (signupName) signupName.placeholder = t.namePlaceholder;
    if (signupEmail) signupEmail.placeholder = t.emailPlaceholder;
    if (signupPassword) signupPassword.placeholder = t.passwordPlaceholder;
}

// Tab switching functionality
let isSignupActive = false;

loginTab.addEventListener('click', () => {
    if (isSignupActive) {
        isSignupActive = false;
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        tabIndicator.classList.remove('signup-active');
        formContent.classList.remove('show-signup');
    }
});

signupTab.addEventListener('click', () => {
    if (!isSignupActive) {
        isSignupActive = true;
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        tabIndicator.classList.add('signup-active');
        formContent.classList.add('show-signup');
    }
});

// Form submission (placeholder functionality)
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    // Add your login logic here
    console.log('Login form submitted');
});

document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    // Add your signup logic here
    console.log('Signup form submitted');
});

// Social login handlers
document.querySelectorAll('.google-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        // Add Google OAuth logic here
        console.log('Google login clicked');
    });
});

document.querySelectorAll('.facebook-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        // Add Facebook OAuth logic here
        console.log('Facebook login clicked');
    });
});

// Initialize default language
updateLanguage('en');


document.querySelectorAll('.toggle-eye').forEach(toggle => {
  toggle.addEventListener('click', function (e) {
    e.preventDefault(); // منع الانتقال بسبب <a href="#">
    
    const passwordInput = document.getElementById('loginPassword');
    const icon = this.querySelector('i');

    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      passwordInput.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  });
});
