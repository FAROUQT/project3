
// نظام تبديل الوضع المتقدم لـ Red Sea Sun
class AdvancedThemeToggle {
    constructor() {
        this.currentTheme = localStorage.getItem('rss-theme') || this.getSystemTheme();
        this.transitionDuration = 400;
        this.init();
    }

    init() {
        // تطبيق الوضع المحفوظ فوراً
        this.applyTheme(this.currentTheme, false);
        
        // إنشاء أو العثور على زر التبديل
        this.setupToggleButton();
        
        // استمع لتفضيلات النظام
        this.listenToSystemPreferences();
        
        // تطبيق انتقالات سلسة بعد التحميل
        setTimeout(() => this.enableTransitions(), 100);
    }

    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    setupToggleButton() {
        let toggleButton = document.querySelector('.theme-toggle');
        
        if (!toggleButton) {
            toggleButton = document.createElement('button');
            toggleButton.className = 'theme-toggle';
            toggleButton.setAttribute('aria-label', 'تبديل بين الوضع المظلم والنهاري');
            
            // إضافة الزر إلى شريط التنقل
            const navbarDiv = document.querySelector('.navbar div');
            if (navbarDiv) {
                navbarDiv.appendChild(toggleButton);
            }
        }

        // إضافة مستمع الأحداث
        toggleButton.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleTheme();
        });

        // تحديث شكل الزر
        this.updateButtonAppearance(toggleButton);
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.currentTheme = newTheme;
        this.applyTheme(newTheme, true);
        localStorage.setItem('rss-theme', newTheme);
        
        // تأثير بصري متقدم
        this.addToggleAnimation();
    }

    applyTheme(theme, animated = true) {
        const root = document.documentElement;
        
        if (animated) {
            // إضافة فئة الانتقال
            document.body.classList.add('theme-transitioning');
            
            setTimeout(() => {
                document.body.classList.remove('theme-transitioning');
            }, this.transitionDuration);
        }
        
        root.setAttribute('data-theme', theme);
        
        // تحديث meta theme-color للمتصفح المحمول
        this.updateMetaThemeColor(theme);
        
        // تحديث شكل الزر
        const toggleButton = document.querySelector('.theme-toggle');
        if (toggleButton) {
            this.updateButtonAppearance(toggleButton);
        }
    }

    updateMetaThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        metaThemeColor.content = theme === 'dark' ? '#0f172a' : '#ffffff';
    }

    updateButtonAppearance(button) {
        // إضافة تأثيرات بصرية للزر حسب الوضع الحالي
        if (this.currentTheme === 'dark') {
            button.setAttribute('aria-label', 'تبديل للوضع النهاري');
        } else {
            button.setAttribute('aria-label', 'تبديل للوضع المظلم');
        }
    }

    addToggleAnimation() {
        const toggleButton = document.querySelector('.theme-toggle');
        if (toggleButton) {
            // تأثير نبضة متقدم
            toggleButton.style.transform = 'scale(1.2) rotate(180deg)';
            toggleButton.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            
            setTimeout(() => {
                toggleButton.style.transform = '';
            }, 300);
        }

        // تأثير وميض لطيف على الصفحة
        this.addPageFlash();
    }

    addPageFlash() {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: ${this.currentTheme === 'dark' ? '#0f172a' : '#ffffff'};
            opacity: 0.3;
            pointer-events: none;
            z-index: 9999;
            animation: flashAnimation 0.3s ease-out;
        `;
        
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.remove();
        }, 300);
    }

    enableTransitions() {
        // إضافة انتقالات سلسة لجميع العناصر
        const style = document.createElement('style');
        style.textContent = `
            .theme-transitioning * {
                transition: background-color 0.4s ease, 
                           color 0.4s ease, 
                           border-color 0.4s ease,
                           box-shadow 0.4s ease !important;
            }
            
            @keyframes flashAnimation {
                0% { opacity: 0.3; }
                50% { opacity: 0.1; }
                100% { opacity: 0; }
            }
            
            @keyframes rippleEffect {
                0% {
                    transform: scale(0);
                    opacity: 1;
                }
                100% {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    listenToSystemPreferences() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        mediaQuery.addEventListener('change', (e) => {
            // تطبيق وضع النظام فقط إذا لم يختر المستخدم يدوياً
            if (!localStorage.getItem('rss-theme')) {
                const systemTheme = e.matches ? 'dark' : 'light';
                this.currentTheme = systemTheme;
                this.applyTheme(systemTheme, true);
            }
        });
    }
}

// تحسينات واجهة المستخدم المتقدمة
class UIEnhancements {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupCardInteractions();
        this.setupButtonEffects();
        this.setupImageOptimizations();
        this.setupPerformanceOptimizations();
    }

    setupScrollAnimations() {
        // Intersection Observer متقدم للرسوم المتحركة
        const animationObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        // إضافة تأخير ديناميكي للرسوم المتحركة
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0) scale(1)';
                        }, index * 100);
                        
                        animationObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // تطبيق الرسوم المتحركة على البطاقات
        document.querySelectorAll('[class^="img"]').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) scale(0.9)';
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            animationObserver.observe(card);
        });
    }

    setupCardInteractions() {
        document.querySelectorAll('[class^="img"]').forEach(card => {
            // تأثيرات الماوس المتقدمة
            card.addEventListener('mouseenter', (e) => {
                this.handleCardHover(e.target, true);
            });

            card.addEventListener('mouseleave', (e) => {
                this.handleCardHover(e.target, false);
            });

            // تأثير المغناطيسية للماوس
            card.addEventListener('mousemove', (e) => {
                this.handleMouseMagnetism(e, card);
            });

            // تأثير النقر ثلاثي الأبعاد
            card.addEventListener('mousedown', (e) => {
                this.handleCardPress(e.target, true);
            });

            card.addEventListener('mouseup', (e) => {
                this.handleCardPress(e.target, false);
            });
        });
    }

    handleCardHover(card, isEntering) {
        const image = card.querySelector('[class^="solar-image"]');
        const button = card.querySelector('[class^="btn"]');
        
        if (isEntering) {
            card.style.zIndex = '10';
            if (image) {
                image.style.transform = 'scale(1.05) rotate(1deg)';
            }
            if (button) {
                button.style.transform = 'translateY(-2px) scale(1.02)';
            }
        } else {
            card.style.zIndex = '1';
            if (image) {
                image.style.transform = '';
            }
            if (button) {
                button.style.transform = '';
            }
        }
    }

    handleMouseMagnetism(e, card) {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const deltaX = (mouseX - centerX) * 0.05;
        const deltaY = (mouseY - centerY) * 0.05;
        
        card.style.transform = `translateY(-15px) scale(1.02) rotateX(${-deltaY}deg) rotateY(${deltaX}deg)`;
    }

    handleCardPress(card, isPressed) {
        if (isPressed) {
            card.style.transform = 'translateY(-12px) scale(0.98)';
        } else {
            card.style.transform = '';
        }
    }

    setupButtonEffects() {
        document.querySelectorAll('[class^="btn"]').forEach(button => {
            // تأثير الموجة المائية المتقدم
            button.addEventListener('click', (e) => {
                this.createWaveEffect(e, button);
            });

            // تأثير التوهج عند التركيز
            button.addEventListener('focus', (e) => {
                e.target.style.boxShadow = '0 0 0 3px rgba(251, 191, 36, 0.3), 0 15px 50px rgba(245, 158, 11, 0.4)';
            });

            button.addEventListener('blur', (e) => {
                e.target.style.boxShadow = '';
            });
        });
    }

    createWaveEffect(e, button) {
        const wave = document.createElement('div');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.5;
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        wave.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, transparent 70%);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: rippleEffect 0.8s cubic-bezier(0.4, 0, 0.2, 1);
            pointer-events: none;
            z-index: 1;
        `;

        button.style.position = 'relative';
        button.appendChild(wave);

        setTimeout(() => wave.remove(), 800);
    }

    setupImageOptimizations() {
        // تحميل الصور الكسول المتقدم
        const imageObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // تأثير التحميل المتدرج
                        img.style.filter = 'blur(5px)';
                        img.style.transform = 'scale(1.1)';
                        
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            
                            img.onload = () => {
                                img.style.filter = '';
                                img.style.transform = '';
                                img.classList.add('loaded');
                            };
                        }
                        
                        imageObserver.unobserve(img);
                    }
                });
            },
            { rootMargin: '50px' }
        );

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    setupPerformanceOptimizations() {
        // تحسين الأداء للأجهزة الضعيفة
        this.detectLowPerformance();
        
        // تحسين استهلاك البطارية
        this.optimizeForBattery();
        
        // تقليل الرسوم المتحركة للمستخدمين الذين يفضلون ذلك
        this.respectReducedMotion();
    }

    detectLowPerformance() {
        // فحص قدرة المعالج
        if ('hardwareConcurrency' in navigator && navigator.hardwareConcurrency < 4) {
            this.reducePerfomanceIntensiveEffects();
        }

        // فحص ذاكرة الجهاز
        if ('memory' in performance && performance.memory.usedJSHeapSize > 50 * 1024 * 1024) {
            this.reducePerfomanceIntensiveEffects();
        }
    }

    reducePerfomanceIntensiveEffects() {
        document.documentElement.style.setProperty('--transition-slow', '0.2s');
        document.documentElement.style.setProperty('--transition-medium', '0.15s');
        
        // تقليل تأثيرات الظلال
        document.querySelectorAll('[class^="img"]').forEach(card => {
            card.style.boxShadow = '0 4px 15px var(--shadow-color)';
        });
    }

    optimizeForBattery() {
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                if (battery.level < 0.2 || !battery.charging) {
                    // تقليل الرسوم المتحركة لتوفير البطارية
                    document.body.classList.add('low-battery-mode');
                    
                    const style = document.createElement('style');
                    style.textContent = `
                        .low-battery-mode * {
                            animation-duration: 0.1s !important;
                            transition-duration: 0.1s !important;
                        }
                        
                        .low-battery-mode [class^="img"]:hover {
                            transform: translateY(-5px) !important;
                        }
                    `;
                    document.head.appendChild(style);
                }
            });
        }
    }

    respectReducedMotion() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--transition-slow', '0s');
            document.documentElement.style.setProperty('--transition-medium', '0s');
            document.documentElement.style.setProperty('--transition-fast', '0s');
            
            // إزالة الرسوم المتحركة
            document.querySelectorAll('[class^="img"]').forEach(card => {
                card.style.animation = 'none';
            });
        }
    }
}

// نظام التحليلات البسيط
class SimpleAnalytics {
    constructor() {
        this.events = [];
        this.init();
    }

    init() {
        this.trackThemeChanges();
        this.trackUserInteractions();
    }

    trackThemeChanges() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.logEvent('theme_toggle', {
                    from: document.documentElement.getAttribute('data-theme'),
                    timestamp: Date.now()
                });
            });
        }
    }

    trackUserInteractions() {
        document.querySelectorAll('[class^="btn"]').forEach(button => {
            button.addEventListener('click', () => {
                this.logEvent('button_click', {
                    element: button.textContent.trim(),
                    timestamp: Date.now()
                });
            });
        });
    }

    logEvent(eventName, data) {
        this.events.push({ event: eventName, ...data });
        
        // حفظ في localStorage (أو إرسال لخادم التحليلات)
        localStorage.setItem('rss-analytics', JSON.stringify(this.events.slice(-50))); // آخر 50 حدث فقط
    }
}

// تهيئة النظام
document.addEventListener('DOMContentLoaded', () => {
    // تهيئة نظام الوضع المظلم/النهاري
    new AdvancedThemeToggle();
    
    // تهيئة تحسينات واجهة المستخدم
    new UIEnhancements();
    
    // تهيئة التحليلات البسيطة
    new SimpleAnalytics();
    
    console.log('🌞 Red Sea Sun - Ready to roll!');
});
// fake error
console.error('no errors found');
console.error ('just a fake error for testing');
console.warn('This is a warning message for testing purposes');
console.error('err not found');
 let lastScroll = 0;
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
      // التمرير للأسفل
      header.classList.add("hide");
      header.classList.remove("show");
    } else {
      // التمرير للأعلى
      header.classList.remove("hide");
      header.classList.add("show");
    }

    lastScroll = currentScroll;
  });