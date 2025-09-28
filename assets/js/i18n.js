/**
 * Simple Internationalization System
 * Handles language switching with embedded translations
 */

// Experience calculation function
function calculateExperience() {
  // ⚠️ IMPORTANT: Modifiez cette date selon votre vraie date de début d'expérience professionnelle
  // Format: 'YYYY-MM-DD' (Année-Mois-Jour)
  // Exemple: '2022-06-01' = 1er juin 2022
  const startDate = new Date('2022-12-15'); // 🔧 CHANGEZ CETTE DATE ICI
  const currentDate = new Date();

  // Calcul de la différence en mois
  const monthsDiff = (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
                     (currentDate.getMonth() - startDate.getMonth());

  // Conversion en années avec décimales
  const yearsExperience = monthsDiff / 12;

  // Calcul avec décimales (ex: 2.1+ years)
  const yearsWithDecimal = Math.floor(yearsExperience * 10) / 10; // Arrondi à 1 décimale

  // Formatage selon la durée
  if (yearsExperience < 1) {
    return `${monthsDiff} months`;
  } else if (yearsExperience < 2) {
    return `1+ year`;
  } else {
    return `${yearsWithDecimal}+ years`;
  }
}

// Fonction pour obtenir l'expérience dans différentes langues
function getExperienceText(language) {
  // ⚠️ IMPORTANT: Cette date doit être identique à celle dans calculateExperience()
  const startDate = new Date('2023-07-15'); // 🔧 CHANGEZ CETTE DATE ICI AUSSI
  const currentDate = new Date();
  const monthsDiff = (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
                     (currentDate.getMonth() - startDate.getMonth());
  const yearsExperience = monthsDiff / 12;

  // Calcul avec décimales (ex: 2.1+ years)
  const yearsWithDecimal = Math.floor(yearsExperience * 10) / 10; // Arrondi à 1 décimale

  switch(language) {
    case 'fr':
      if (yearsExperience < 1) {
        return `${monthsDiff} mois`;
      } else if (yearsExperience < 2) {
        return `1+ an`;
      } else {
        return `${yearsWithDecimal}+ ans`;
      }
    case 'de':
      if (yearsExperience < 1) {
        return `${monthsDiff} Monate`;
      } else if (yearsExperience < 2) {
        return `1+ Jahr`;
      } else {
        return `${yearsWithDecimal}+ Jahre`;
      }
    default: // 'en'
      if (yearsExperience < 1) {
        return `${monthsDiff} months`;
      } else if (yearsExperience < 2) {
        return `1+ year`;
      } else {
        return `${yearsWithDecimal}+ years`;
      }
  }
}

// Embedded translations to avoid CORS issues
const translations = {
  en: {
    name: "Makram Ben Rhouma",
    title: "Web & Mobile developer",
    showContacts: "Show Contacts",
    hideContacts: "Hide Contacts",
    email: "Email",
    phone: "Phone",
    birthday: "Birthday",
    location: "Location",
    nav: {
      about: "About",
      resume: "Resume",
      portfolio: "Portfolio",
      blog: "Blog",
      contact: "Contact"
    },
    about: {
      title: "About me",
      description1: "I am a passionate and results-driven Full Stack & Mobile Developer with 2+ years of hands-on experience in building web and mobile applications using Angular, Spring Boot, and Flutter. I also specialize in UI/UX design using Figma and Adobe XD, from initial wireframes to fully functional products.",
      description2: "I'm currently open to work and actively seeking new opportunities in Germany, ideally within a team focused on scalable, user-centered solutions where I can grow as a developer and designer.",
      serviceTitle: "What i'm doing",
      services: {
        webDev: {
          title: "Full Stack Web Development",
          description: "Building scalable and secure applications using Angular, Spring Boot, and PostgreSQL."
        },
        mobileDev: {
          title: "Mobile App Development",
          description: "Developing cross-platform apps using Flutter, Firebase, and MVVM architecture."
        },
        uiux: {
          title: "UI/UX Design",
          description: "Creating high-fidelity mockups and user-centric designs using Figma."
        },
        wordpress: {
          title: "WordPress Development",
          description: "Building and customizing fast, SEO-friendly websites for businesses using WordPress."
        }
      },
      testimonialsTitle: "Testimonials",
      clientsTitle: "Clients"
    },
    resume: {
      title: "Resume",
      education: "Education",
      experience: "Experience",
      skillsTitle: "My Skills",
      languagesTitle: "Languages"
    },
    portfolio: {
      title: "Portfolio",
      filterAll: "All",
      filterWebDesign: "Web design",
      filterApplications: "Applications",
      filterWebDev: "Web development",
      selectCategory: "Select category"
    },
    blog: {
      title: "Blog",
      subtitle: "Insights, experiences, and thoughts on development",
      readMore: "Read More",
      category: "Category",
      publishedOn: "Published on",
      noArticles: "No articles available at the moment.",
      backToBlog: "Back to Blog"
    },
    contact: {
      title: "Contact",
      formTitle: "Contact Form",
      fullName: "Full name",
      emailAddress: "Email address",
      yourMessage: "Your Message",
      sendMessage: "Send Message"
    },
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      close: "Close",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      view: "View",
      download: "Download",
      share: "Share"
    }
  },
  fr: {
    name: "Makram Ben Rhouma",
    title: "Développeur Web & Mobile",
    showContacts: "Afficher les contacts",
    hideContacts: "Masquer les contacts",
    email: "Email",
    phone: "Téléphone",
    birthday: "Anniversaire",
    location: "Localisation",
    nav: {
      about: "À propos",
      resume: "CV",
      portfolio: "Portfolio",
      blog: "Blog",
      contact: "Contact"
    },
    about: {
      title: "À propos de moi",
      description1: "Je suis un développeur Full Stack & Mobile passionné et axé sur les résultats avec plus de 2 ans d'expérience pratique dans la création d'applications web et mobiles utilisant Angular, Spring Boot et Flutter. Je me spécialise également dans la conception UI/UX avec Figma et Adobe XD, des wireframes initiaux aux produits entièrement fonctionnels.",
      description2: "Je suis actuellement ouvert au travail et recherche activement de nouvelles opportunités en Allemagne, idéalement au sein d'une équipe axée sur des solutions évolutives et centrées sur l'utilisateur où je peux grandir en tant que développeur et designer.",
      serviceTitle: "Ce que je fais",
      services: {
        webDev: {
          title: "Développement Web Full Stack",
          description: "Création d'applications évolutives et sécurisées utilisant Angular, Spring Boot et PostgreSQL."
        },
        mobileDev: {
          title: "Développement d'Applications Mobiles",
          description: "Développement d'applications multiplateformes utilisant Flutter, Firebase et l'architecture MVVM."
        },
        uiux: {
          title: "Design UI/UX",
          description: "Création de maquettes haute fidélité et de designs centrés sur l'utilisateur avec Figma."
        },
        wordpress: {
          title: "Développement WordPress",
          description: "Création et personnalisation de sites web rapides et optimisés SEO pour les entreprises avec WordPress."
        }
      },
      testimonialsTitle: "Témoignages",
      clientsTitle: "Clients"
    },
    resume: {
      title: "CV",
      education: "Formation",
      experience: "Expérience",
      skillsTitle: "Mes Compétences",
      languagesTitle: "Langues"
    },
    portfolio: {
      title: "Portfolio",
      filterAll: "Tout",
      filterWebDesign: "Design web",
      filterApplications: "Applications",
      filterWebDev: "Développement web",
      selectCategory: "Sélectionner une catégorie"
    },
    blog: {
      title: "Blog",
      subtitle: "Perspectives, expériences et réflexions sur le développement",
      readMore: "Lire la suite",
      category: "Catégorie",
      publishedOn: "Publié le",
      noArticles: "Aucun article disponible pour le moment.",
      backToBlog: "Retour au Blog"
    },
    contact: {
      title: "Contact",
      formTitle: "Formulaire de Contact",
      fullName: "Nom complet",
      emailAddress: "Adresse email",
      yourMessage: "Votre Message",
      sendMessage: "Envoyer le Message"
    },
    common: {
      loading: "Chargement...",
      error: "Erreur",
      success: "Succès",
      close: "Fermer",
      save: "Enregistrer",
      cancel: "Annuler",
      delete: "Supprimer",
      edit: "Modifier",
      view: "Voir",
      download: "Télécharger",
      share: "Partager"
    }
  },
  de: {
    name: "Makram Ben Rhouma",
    title: "Web & Mobile Entwickler",
    showContacts: "Kontakte anzeigen",
    hideContacts: "Kontakte ausblenden",
    email: "E-Mail",
    phone: "Telefon",
    birthday: "Geburtstag",
    location: "Standort",
    nav: {
      about: "Über mich",
      resume: "Lebenslauf",
      portfolio: "Portfolio",
      blog: "Blog",
      contact: "Kontakt"
    },
    about: {
      title: "Über mich",
      description1: "Ich bin ein leidenschaftlicher und ergebnisorientierter Full Stack & Mobile Entwickler mit über 2 Jahren praktischer Erfahrung in der Entwicklung von Web- und Mobile-Anwendungen mit Angular, Spring Boot und Flutter. Ich spezialisiere mich auch auf UI/UX-Design mit Figma und Adobe XD, von ersten Wireframes bis hin zu vollständig funktionsfähigen Produkten.",
      description2: "Ich bin derzeit offen für Arbeit und suche aktiv nach neuen Möglichkeiten in Deutschland, idealerweise in einem Team, das sich auf skalierbare, benutzerzentrierte Lösungen konzentriert, wo ich als Entwickler und Designer wachsen kann.",
      serviceTitle: "Was ich mache",
      services: {
        webDev: {
          title: "Full Stack Webentwicklung",
          description: "Entwicklung skalierbarer und sicherer Anwendungen mit Angular, Spring Boot und PostgreSQL."
        },
        mobileDev: {
          title: "Mobile App Entwicklung",
          description: "Entwicklung plattformübergreifender Apps mit Flutter, Firebase und MVVM-Architektur."
        },
        uiux: {
          title: "UI/UX Design",
          description: "Erstellung hochauflösender Mockups und benutzerzentrierter Designs mit Figma."
        },
        wordpress: {
          title: "WordPress Entwicklung",
          description: "Erstellung und Anpassung schneller, SEO-freundlicher Websites für Unternehmen mit WordPress."
        }
      },
      testimonialsTitle: "Referenzen",
      clientsTitle: "Kunden"
    },
    resume: {
      title: "Lebenslauf",
      education: "Bildung",
      experience: "Erfahrung",
      skillsTitle: "Meine Fähigkeiten",
      languagesTitle: "Sprachen"
    },
    portfolio: {
      title: "Portfolio",
      filterAll: "Alle",
      filterWebDesign: "Webdesign",
      filterApplications: "Anwendungen",
      filterWebDev: "Webentwicklung",
      selectCategory: "Kategorie auswählen"
    },
    blog: {
      title: "Blog",
      subtitle: "Einblicke, Erfahrungen und Gedanken zur Entwicklung",
      readMore: "Weiterlesen",
      category: "Kategorie",
      publishedOn: "Veröffentlicht am",
      noArticles: "Derzeit sind keine Artikel verfügbar.",
      backToBlog: "Zurück zum Blog"
    },
    contact: {
      title: "Kontakt",
      formTitle: "Kontaktformular",
      fullName: "Vollständiger Name",
      emailAddress: "E-Mail-Adresse",
      yourMessage: "Ihre Nachricht",
      sendMessage: "Nachricht senden"
    },
    common: {
      loading: "Laden...",
      error: "Fehler",
      success: "Erfolg",
      close: "Schließen",
      save: "Speichern",
      cancel: "Abbrechen",
      delete: "Löschen",
      edit: "Bearbeiten",
      view: "Ansehen",
      download: "Herunterladen",
      share: "Teilen"
    }
  }
};

// Language management class
class LanguageManager {
  constructor() {
    this.currentLanguage = localStorage.getItem('portfolio-language') || 'en';
    this.supportedLanguages = ['en', 'fr', 'de'];
    this.rtlLanguages = [];
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.applyLanguage(this.currentLanguage);
  }

  setupEventListeners() {
    // Language toggle button
    const languageToggle = document.getElementById('languageToggle');
    const languageDropdown = document.getElementById('languageDropdown');

    if (languageToggle && languageDropdown) {
      languageToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        languageToggle.classList.toggle('active');
        languageDropdown.classList.toggle('active');
      });

      // Close dropdown when clicking outside
      document.addEventListener('click', () => {
        languageToggle.classList.remove('active');
        languageDropdown.classList.remove('active');
      });

      // Language option buttons
      const languageOptions = document.querySelectorAll('.language-option');
      languageOptions.forEach(option => {
        option.addEventListener('click', (e) => {
          e.stopPropagation();
          const lang = option.getAttribute('data-lang');
          this.changeLanguage(lang);

          // Close dropdown
          languageToggle.classList.remove('active');
          languageDropdown.classList.remove('active');
        });
      });
    }
  }

  changeLanguage(language) {
    if (!translations[language]) {
      console.warn(`Language ${language} is not supported`);
      return;
    }

    this.currentLanguage = language;
    localStorage.setItem('portfolio-language', language);

    this.applyLanguage(language);
    this.updateActiveLanguageOption();
    this.updateCurrentLanguageDisplay();
  }

  applyLanguage(language) {
    // Recalculate translations with dynamic experience
    const translation = this.getTranslationsWithDynamicContent(language);

    // Apply translations to elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translatedText = this.getNestedTranslation(translation, key);

      if (translatedText) {
        element.textContent = translatedText;
      }
    });

    // Apply translations to placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      const translatedText = this.getNestedTranslation(translation, key);

      if (translatedText) {
        element.setAttribute('placeholder', translatedText);
      }
    });

    // Update document title
    if (translation.name) {
      document.title = `${translation.name} Portfolio`;
    }

    // Update HTML lang attribute
    document.documentElement.setAttribute('lang', language);

    // Set RTL direction
    const isRTL = this.rtlLanguages.includes(language);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');

    // Reinitialize navigation after language change
    if (typeof initializeNavigation === 'function') {
      setTimeout(() => {
        initializeNavigation();
      }, 100);
    }
  }

  getNestedTranslation(obj, path) {
    return path.split('.').reduce((current, key) => {
      return current && current[key] !== undefined ? current[key] : null;
    }, obj);
  }

  getTranslationsWithDynamicContent(language) {
    // Get base translations
    const baseTranslations = translations[language] || translations['en'];

    // Create a deep copy and update dynamic content
    const dynamicTranslations = JSON.parse(JSON.stringify(baseTranslations));

    // Update experience text dynamically
    if (dynamicTranslations.about && dynamicTranslations.about.description1) {
      const experienceText = getExperienceText(language);

      switch(language) {
        case 'fr':
          dynamicTranslations.about.description1 = `Je suis un développeur Full Stack & Mobile passionné et axé sur les résultats avec ${experienceText} d'expérience pratique dans la création d'applications web et mobiles utilisant Angular, Spring Boot et Flutter. Je me spécialise également dans la conception UI/UX avec Figma et Adobe XD, des wireframes initiaux aux produits entièrement fonctionnels.`;
          break;
        case 'de':
          dynamicTranslations.about.description1 = `Ich bin ein leidenschaftlicher und ergebnisorientierter Full Stack & Mobile Entwickler mit ${experienceText} praktischer Erfahrung in der Entwicklung von Web- und Mobile-Anwendungen mit Angular, Spring Boot und Flutter. Ich spezialisiere mich auch auf UI/UX-Design mit Figma und Adobe XD, von ersten Wireframes bis hin zu vollständig funktionsfähigen Produkten.`;
          break;
        default: // 'en'
          dynamicTranslations.about.description1 = `I am a passionate and results-driven Full Stack & Mobile Developer with ${experienceText} of hands-on experience in building web and mobile applications using Angular, Spring Boot, and Flutter. I also specialize in UI/UX design using Figma and Adobe XD, from initial wireframes to fully functional products.`;
          break;
      }
    }

    return dynamicTranslations;
  }

  updateActiveLanguageOption() {
    // Remove active class from all options
    document.querySelectorAll('.language-option').forEach(option => {
      option.classList.remove('active');
    });

    // Add active class to current language option
    const activeOption = document.querySelector(`[data-lang="${this.currentLanguage}"]`);
    if (activeOption) {
      activeOption.classList.add('active');
    }
  }

  updateCurrentLanguageDisplay() {
    const currentLangSpan = document.querySelector('.current-lang');
    if (currentLangSpan) {
      currentLangSpan.textContent = this.currentLanguage.toUpperCase();
    }
  }

  updateContactButtonText() {
    const sidebarBtn = document.querySelector('[data-sidebar-btn] span');
    const translation = translations[this.currentLanguage] || translations['en'];

    if (sidebarBtn && translation.showContacts) {
      const sidebar = document.querySelector('[data-sidebar]');
      const isActive = sidebar && sidebar.classList.contains('active');

      sidebarBtn.textContent = isActive ?
        (translation.hideContacts || 'Hide Contacts') :
        (translation.showContacts || 'Show Contacts');
    }
  }

  // Public method to get translation
  t(key) {
    const translation = translations[this.currentLanguage] || translations['en'];
    return this.getNestedTranslation(translation, key) || key;
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.languageManager = new LanguageManager();
});
