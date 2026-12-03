/**
 * i18n.js — Makram Ben Rhouma portfolio
 * Tri-lingual content (EN / FR / DE) with persistence and live DOM updates.
 */

(function () {
  "use strict";

  var STORAGE_KEY = "mbr-portfolio-lang";
  var DEFAULT_LANG = "en";
  var SUPPORTED = ["en", "fr", "de"];

  var TRANSLATIONS = {
    en: {
      meta: {
        title: "Makram Ben Rhouma — Full Stack & DevOps Developer",
        description:
          "Portfolio of Makram Ben Rhouma, Full Stack & DevOps Developer. 3+ years building scalable web, mobile and AI products with Angular, React, Spring Boot, Flutter, Python and Docker."
      },
      title: "Full Stack & DevOps Developer",
      availability: "Open to work · Germany",
      changeLanguage: "Change language",
      languages: "Languages",
      showContacts: "Show contacts",
      hideContacts: "Hide contacts",
      email: "Email",
      phone: "Phone",
      location: "Location",
      nav: {
        about: "About",
        resume: "Resume",
        portfolio: "Portfolio",
        blog: "Blog",
        contact: "Contact"
      },
      actions: {
        viewWork: "View my work",
        letsTalk: "Let's talk",
        viewCase: "View case",
        visitSite: "Visit site",
        visitProject: "Visit project",
        readMore: "Read more",
        share: "Share this post",
        backToBlog: "Back to blog",
        backToTop: "Back to top"
      },
      about: {
        greeting: "Hello, I'm",
        eyebrow: "Hello, I'm Makram",
        title: "About me",
        subtitle:
          "Full Stack & DevOps developer with 3+ years of experience shipping web, mobile and AI products.",
        heroTitle: "I build scalable web, mobile and AI products from idea to production.",
        lead:
          "I turn complex requirements into fast, secure and user-centered products. From Angular and React interfaces to Spring Boot APIs, Flutter apps, AI pipelines and containerized deployments, I own the full lifecycle.",
        rolesLabel: "Currently building as",
        testimonialsTitle: "Testimonials",
        clientsTitle: "Trusted by",
        stats: {
          years: "Years of experience",
          projects: "Projects delivered",
          apps: "Apps published",
          certs: "Certifications"
        }
      },
      services: {
        eyebrow: "What I do",
        title: "Four strengths, one profile",
        subtitle:
          "One profile covering the full product lifecycle, from design system to production.",
        items: {
          web: {
            title: "Full Stack Engineering",
            text:
              "Angular, React, Spring Boot, Node.js and Python/FastAPI — secure APIs, clean architecture and responsive interfaces."
          },
          mobile: {
            title: "Mobile Development",
            text:
              "Flutter apps with MVVM, Firebase, real-time features and store releases on Android and iOS."
          },
          ai: {
            title: "AI & Automation",
            text:
              "Machine learning, OCR, document extraction and Gemini-powered agents that automate real workflows."
          },
          devops: {
            title: "DevOps & Cloud",
            text:
              "Docker, Kubernetes, CI/CD, SonarQube, Nexus and HashiCorp Vault for reliable, secure delivery."
          }
        }
      },
      impact: {
        eyebrow: "Selected impact",
        title: "Results, not just features",
        items: {
          delivered: {
            title: "10+ projects delivered",
            text: "Web, mobile and internal apps from UI/UX to production."
          },
          apps: {
            title: "3 published apps",
            text: "Android and iOS releases, including Beehive Lodge on Google Play."
          },
          stream: {
            title: "Live streaming in production",
            text: "Self-hosted LiveKit with TURN, TLS and Nginx in production."
          },
          ai: {
            title: "AI résumé engine",
            text: "Hybrid rules + ML + Gemini agent shipped in 3 months."
          }
        }
      },
      testimonials: {
        eyebrow: "Kind words",
        roles: {
          productOwner: "Product Owner",
          director: "General Director",
          designLead: "UI/UX Team Lead",
          devops: "DevOps Engineer"
        }
      },
      resume: {
        eyebrow: "My journey",
        title: "Resume",
        subtitle: "3+ years of shipping products, from Figma to production.",
        experience: "Experience",
        present: "Present",
        education: "Education",
        certifications: "Certifications",
        viewCertificate: "View a certificate",
        languagesTitle: "Languages",
        skillsEyebrow: "Toolbox",
        skillsTitle: "Core skills",
        skillsSubtitle: "A practical toolbox built on real projects, not tutorials.",
        languages: {
          native: "Native"
        }
      },
      portfolio: {
        eyebrow: "Selected work",
        title: "Portfolio",
        subtitle: "Web, mobile, AI and product design — built to solve real problems.",
        filterAll: "All",
        filterWeb: "Web",
        filterMobile: "Mobile",
        filterAi: "AI",
        filterDesign: "Design",
        stack: "Stack"
      },
      blog: {
        eyebrow: "Notes & lessons",
        title: "Blog",
        subtitle: "Insights, experiences and thoughts on development.",
        badges: {
          featured: "Featured",
          trending: "Trending",
          new: "New",
          tips: "Tips"
        },
        categories: {
          career: "Career",
          uiux: "UI/UX",
          mobile: "Mobile",
          jobtips: "Job tips"
        }
      },
      contact: {
        eyebrow: "Say hello",
        title: "Contact",
        subtitle: "Have a project, a role or an idea? Let's build something useful.",
        availabilityLabel: "Availability",
        availabilityValue: "Open to work · Germany · Remote",
        formTitle: "Send a message",
        formSubtitle: "I usually reply within 24 hours.",
        fullName: "Full name",
        fullNamePlaceholder: "Your name",
        emailAddress: "Email address",
        emailPlaceholder: "you@example.com",
        subject: "Subject",
        subjectPlaceholder: "What is it about?",
        message: "Message",
        messagePlaceholder: "Tell me about your project or role",
        sendMessage: "Send message",
        sending: "Sending…",
        success: "Thanks! Your message has been sent. I'll reply within 24 hours.",
        error: "Something went wrong. Please try again or email me directly."
      },
      footer: {
        built: "Built with care in Tunis."
      },
      projects: {
        taktak: {
          category: "Multi-sector delivery platform",
          description:
            "A multi-sector delivery platform covering ordering, courier tracking, payments and support across five workspaces.",
          highlights: [
            "Angular 17 front end with lazy-loaded modules and three route guard types.",
            "Spring Boot 3.5 / Java 21 API across 11 business domains.",
            "Real-time tracking, OCR KYC, Stripe payments and an AI support chatbot.",
            "CI/CD with Docker, SonarQube, Nexus and HashiCorp Vault."
          ]
        },
        "cv-studio": {
          category: "AI résumé conversion engine",
          description:
            "An internal application that converts résumés from PDF, DOCX or text into the official Beehive template in PDF, Word and HTML.",
          highlights: [
            "Python/FastAPI extraction microservice with OCR and Pydantic validation.",
            "Hybrid pipeline combining rules, a shadow ML model and a Gemini supervision agent.",
            "Anonymisation, version history and PostgreSQL full-text search.",
            "Six security mechanisms and a complete design system."
          ]
        },
        "beekids-web": {
          category: "Education & live streaming",
          description:
            "An educational platform with live classes, a design system and a secure API, built for web and mobile.",
          highlights: [
            "Angular 17 / NgRx front end covering five modules.",
            "Secured Spring Boot API with JWT, Spring Security and PostgreSQL.",
            "LiveKit WebRTC streaming with rooms, permissions and access tokens.",
            "Four containerized services deployed with Docker and GitLab CI."
          ]
        },
        "beekids-mobile": {
          category: "Social learning app",
          description:
            "A Flutter social learning app for Android and iOS with real-time messaging, live streaming and online payments.",
          highlights: [
            "MVVM architecture from Figma mockups to store release.",
            "LiveKit video streaming and in-app payments.",
            "Firebase real-time features and push notifications.",
            "Automated APK/AAB builds with GitLab CI and Jenkins."
          ]
        },
        "beehive-lodge": {
          category: "Real-estate & booking app",
          description:
            "A Flutter booking app for tenants and owners, published on Google Play with real-time messaging.",
          highlights: [
            "Property search, booking flows and owner dashboards.",
            "Real-time chat between tenants and owners.",
            "Firebase backend with offline-friendly caching.",
            "Published on Google Play with a complete release pipeline."
          ]
        },
        stockhive: {
          category: "Stock & asset alerts",
          description:
            "A Flutter app that keeps teams informed about stock levels and asset movements with real-time alerts.",
          highlights: [
            "Real-time WebSocket alerts for stock and asset changes.",
            "Clean MVVM architecture with offline persistence.",
            "Docker-based backend and automated builds.",
            "Dashboard views designed for fast daily use."
          ]
        },
        dsms: {
          category: "School management platform",
          description:
            "An Angular platform that centralizes school management for administrators, teachers and families.",
          highlights: [
            "Angular / NgRx interfaces for three user roles.",
            "Lazy loading and caching for faster page loads.",
            "Unit-tested components with Jasmine.",
            "Responsive design system and accessible flows."
          ]
        },
        "find-me": {
          category: "AI recruitment platform",
          description:
            "A recruitment platform that helps candidates and recruiters match faster with an embedded AI résumé-verification model.",
          highlights: [
            "Angular front end for candidates and recruiters.",
            "AI résumé verification and matching.",
            "Secure APIs and role-based access.",
            "Performance work with lazy loading and caching."
          ]
        },
        "beekids-design": {
          category: "Product & admin UI",
          description:
            "The Beekids design system and admin interface, covering product screens, components and documentation.",
          highlights: [
            "Figma design system with reusable components and tokens.",
            "Admin dashboards for content and user management.",
            "Accessible, responsive layouts ready for developer handoff.",
            "Consistent visual language across web and mobile."
          ]
        },
        "beehive-lodge-ui": {
          category: "Mobile booking experience",
          description:
            "The complete mobile booking experience for Beehive Lodge, from wireframes to a clickable high-fidelity prototype.",
          highlights: [
            "User flows for search, booking and messaging.",
            "High-fidelity screens and interactive prototype.",
            "Reusable component library for the Flutter team.",
            "Accessible, mobile-first visual design."
          ]
        },
        "beekids-mobile-ui": {
          category: "Feed, chat & onboarding",
          description:
            "The mobile UI for Beekids: onboarding, social feed, chat and live-class experiences.",
          highlights: [
            "Onboarding and authentication flows.",
            "Social feed and real-time chat screens.",
            "Live-class and payment interfaces.",
            "Design handoff documentation for Flutter developers."
          ]
        },
        "beekids-site": {
          category: "WordPress showcase site"
        }
      }
    },
    fr: {
      meta: {
        title: "Makram Ben Rhouma — Développeur Full Stack & DevOps",
        description:
          "Portfolio de Makram Ben Rhouma, développeur Full Stack & DevOps. Plus de 3 ans d'expérience dans la création de produits web, mobiles et IA avec Angular, React, Spring Boot, Flutter, Python et Docker."
      },
      title: "Développeur Full Stack & DevOps",
      availability: "Ouvert aux opportunités · Allemagne",
      changeLanguage: "Changer de langue",
      languages: "Langues",
      showContacts: "Afficher les contacts",
      hideContacts: "Masquer les contacts",
      email: "E-mail",
      phone: "Téléphone",
      location: "Localisation",
      nav: {
        about: "À propos",
        resume: "CV",
        portfolio: "Portfolio",
        blog: "Blog",
        contact: "Contact"
      },
      actions: {
        viewWork: "Voir mes projets",
        letsTalk: "Discutons",
        viewCase: "Voir le projet",
        visitSite: "Visiter le site",
        visitProject: "Visiter le projet",
        readMore: "Lire la suite",
        share: "Partager cet article",
        backToBlog: "Retour au blog",
        backToTop: "Haut de page"
      },
      about: {
        greeting: "Bonjour, je suis",
        eyebrow: "Bonjour, je suis Makram",
        title: "À propos",
        subtitle:
          "Développeur Full Stack & DevOps avec plus de 3 ans d'expérience dans la livraison de produits web, mobiles et IA.",
        heroTitle: "Je conçois des produits web, mobiles et IA évolutifs, de l'idée à la production.",
        lead:
          "Je transforme des besoins complexes en produits rapides, sécurisés et centrés sur l'utilisateur. Des interfaces Angular et React aux API Spring Boot, applications Flutter, pipelines IA et déploiements conteneurisés, je maîtrise l'ensemble du cycle de vie.",
        rolesLabel: "Actuellement en tant que",
        testimonialsTitle: "Témoignages",
        clientsTitle: "Ils m'ont fait confiance",
        stats: {
          years: "Années d'expérience",
          projects: "Projets livrés",
          apps: "Applications publiées",
          certs: "Certifications"
        }
      },
      services: {
        eyebrow: "Ce que je fais",
        title: "Quatre expertises, un seul profil",
        subtitle:
          "Un profil qui couvre tout le cycle de vie produit, du design system à la production.",
        items: {
          web: {
            title: "Ingénierie Full Stack",
            text:
              "Angular, React, Spring Boot, Node.js et Python/FastAPI — API sécurisées, architecture propre et interfaces responsives."
          },
          mobile: {
            title: "Développement mobile",
            text:
              "Applications Flutter avec MVVM, Firebase, fonctionnalités temps réel et publication sur Android et iOS."
          },
          ai: {
            title: "IA & automatisation",
            text:
              "Machine learning, OCR, extraction de documents et agents Gemini qui automatisent de vrais workflows."
          },
          devops: {
            title: "DevOps & Cloud",
            text:
              "Docker, Kubernetes, CI/CD, SonarQube, Nexus et HashiCorp Vault pour des livraisons fiables et sécurisées."
          }
        }
      },
      impact: {
        eyebrow: "Impact sélectionné",
        title: "Des résultats, pas seulement des fonctionnalités",
        items: {
          delivered: {
            title: "Plus de 10 projets livrés",
            text: "Applications web, mobiles et internes, de l'UX/UI à la production."
          },
          apps: {
            title: "3 applications publiées",
            text: "Sorties Android et iOS, dont Beehive Lodge sur Google Play."
          },
          stream: {
            title: "Streaming live en production",
            text: "LiveKit auto-hébergé avec TURN, TLS et Nginx en production."
          },
          ai: {
            title: "Moteur de CV IA",
            text: "Pipeline hybride règles + ML + agent Gemini livré en 3 mois."
          }
        }
      },
      testimonials: {
        eyebrow: "Ils en parlent",
        roles: {
          productOwner: "Product Owner",
          director: "Directeur général",
          designLead: "Responsable UI/UX",
          devops: "Ingénieur DevOps"
        }
      },
      resume: {
        eyebrow: "Mon parcours",
        title: "CV",
        subtitle: "Plus de 3 ans à livrer des produits, de Figma à la production.",
        experience: "Expérience",
        present: "Aujourd'hui",
        education: "Formation",
        certifications: "Certifications",
        viewCertificate: "Voir un certificat",
        languagesTitle: "Langues",
        skillsEyebrow: "Boîte à outils",
        skillsTitle: "Compétences clés",
        skillsSubtitle: "Une boîte à outils concrète, forgée sur de vrais projets.",
        languages: {
          native: "Natif"
        }
      },
      portfolio: {
        eyebrow: "Réalisations",
        title: "Portfolio",
        subtitle: "Web, mobile, IA et design produit — pensés pour résoudre de vrais problèmes.",
        filterAll: "Tous",
        filterWeb: "Web",
        filterMobile: "Mobile",
        filterAi: "IA",
        filterDesign: "Design",
        stack: "Stack"
      },
      blog: {
        eyebrow: "Notes & leçons",
        title: "Blog",
        subtitle: "Réflexions, expériences et idées sur le développement.",
        badges: {
          featured: "À la une",
          trending: "Tendance",
          new: "Nouveau",
          tips: "Conseils"
        },
        categories: {
          career: "Carrière",
          uiux: "UI/UX",
          mobile: "Mobile",
          jobtips: "Conseils emploi"
        }
      },
      contact: {
        eyebrow: "Dites bonjour",
        title: "Contact",
        subtitle: "Un projet, un poste ou une idée ? Construisons quelque chose d'utile.",
        availabilityLabel: "Disponibilité",
        availabilityValue: "Ouvert aux opportunités · Allemagne · Remote",
        formTitle: "Envoyer un message",
        formSubtitle: "Je réponds généralement sous 24 heures.",
        fullName: "Nom complet",
        fullNamePlaceholder: "Votre nom",
        emailAddress: "Adresse e-mail",
        emailPlaceholder: "vous@exemple.com",
        subject: "Sujet",
        subjectPlaceholder: "De quoi s'agit-il ?",
        message: "Message",
        messagePlaceholder: "Parlez-moi de votre projet ou du poste",
        sendMessage: "Envoyer le message",
        sending: "Envoi…",
        success: "Merci ! Votre message a bien été envoyé. Je réponds sous 24 heures.",
        error: "Une erreur est survenue. Réessayez ou écrivez-moi directement par e-mail."
      },
      footer: {
        built: "Conçu avec soin à Tunis."
      },
      projects: {
        taktak: {
          category: "Plateforme de livraison multi-secteurs",
          description:
            "Une plateforme de livraison multi-secteurs couvrant commandes, suivi des coursiers, paiements et support sur cinq espaces de travail.",
          highlights: [
            "Front end Angular 17 avec modules lazy-loaded et trois types de guards.",
            "API Spring Boot 3.5 / Java 21 sur 11 domaines métier.",
            "Suivi temps réel, KYC OCR, paiements Stripe et chatbot de support IA.",
            "CI/CD avec Docker, SonarQube, Nexus et HashiCorp Vault."
          ]
        },
        "cv-studio": {
          category: "Moteur de conversion de CV par IA",
          description:
            "Une application interne qui convertit des CV PDF, DOCX ou texte vers le template officiel Beehive en PDF, Word et HTML.",
          highlights: [
            "Microservice d'extraction Python/FastAPI avec OCR et validation Pydantic.",
            "Pipeline hybride combinant règles, modèle ML en shadow et agent de supervision Gemini.",
            "Anonymisation, historique de versions et recherche full-text PostgreSQL.",
            "Six mécanismes de sécurité et un design system complet."
          ]
        },
        "beekids-web": {
          category: "Éducation & streaming live",
          description:
            "Une plateforme éducative avec cours en direct, design system et API sécurisée, pensée pour le web et le mobile.",
          highlights: [
            "Front end Angular 17 / NgRx couvrant cinq modules.",
            "API Spring Boot sécurisée avec JWT, Spring Security et PostgreSQL.",
            "Streaming LiveKit WebRTC avec salles, permissions et tokens d'accès.",
            "Quatre services conteneurisés déployés avec Docker et GitLab CI."
          ]
        },
        "beekids-mobile": {
          category: "Application d'apprentissage social",
          description:
            "Une application Flutter d'apprentissage social pour Android et iOS avec messagerie temps réel, streaming live et paiements en ligne.",
          highlights: [
            "Architecture MVVM, des maquettes Figma à la publication en store.",
            "Streaming vidéo LiveKit et paiements in-app.",
            "Fonctionnalités temps réel Firebase et notifications push.",
            "Builds APK/AAB automatisés avec GitLab CI et Jenkins."
          ]
        },
        "beehive-lodge": {
          category: "Immobilier & réservation",
          description:
            "Une application Flutter de réservation pour locataires et propriétaires, publiée sur Google Play avec messagerie temps réel.",
          highlights: [
            "Recherche de biens, parcours de réservation et tableaux de bord propriétaires.",
            "Chat temps réel entre locataires et propriétaires.",
            "Backend Firebase avec cache adapté au mode hors ligne.",
            "Publiée sur Google Play avec un pipeline de release complet."
          ]
        },
        stockhive: {
          category: "Alertes de stock & d'actifs",
          description:
            "Une application Flutter qui informe les équipes des niveaux de stock et des mouvements d'actifs avec des alertes temps réel.",
          highlights: [
            "Alertes WebSocket temps réel sur les stocks et les actifs.",
            "Architecture MVVM propre avec persistance hors ligne.",
            "Backend Docker et builds automatisés.",
            "Tableaux de bord pensés pour un usage quotidien rapide."
          ]
        },
        dsms: {
          category: "Plateforme de gestion scolaire",
          description:
            "Une plateforme Angular qui centralise la gestion scolaire pour les administrateurs, enseignants et familles.",
          highlights: [
            "Interfaces Angular / NgRx pour trois rôles utilisateurs.",
            "Lazy loading et cache pour des pages plus rapides.",
            "Composants testés unitairement avec Jasmine.",
            "Design system responsive et parcours accessibles."
          ]
        },
        "find-me": {
          category: "Plateforme de recrutement IA",
          description:
            "Une plateforme de recrutement qui aide candidats et recruteurs à matcher plus vite grâce à un modèle IA de vérification de CV.",
          highlights: [
            "Front end Angular pour candidats et recruteurs.",
            "Vérification et matching de CV par IA.",
            "API sécurisées et accès basé sur les rôles.",
            "Optimisation des performances avec lazy loading et cache."
          ]
        },
        "beekids-design": {
          category: "UI produit & admin",
          description:
            "Le design system et l'interface admin Beekids, couvrant écrans produit, composants et documentation.",
          highlights: [
            "Design system Figma avec composants et tokens réutilisables.",
            "Dashboards admin pour la gestion de contenu et des utilisateurs.",
            "Mises en page accessibles et responsives prêtes pour le handoff.",
            "Langage visuel cohérent sur web et mobile."
          ]
        },
        "beehive-lodge-ui": {
          category: "Expérience de réservation mobile",
          description:
            "L'expérience de réservation mobile complète de Beehive Lodge, des wireframes au prototype haute fidélité cliquable.",
          highlights: [
            "Parcours utilisateurs pour recherche, réservation et messagerie.",
            "Écrans haute fidélité et prototype interactif.",
            "Bibliothèque de composants réutilisables pour l'équipe Flutter.",
            "Design visuel mobile-first et accessible."
          ]
        },
        "beekids-mobile-ui": {
          category: "Feed, chat & onboarding",
          description:
            "L'UI mobile de Beekids : onboarding, feed social, chat et cours en direct.",
          highlights: [
            "Parcours d'onboarding et d'authentification.",
            "Écrans de feed social et de chat temps réel.",
            "Interfaces de cours en direct et de paiement.",
            "Documentation de handoff pour les développeurs Flutter."
          ]
        },
        "beekids-site": {
          category: "Site vitrine WordPress"
        }
      }
    },
    de: {
      meta: {
        title: "Makram Ben Rhouma — Full-Stack- & DevOps-Entwickler",
        description:
          "Portfolio von Makram Ben Rhouma, Full-Stack- & DevOps-Entwickler. Über 3 Jahre Erfahrung in der Entwicklung skalierbarer Web-, Mobile- und KI-Produkte mit Angular, React, Spring Boot, Flutter, Python und Docker."
      },
      title: "Full-Stack- & DevOps-Entwickler",
      availability: "Offen für Stellen · Deutschland",
      changeLanguage: "Sprache ändern",
      languages: "Sprachen",
      showContacts: "Kontakte anzeigen",
      hideContacts: "Kontakte ausblenden",
      email: "E-Mail",
      phone: "Telefon",
      location: "Standort",
      nav: {
        about: "Über mich",
        resume: "Lebenslauf",
        portfolio: "Portfolio",
        blog: "Blog",
        contact: "Kontakt"
      },
      actions: {
        viewWork: "Meine Arbeiten",
        letsTalk: "Sprechen wir",
        viewCase: "Projekt ansehen",
        visitSite: "Website besuchen",
        visitProject: "Projekt besuchen",
        readMore: "Weiterlesen",
        share: "Artikel teilen",
        backToBlog: "Zurück zum Blog",
        backToTop: "Nach oben"
      },
      about: {
        greeting: "Hallo, ich bin",
        eyebrow: "Hallo, ich bin Makram",
        title: "Über mich",
        subtitle:
          "Full-Stack- & DevOps-Entwickler mit über 3 Jahren Erfahrung in der Lieferung von Web-, Mobile- und KI-Produkten.",
        heroTitle: "Ich entwickle skalierbare Web-, Mobile- und KI-Produkte – von der Idee bis zur Produktion.",
        lead:
          "Ich verwandle komplexe Anforderungen in schnelle, sichere und nutzerzentrierte Produkte. Von Angular- und React-Oberflächen über Spring-Boot-APIs, Flutter-Apps und KI-Pipelines bis hin zu containerisierten Deployments begleite ich den gesamten Lebenszyklus.",
        rolesLabel: "Aktuell tätig als",
        testimonialsTitle: "Referenzen",
        clientsTitle: "Vertraut von",
        stats: {
          years: "Jahre Erfahrung",
          projects: "Gelieferte Projekte",
          apps: "Veröffentlichte Apps",
          certs: "Zertifizierungen"
        }
      },
      services: {
        eyebrow: "Was ich mache",
        title: "Vier Stärken, ein Profil",
        subtitle:
          "Ein Profil für den gesamten Produktlebenszyklus – vom Designsystem bis zur Produktion.",
        items: {
          web: {
            title: "Full-Stack-Engineering",
            text:
              "Angular, React, Spring Boot, Node.js und Python/FastAPI – sichere APIs, saubere Architektur und responsive Oberflächen."
          },
          mobile: {
            title: "Mobile-Entwicklung",
            text:
              "Flutter-Apps mit MVVM, Firebase, Echtzeitfunktionen und Store-Releases für Android und iOS."
          },
          ai: {
            title: "KI & Automatisierung",
            text:
              "Machine Learning, OCR, Dokumentenextraktion und Gemini-Agenten, die echte Workflows automatisieren."
          },
          devops: {
            title: "DevOps & Cloud",
            text:
              "Docker, Kubernetes, CI/CD, SonarQube, Nexus und HashiCorp Vault für zuverlässige, sichere Lieferung."
          }
        }
      },
      impact: {
        eyebrow: "Ausgewählte Wirkung",
        title: "Ergebnisse, nicht nur Features",
        items: {
          delivered: {
            title: "Über 10 Projekte geliefert",
            text: "Web-, Mobile- und interne Apps – von UI/UX bis zur Produktion."
          },
          apps: {
            title: "3 veröffentlichte Apps",
            text: "Android- und iOS-Releases, darunter Beehive Lodge bei Google Play."
          },
          stream: {
            title: "Live-Streaming in Produktion",
            text: "Selbst gehostetes LiveKit mit TURN, TLS und Nginx in Produktion."
          },
          ai: {
            title: "KI-Lebenslauf-Engine",
            text: "Hybride Pipeline aus Regeln + ML + Gemini-Agent in 3 Monaten geliefert."
          }
        }
      },
      testimonials: {
        eyebrow: "Freundliche Worte",
        roles: {
          productOwner: "Product Owner",
          director: "Geschäftsführer",
          designLead: "UI/UX-Teamleitung",
          devops: "DevOps-Engineer"
        }
      },
      resume: {
        eyebrow: "Mein Weg",
        title: "Lebenslauf",
        subtitle: "Über 3 Jahre Produktlieferung – von Figma bis zur Produktion.",
        experience: "Berufserfahrung",
        present: "Heute",
        education: "Ausbildung",
        certifications: "Zertifikate",
        viewCertificate: "Zertifikat ansehen",
        languagesTitle: "Sprachen",
        skillsEyebrow: "Werkzeugkasten",
        skillsTitle: "Kernkompetenzen",
        skillsSubtitle: "Ein praktischer Werkzeugkasten aus echten Projekten, nicht aus Tutorials.",
        languages: {
          native: "Muttersprache"
        }
      },
      portfolio: {
        eyebrow: "Ausgewählte Arbeiten",
        title: "Portfolio",
        subtitle: "Web, Mobile, KI und Produktdesign – gebaut, um echte Probleme zu lösen.",
        filterAll: "Alle",
        filterWeb: "Web",
        filterMobile: "Mobile",
        filterAi: "KI",
        filterDesign: "Design",
        stack: "Stack"
      },
      blog: {
        eyebrow: "Notizen & Lektionen",
        title: "Blog",
        subtitle: "Einblicke, Erfahrungen und Gedanken zur Entwicklung.",
        badges: {
          featured: "Empfohlen",
          trending: "Im Trend",
          new: "Neu",
          tips: "Tipps"
        },
        categories: {
          career: "Karriere",
          uiux: "UI/UX",
          mobile: "Mobile",
          jobtips: "Job-Tipps"
        }
      },
      contact: {
        eyebrow: "Sag Hallo",
        title: "Kontakt",
        subtitle: "Ein Projekt, eine Stelle oder eine Idee? Lass uns etwas Nützliches bauen.",
        availabilityLabel: "Verfügbarkeit",
        availabilityValue: "Offen für Stellen · Deutschland · Remote",
        formTitle: "Nachricht senden",
        formSubtitle: "Ich antworte in der Regel innerhalb von 24 Stunden.",
        fullName: "Vollständiger Name",
        fullNamePlaceholder: "Ihr Name",
        emailAddress: "E-Mail-Adresse",
        emailPlaceholder: "sie@beispiel.com",
        subject: "Betreff",
        subjectPlaceholder: "Worum geht es?",
        message: "Nachricht",
        messagePlaceholder: "Erzählen Sie mir von Ihrem Projekt oder der Stelle",
        sendMessage: "Nachricht senden",
        sending: "Wird gesendet…",
        success: "Danke! Ihre Nachricht wurde gesendet. Ich antworte innerhalb von 24 Stunden.",
        error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt."
      },
      footer: {
        built: "Mit Sorgfalt in Tunis gebaut."
      },
      projects: {
        taktak: {
          category: "Multisektor-Lieferplattform",
          description:
            "Eine Multisektor-Lieferplattform für Bestellungen, Kurierverfolgung, Zahlungen und Support in fünf Workspaces.",
          highlights: [
            "Angular-17-Frontend mit Lazy-Loading-Modulen und drei Guard-Typen.",
            "Spring Boot 3.5 / Java 21 API über 11 Geschäftsdomänen.",
            "Echtzeit-Tracking, OCR-KYC, Stripe-Zahlungen und KI-Support-Chatbot.",
            "CI/CD mit Docker, SonarQube, Nexus und HashiCorp Vault."
          ]
        },
        "cv-studio": {
          category: "KI-Lebenslauf-Konverter",
          description:
            "Eine interne Anwendung, die Lebensläufe aus PDF, DOCX oder Text in die offizielle Beehive-Vorlage als PDF, Word und HTML umwandelt.",
          highlights: [
            "Python/FastAPI-Extraktionsservice mit OCR und Pydantic-Validierung.",
            "Hybride Pipeline aus Regeln, Shadow-ML-Modell und Gemini-Aufsichtsagent.",
            "Anonymisierung, Versionshistorie und PostgreSQL-Volltextsuche.",
            "Sechs Sicherheitsmechanismen und ein vollständiges Designsystem."
          ]
        },
        "beekids-web": {
          category: "Bildung & Live-Streaming",
          description:
            "Eine Bildungsplattform mit Live-Unterricht, Designsystem und sicherer API für Web und Mobile.",
          highlights: [
            "Angular 17 / NgRx Frontend mit fünf Modulen.",
            "Gesicherte Spring-Boot-API mit JWT, Spring Security und PostgreSQL.",
            "LiveKit-WebRTC-Streaming mit Räumen, Berechtigungen und Zugriffstokens.",
            "Vier containerisierte Services mit Docker und GitLab CI."
          ]
        },
        "beekids-mobile": {
          category: "Soziale Lern-App",
          description:
            "Eine Flutter-Lern-App für Android und iOS mit Echtzeit-Messaging, Live-Streaming und Online-Zahlungen.",
          highlights: [
            "MVVM-Architektur von Figma-Mockups bis zum Store-Release.",
            "LiveKit-Videostreaming und In-App-Zahlungen.",
            "Firebase-Echtzeitfunktionen und Push-Benachrichtigungen.",
            "Automatisierte APK/AAB-Builds mit GitLab CI und Jenkins."
          ]
        },
        "beehive-lodge": {
          category: "Immobilien & Buchung",
          description:
            "Eine Flutter-Buchungs-App für Mieter und Eigentümer, veröffentlicht bei Google Play mit Echtzeit-Messaging.",
          highlights: [
            "Immobiliensuche, Buchungsabläufe und Eigentümer-Dashboards.",
            "Echtzeit-Chat zwischen Mietern und Eigentümern.",
            "Firebase-Backend mit offlinefreundlichem Caching.",
            "Bei Google Play mit vollständiger Release-Pipeline veröffentlicht."
          ]
        },
        stockhive: {
          category: "Bestands- & Asset-Alarme",
          description:
            "Eine Flutter-App, die Teams über Bestände und Asset-Bewegungen mit Echtzeit-Alarmen informiert.",
          highlights: [
            "Echtzeit-WebSocket-Alarme für Bestands- und Asset-Änderungen.",
            "Klare MVVM-Architektur mit Offline-Persistenz.",
            "Docker-basiertes Backend und automatisierte Builds.",
            "Dashboards für den schnellen täglichen Einsatz."
          ]
        },
        dsms: {
          category: "Schulverwaltungsplattform",
          description:
            "Eine Angular-Plattform, die die Schulverwaltung für Administratoren, Lehrkräfte und Familien zentralisiert.",
          highlights: [
            "Angular-/NgRx-Oberflächen für drei Nutzerrollen.",
            "Lazy Loading und Caching für schnellere Seiten.",
            "Unit-getestete Komponenten mit Jasmine.",
            "Responsives Designsystem und barrierefreie Abläufe."
          ]
        },
        "find-me": {
          category: "KI-Recruiting-Plattform",
          description:
            "Eine Recruiting-Plattform, die Kandidaten und Recruiter dank eines integrierten KI-Modells zur Lebenslaufprüfung schneller zusammenbringt.",
          highlights: [
            "Angular-Frontend für Kandidaten und Recruiter.",
            "KI-gestützte Lebenslaufprüfung und Matching.",
            "Sichere APIs und rollenbasierter Zugriff.",
            "Performance-Optimierung mit Lazy Loading und Caching."
          ]
        },
        "beekids-design": {
          category: "Produkt- & Admin-UI",
          description:
            "Das Beekids-Designsystem und die Admin-Oberfläche mit Produktscreens, Komponenten und Dokumentation.",
          highlights: [
            "Figma-Designsystem mit wiederverwendbaren Komponenten und Tokens.",
            "Admin-Dashboards für Inhalts- und Nutzerverwaltung.",
            "Barrierefreie, responsive Layouts für den Developer-Handoff.",
            "Konsistente visuelle Sprache für Web und Mobile."
          ]
        },
        "beehive-lodge-ui": {
          category: "Mobile Buchungserfahrung",
          description:
            "Die komplette mobile Buchungserfahrung für Beehive Lodge – von Wireframes bis zum klickbaren High-Fidelity-Prototyp.",
          highlights: [
            "User Flows für Suche, Buchung und Messaging.",
            "High-Fidelity-Screens und interaktiver Prototyp.",
            "Wiederverwendbare Komponentenbibliothek für das Flutter-Team.",
            "Barrierefreies Mobile-First-Design."
          ]
        },
        "beekids-mobile-ui": {
          category: "Feed, Chat & Onboarding",
          description:
            "Die Mobile-UI für Beekids: Onboarding, sozialer Feed, Chat und Live-Unterricht.",
          highlights: [
            "Onboarding- und Authentifizierungsabläufe.",
            "Screens für sozialen Feed und Echtzeit-Chat.",
            "Oberflächen für Live-Unterricht und Zahlungen.",
            "Handoff-Dokumentation für Flutter-Entwickler."
          ]
        },
        "beekids-site": {
          category: "WordPress-Showcase-Website"
        }
      }
    }
  };

  var currentLanguage = DEFAULT_LANG;

  function isValid(lang) {
    return SUPPORTED.indexOf(lang) !== -1;
  }

  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function storeLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* storage can be unavailable in private mode */
    }
  }

  function detectLanguage() {
    var stored = readStored();
    if (stored && isValid(stored)) return stored;

    var browser = (navigator.language || navigator.userLanguage || "").toLowerCase();
    var primary = browser.split("-")[0];
    return isValid(primary) ? primary : DEFAULT_LANG;
  }

  function lookup(lang, key) {
    var parts = key.split(".");
    var node = TRANSLATIONS[lang];

    for (var i = 0; i < parts.length; i += 1) {
      if (node === null || typeof node !== "object") return undefined;
      node = node[parts[i]];
    }

    return node;
  }

  function getValue(key, lang) {
    lang = lang || currentLanguage;
    var value = lookup(lang, key);

    if (value === undefined && lang !== DEFAULT_LANG) {
      value = lookup(DEFAULT_LANG, key);
    }

    return value;
  }

  function t(key, fallback) {
    var value = getValue(key);
    if (typeof value === "string") return value;
    return typeof fallback === "string" ? fallback : key;
  }

  function syncSidebarLabel() {
    var sidebar = document.querySelector("[data-sidebar]");
    if (!sidebar) return;

    var span = sidebar.querySelector("[data-sidebar-btn] span");
    if (!span) return;

    var isOpen = sidebar.classList.contains("active");
    span.setAttribute("data-i18n", isOpen ? "hideContacts" : "showContacts");
    span.textContent = t(isOpen ? "hideContacts" : "showContacts");
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
    document.title = t("meta.title");

    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var value = getValue(element.getAttribute("data-i18n"));
      if (typeof value === "string") element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      var value = getValue(element.getAttribute("data-i18n-placeholder"));
      if (typeof value === "string") element.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".current-lang").forEach(function (element) {
      element.textContent = lang.toUpperCase();
    });

    var toggle = document.getElementById("languageToggle");
    if (toggle) {
      toggle.setAttribute("aria-label", t("changeLanguage") + " (" + lang.toUpperCase() + ")");
    }
    var languageDropdown = document.getElementById("languageDropdown");
    if (languageDropdown) {
      languageDropdown.setAttribute("aria-label", t("languages"));
    }

    syncSidebarLabel();
  }

  function setLanguage(lang, options) {
    options = options || {};
    if (!isValid(lang)) lang = DEFAULT_LANG;

    currentLanguage = lang;
    if (options.persist !== false) storeLanguage(lang);

    applyLanguage(lang);
    document.dispatchEvent(
      new CustomEvent("languagechange", { detail: { language: lang } })
    );

    return lang;
  }

  function initLanguageUI() {
    var toggle = document.getElementById("languageToggle");
    var dropdown = document.getElementById("languageDropdown");
    if (!toggle || !dropdown) return;

    function closeDropdown() {
      dropdown.classList.remove("active");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    }

    function openDropdown() {
      dropdown.classList.add("active");
      toggle.classList.add("active");
      toggle.setAttribute("aria-expanded", "true");
    }

    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      if (dropdown.classList.contains("active")) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    dropdown.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        setLanguage(button.getAttribute("data-lang"));
        closeDropdown();
        toggle.focus();
      });
    });

    document.addEventListener("click", function (event) {
      if (!dropdown.contains(event.target) && !toggle.contains(event.target)) {
        closeDropdown();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDropdown();
    });
  }

  currentLanguage = detectLanguage();
  applyLanguage(currentLanguage);
  initLanguageUI();

  window.i18n = {
    languages: { en: "English", fr: "Français", de: "Deutsch" },
    supported: SUPPORTED.slice(),
    t: t,
    getValue: getValue,
    getLanguage: function () {
      return currentLanguage;
    },
    setLanguage: setLanguage,
    apply: function () {
      applyLanguage(currentLanguage);
    },
    syncSidebarLabel: syncSidebarLabel
  };
})();
