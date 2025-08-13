// Language translations
        const translations = {
            en: {
                companyName: "Red Sea Alternative Energy",
                pageTitle: "Reset Password",
                pageDescription: "Enter your email address and we'll send you a link to reset your password.",
                resetBtnText: "Send Reset Link",
                backToLoginText: "Back to Login",
                successTitle: "Email Sent!",
                successDescription: "We've sent a password reset link to your email address. Please check your inbox and follow the instructions to reset your password.",
                backToLoginText2: "Back to Login",
                resendText: "Didn't receive the email?",
                emailPlaceholder: "Enter your email address",
                invalidEmail: "Please enter a valid email address",
                emailRequired: "Email address is required",
                emailSent: "Reset link sent successfully!",
                emailNotFound: "Email address not found",
                networkError: "Network error. Please try again."
            },
            ar: {
                companyName: "البحر الأحمر للطاقة البديلة",
                pageTitle: "إعادة تعيين كلمة المرور",
                pageDescription: "أدخل عنوان بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور.",
                resetBtnText: "إرسال رابط الإعادة",
                backToLoginText: "العودة لتسجيل الدخول",
                successTitle: "تم إرسال البريد!",
                successDescription: "لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد واتباع التعليمات.",
                backToLoginText2: "العودة لتسجيل الدخول",
                resendText: "لم تتلق البريد الإلكتروني؟",
                emailPlaceholder: "أدخل عنوان بريدك الإلكتروني",
                invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح",
                emailRequired: "عنوان البريد الإلكتروني مطلوب",
                emailSent: "تم إرسال رابط الإعادة بنجاح!",
                emailNotFound: "عنوان البريد الإلكتروني غير موجود",
                networkError: "خطأ في الشبكة. يرجى المحاولة مرة أخرى."
            },
            fr: {
                companyName: "Mer Rouge Énergie Alternative",
                pageTitle: "Réinitialiser le Mot de Passe",
                pageDescription: "Entrez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.",
                resetBtnText: "Envoyer le Lien",
                backToLoginText: "Retour à la Connexion",
                successTitle: "E-mail Envoyé!",
                successDescription: "Nous avons envoyé un lien de réinitialisation à votre adresse e-mail. Veuillez vérifier votre boîte de réception et suivre les instructions.",
                backToLoginText2: "Retour à la Connexion",
                resendText: "Vous n'avez pas reçu l'e-mail?",
                emailPlaceholder: "Entrez votre adresse e-mail",
                invalidEmail: "Veuillez entrer une adresse e-mail valide",
                emailRequired: "L'adresse e-mail est requise",
                emailSent: "Lien de réinitialisation envoyé avec succès!",
                emailNotFound: "Adresse e-mail non trouvée",
                networkError: "Erreur réseau. Veuillez réessayer."
            },
            es: {
                companyName: "Mar Rojo Energía Alternativa",
                pageTitle: "Restablecer Contraseña",
                pageDescription: "Ingresa tu dirección de correo y te enviaremos un enlace para restablecer tu contraseña.",
                resetBtnText: "Enviar Enlace",
                backToLoginText: "Volver al Inicio",
                successTitle: "¡Correo Enviado!",
                successDescription: "Hemos enviado un enlace de restablecimiento a tu correo electrónico. Por favor revisa tu bandeja de entrada y sigue las instrucciones.",
                backToLoginText2: "Volver al Inicio",
                resendText: "¿No recibiste el correo?",
                emailPlaceholder: "Ingresa tu correo electrónico",
                invalidEmail: "Por favor ingresa un correo electrónico válido",
                emailRequired: "La dirección de correo es requerida",
                emailSent: "¡Enlace de restablecimiento enviado exitosamente!",
                emailNotFound: "Dirección de correo no encontrada",
                networkError: "Error de red. Por favor intenta de nuevo."
            },
            de: {
                companyName: "Rotes Meer Alternative Energie",
                pageTitle: "Passwort Zurücksetzen",
                pageDescription: "Geben Sie Ihre E-Mail-Adresse ein und wir senden Ihnen einen Link zum Zurücksetzen Ihres Passworts.",
                resetBtnText: "Link Senden",
                backToLoginText: "Zurück zur Anmeldung",
                successTitle: "E-Mail Gesendet!",
                successDescription: "Wir haben einen Link zum Zurücksetzen des Passworts an Ihre E-Mail-Adresse gesendet. Bitte überprüfen Sie Ihren Posteingang und folgen Sie den Anweisungen.",
                backToLoginText2: "Zurück zur Anmeldung",
                resendText: "E-Mail nicht erhalten?",
                emailPlaceholder: "Geben Sie Ihre E-Mail-Adresse ein",
                invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
                emailRequired: "E-Mail-Adresse ist erforderlich",
                emailSent: "Reset-Link erfolgreich gesendet!",
                emailNotFound: "E-Mail-Adresse nicht gefunden",
                networkError: "Netzwerkfehler. Bitte versuchen Sie es erneut."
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
        const resetForm = document.getElementById('resetForm');
        const resetEmail = document.getElementById('resetEmail');
        const resetBtn = document.getElementById('resetBtn');
        const emailError = document.getElementById('emailError');
        const emailStep = document.getElementById('emailStep');
        const successStep = document.getElementById('successStep');
        const resendLink = document.getElementById('resendLink');
        const countdown = document.getElementById('countdown');
        const timer = document.getElementById('timer');

        // Current language
        let currentLanguage = 'en';
        let resendTimer = 60;
        let resendInterval;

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
                    // Language functionality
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
                    
                    // Update RTL for Arabic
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

            // Update placeholder
            if (resetEmail) {
                resetEmail.placeholder = t.emailPlaceholder;
            }
        }

        // Email validation
        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function showError(message) {
            resetEmail.classList.add('error');
            resetEmail.classList.remove('success');
            emailError.textContent = message;
            emailError.style.display = 'block';
        }

        function hideError() {
            resetEmail.classList.remove('error');
            emailError.style.display = 'none';
        }

        function showSuccess() {
            resetEmail.classList.add('success');
            resetEmail.classList.remove('error');
            hideError();
        }

        // Form submission
        resetForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = resetEmail.value.trim();
            const t = translations[currentLanguage];
            
            // Validation
            if (!email) {
                showError(t.emailRequired);
                return;
            }
            
            if (!validateEmail(email)) {
                showError(t.invalidEmail);
                return;
            }

            hideError();
            
            // Show loading state
            resetBtn.classList.add('loading');
            resetBtn.disabled = true;

            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Simulate success (you can add actual API call here)
                showSuccess();
                
                // Hide email step and show success step
                setTimeout(() => {
                    emailStep.classList.remove('active');
                    successStep.classList.add('active');
                    startResendTimer();
                }, 500);
                
            } catch (error) {
                showError(t.networkError);
            } finally {
                resetBtn.classList.remove('loading');
                resetBtn.disabled = false;
            }
        });

        // Resend timer functionality
        function startResendTimer() {
            resendTimer = 60;
            countdown.style.display = 'inline';
            resendLink.style.display = 'none';
            
            resendInterval = setInterval(() => {
                resendTimer--;
                timer.textContent = resendTimer;
                
                if (resendTimer <= 0) {
                    clearInterval(resendInterval);
                    countdown.style.display = 'none';
                    resendLink.style.display = 'inline';
                }
            }, 1000);
        }

        // Resend functionality
        resendLink.addEventListener('click', async () => {
            const t = translations[currentLanguage];
            
            try {
                // Simulate API call for resend
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Show success message and restart timer
                startResendTimer();
                
                // You can show a toast message here
                console.log('Resent successfully');
                
            } catch (error) {
                console.log('Resend failed');
            }
        });

        // Back to login functionality
        document.querySelectorAll('.back-to-login, .back-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // You can redirect to signin page here
                // window.location.href = 'signin.html';
                console.log('Navigate back to login');
            });
        });

        // Input real-time validation
        resetEmail.addEventListener('input', () => {
            if (resetEmail.classList.contains('error')) {
                hideError();
            }
        });

        // Initialize default language
        updateLanguage('en');

        // Clear any running intervals when page unloads
        window.addEventListener('beforeunload', () => {
            if (resendInterval) {
                clearInterval(resendInterval);
            }
        });
    });
    console.error('Error loading page');
console.warn('fake  warning message');