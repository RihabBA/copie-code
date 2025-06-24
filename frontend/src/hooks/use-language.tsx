
import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "fr" | "ar";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.books": "Books",
    "nav.audiobooks": "Audiobooks",
    "nav.events": "Events",
    "nav.signIn": "Sign In",
    "nav.signUp": "Sign Up",
    "nav.cart": "Cart",
    
    // Home page sections
    "home.hero.title": "Discover the World of Digital Reading",
    "home.hero.subtitle": "Bookly brings you a revolutionary platform to explore, purchase, and enjoy digital books and audiobooks. Join our community of readers and publishers.",
    "home.hero.exploreBooks": "Explore Books",
    "home.hero.joinBookly": "Join Bookly",
    
    "home.featured.title": "Featured Books",
    "home.featured.subtitle": "Discover our handpicked selection of the most engaging reads.",
    "home.featured.viewAll": "View All Books",
    
    "home.bestselling.title": "Bestselling Books",
    "home.bestselling.subtitle": "Our most popular titles that readers love.",
    "home.bestselling.viewAll": "View All Bestsellers",
    
    "home.categories.title": "Explore Categories",
    "home.categories.subtitle": "Find your next favorite read by category.",
    "home.categories.viewAll": "Browse All Categories",
    
    "home.news.title": "News & Announcements",
    "home.news.subtitle": "Stay updated with the latest from the literary world.",
    "home.news.viewAll": "View All News",
    
    "home.recommended.title": "Recommended For You",
    "home.recommended.subtitle": "Personalized recommendations based on your interests.",
    "home.recommended.viewAll": "View All Recommendations",
    
    "home.publishers.title": "Featured Publishers",
    "home.publishers.subtitle": "Meet the publishers bringing you quality content.",
    "home.publishers.viewAll": "View All Publishers",
    
    "home.events.title": "Upcoming Events",
    "home.events.subtitle": "Connect with authors and fellow readers at our virtual events.",
    "home.events.viewAll": "View All Events",
    
    "home.features.title": "Why Choose Bookly",

    // Footer
    "footer.about": "About Bookly",
    "footer.privacyPolicy": "Privacy Policy",
    "footer.termsOfService": "Terms of Service",
    "footer.help": "Help Center",
    "footer.contact": "Contact Us",
    "footer.rights": "All rights reserved",

    // Auth
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.forgotPassword": "Forgot password?",
    "auth.signIn": "Sign In",
    "auth.signUp": "Sign Up",
    "auth.noAccount": "Don't have an account?",
    "auth.haveAccount": "Already have an account?",
  },
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.books": "Livres",
    "nav.audiobooks": "Livres Audio",
    "nav.events": "Événements",
    "nav.signIn": "Connexion",
    "nav.signUp": "Inscription",
    "nav.cart": "Panier",
    
    // Home page sections
    "home.hero.title": "Découvrez le Monde de la Lecture Numérique",
    "home.hero.subtitle": "Bookly vous propose une plateforme révolutionnaire pour explorer, acheter et profiter de livres numériques et audio. Rejoignez notre communauté de lecteurs et d'éditeurs.",
    "home.hero.exploreBooks": "Explorer les Livres",
    "home.hero.joinBookly": "Rejoindre Bookly",
    
    "home.featured.title": "Livres en Vedette",
    "home.featured.subtitle": "Découvrez notre sélection de lectures les plus captivantes.",
    "home.featured.viewAll": "Voir Tous les Livres",
    
    "home.bestselling.title": "Meilleures Ventes",
    "home.bestselling.subtitle": "Nos titres les plus populaires que les lecteurs adorent.",
    "home.bestselling.viewAll": "Voir Tous les Bestsellers",
    
    "home.categories.title": "Explorer les Catégories",
    "home.categories.subtitle": "Trouvez votre prochaine lecture préférée par catégorie.",
    "home.categories.viewAll": "Parcourir Toutes les Catégories",
    
    "home.news.title": "Actualités & Annonces",
    "home.news.subtitle": "Restez informé des dernières nouvelles du monde littéraire.",
    "home.news.viewAll": "Voir Toutes les Actualités",
    
    "home.recommended.title": "Recommandé Pour Vous",
    "home.recommended.subtitle": "Recommandations personnalisées basées sur vos intérêts.",
    "home.recommended.viewAll": "Voir Toutes les Recommandations",
    
    "home.publishers.title": "Éditeurs en Vedette",
    "home.publishers.subtitle": "Rencontrez les éditeurs qui vous proposent du contenu de qualité.",
    "home.publishers.viewAll": "Voir Tous les Éditeurs",
    
    "home.events.title": "Événements à Venir",
    "home.events.subtitle": "Connectez-vous avec des auteurs et d'autres lecteurs lors de nos événements virtuels.",
    "home.events.viewAll": "Voir Tous les Événements",
    
    "home.features.title": "Pourquoi Choisir Bookly",

    // Footer
    "footer.about": "À Propos de Bookly",
    "footer.privacyPolicy": "Politique de Confidentialité",
    "footer.termsOfService": "Conditions d'Utilisation",
    "footer.help": "Centre d'Aide",
    "footer.contact": "Contactez-Nous",
    "footer.rights": "Tous droits réservés",

    // Auth
    "auth.email": "Email",
    "auth.password": "Mot de passe",
    "auth.forgotPassword": "Mot de passe oublié ?",
    "auth.signIn": "Se Connecter",
    "auth.signUp": "S'inscrire",
    "auth.noAccount": "Vous n'avez pas de compte ?",
    "auth.haveAccount": "Vous avez déjà un compte ?",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.books": "الكتب",
    "nav.audiobooks": "الكتب الصوتية",
    "nav.events": "الفعاليات",
    "nav.signIn": "تسجيل الدخول",
    "nav.signUp": "إنشاء حساب",
    "nav.cart": "السلة",
    
    // Home page sections
    "home.hero.title": "اكتشف عالم القراءة الرقمية",
    "home.hero.subtitle": "توفر لك Bookly منصة ثورية لاستكشاف وشراء والاستمتاع بالكتب الرقمية والكتب الصوتية. انضم إلى مجتمعنا من القراء والناشرين.",
    "home.hero.exploreBooks": "استكشف الكتب",
    "home.hero.joinBookly": "انضم إلى Bookly",
    
    "home.featured.title": "الكتب المميزة",
    "home.featured.subtitle": "اكتشف مجموعتنا المختارة من أكثر القراءات إثارة للاهتمام.",
    "home.featured.viewAll": "عرض جميع الكتب",
    
    "home.bestselling.title": "الكتب الأكثر مبيعاً",
    "home.bestselling.subtitle": "العناوين الأكثر شعبية التي يحبها القراء.",
    "home.bestselling.viewAll": "عرض جميع الكتب الأكثر مبيعاً",
    
    "home.categories.title": "استكشف الفئات",
    "home.categories.subtitle": "ابحث عن قراءتك المفضلة القادمة حسب الفئة.",
    "home.categories.viewAll": "تصفح جميع الفئات",
    
    "home.news.title": "الأخبار والإعلانات",
    "home.news.subtitle": "ابق على اطلاع بأحدث أخبار عالم الأدب.",
    "home.news.viewAll": "عرض جميع الأخبار",
    
    "home.recommended.title": "موصى به لك",
    "home.recommended.subtitle": "توصيات شخصية بناءً على اهتماماتك.",
    "home.recommended.viewAll": "عرض جميع التوصيات",
    
    "home.publishers.title": "الناشرون المميزون",
    "home.publishers.subtitle": "تعرف على الناشرين الذين يقدمون لك محتوى عالي الجودة.",
    "home.publishers.viewAll": "عرض جميع الناشرين",
    
    "home.events.title": "الفعاليات القادمة",
    "home.events.subtitle": "تواصل مع المؤلفين والقراء الآخرين في فعالياتنا الافتراضية.",
    "home.events.viewAll": "عرض جميع الفعاليات",
    
    "home.features.title": "لماذا تختار Bookly",

    // Footer
    "footer.about": "حول Bookly",
    "footer.privacyPolicy": "سياسة الخصوصية",
    "footer.termsOfService": "شروط الخدمة",
    "footer.help": "مركز المساعدة",
    "footer.contact": "اتصل بنا",
    "footer.rights": "جميع الحقوق محفوظة",

    // Auth
    "auth.email": "البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.forgotPassword": "نسيت كلمة المرور؟",
    "auth.signIn": "تسجيل الدخول",
    "auth.signUp": "إنشاء حساب",
    "auth.noAccount": "ليس لديك حساب؟",
    "auth.haveAccount": "لديك حساب بالفعل؟",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLang = localStorage.getItem("bookly-language") as Language;
    return savedLang && ["en", "fr", "ar"].includes(savedLang) ? savedLang : "en";
  });

  const setLanguage = (lang: Language) => {
    localStorage.setItem("bookly-language", lang);
    setLanguageState(lang);
    
    // Set text direction based on language
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    
    // Apply RTL-specific styles if needed
    if (lang === "ar") {
      document.documentElement.classList.add("rtl");
    } else {
      document.documentElement.classList.remove("rtl");
    }
  };

  // Set initial direction
  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    if (language === "ar") {
      document.documentElement.classList.add("rtl");
    } else {
      document.documentElement.classList.remove("rtl");
    }
  }, []);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
