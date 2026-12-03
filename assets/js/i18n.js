/**
 * i18n.js — Makram Ben Rhouma portfolio
 * FR default, EN/DE supported. Persists selection in localStorage.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "mbr-portfolio-lang";
  var DEFAULT_LANG = "fr";
  var SUPPORTED = ["fr", "en", "de"];

  var T = {
    fr: {
      meta: {
        title: "Makram Ben Rhouma — Développeur Full Stack, DevOps & IA",
        description: "Portfolio de Makram Ben Rhouma, développeur Full Stack, DevOps et IA. Plus de 3 ans d'expérience à concevoir et livrer des produits web, mobiles et IA, de la maquette à la production."
      },
      nav: { about: "À propos", experience: "Expérience", portfolio: "Portfolio", skills: "Compétences", blog: "Blog", contact: "Contact" },
      actions: {
        skipToContent: "Aller au contenu",
        downloadCv: "Télécharger mon CV",
        viewProjects: "Voir mes projets",
        letsTalk: "Discutons",
        viewCase: "Voir le cas",
        readArticle: "Lire l'article",
        backToTop: "Retour en haut",
        send: "Envoyer le message",
        sending: "Envoi en cours…",
        sent: "Message envoyé avec succès ! Je vous répondrai rapidement.",
        error: "Une erreur est survenue. Veuillez réessayer ou m'écrire directement par email."
      },
      hero: {
        eyebrow: "DÉVELOPPEUR FULL STACK · DEVOPS · IA",
        tagline: "Je conçois et livre des produits web, mobiles et IA, de l'idée à la production.",
        description: "Du design UI/UX aux API, des applications mobiles aux solutions d'intelligence artificielle et aux déploiements automatisés, je transforme les besoins complexes en produits performants, sécurisés et évolutifs.",
        status: "Ouvert aux opportunités · France / Allemagne / Europe"
      },
      stats: { years: "ans d'expérience", projects: "projets livrés", apps: "applications publiées" },
      about: {
        eyebrow: "À propos",
        title: "Quatre domaines, une vision produit",
        subtitle: "Je combine design, développement, intelligence artificielle et DevOps pour construire des produits complets, prêts pour la production.",
        cards: {
          fullstack: { title: "Full Stack Development", text: "Des interfaces modernes aux API robustes, je conçois des applications web performantes, maintenables et sécurisées." },
          mobile: { title: "Mobile Development", text: "Je crée des applications Flutter fluides pour Android et iOS, avec une attention particulière à l'expérience utilisateur et à la qualité." },
          ai: { title: "AI & Automation", text: "J'intègre l'IA là où elle crée une vraie valeur : extraction de documents, OCR, agents intelligents et automatisation de workflows." },
          devops: { title: "DevOps & Cloud", text: "J'automatise le build, les tests et le déploiement pour livrer des produits fiables, observables et sécurisés en production." }
        }
      },
      portfolio: {
        eyebrow: "Portfolio",
        title: "Projets sélectionnés",
        subtitle: "Des produits réels, du design à la production, avec un focus sur l'impact, la qualité et la scalabilité.",
        filters: { all: "Tous", web: "Web", mobile: "Mobile", ai: "IA", design: "UI/UX" }
      },
      projects: {
        taktak: {
          category: "Plateforme de livraison",
          card: "Plateforme multi-secteurs avec suivi temps réel, paiements, KYC OCR et assistant IA.",
          description: "Plateforme de livraison multisectorielle conçue pour connecter clients, livreurs, marchands et administrateurs dans un écosystème unifié.",
          role: "Développeur Full Stack & DevOps",
          highlights: ["5 espaces utilisateurs avec modules lazy-loaded et guards par rôle.", "API REST Spring Boot 3.5 / Java 21 couvrant 11 domaines métier.", "4 méthodes d'authentification : JWT, OTP, Google et Apple.", "Paiements Stripe et espèces, suivi temps réel, géolocalisation et ETA.", "Vérification KYC par OCR, notifications multicanales et chatbot IA.", "CI/CD avec Docker et HashiCorp Vault."],
          stack: ["Angular 17","Spring Boot 3.5","Java 21","PostgreSQL","Stripe","Docker","Vault"]
        },
        "cv-studio": {
          category: "Application IA",
          card: "Conversion intelligente de CV avec extraction, IA hybride, anonymisation et exports multi-formats.",
          description: "Application interne qui transforme des CV (PDF, DOCX, texte) en documents professionnels au format Beehive, grâce à un pipeline IA hybride.",
          role: "Designer & Développeur Full Stack",
          highlights: ["Conversion automatique en 3 formats : PDF, Word et HTML.", "Microservice FastAPI d'extraction avec OCR et validation Pydantic.", "Pipeline IA hybride : règles locales, modèle ML en shadow mode et agent Gemini.", "Anonymisation automatique, historique des versions et recherche plein texte PostgreSQL.", "Génération de documents avec Puppeteer et sécurisation avancée."],
          stack: ["React","Python","FastAPI","Gemini","Machine Learning","OCR","PostgreSQL","Puppeteer"]
        },
        "beekids-web": {
          category: "Plateforme éducative",
          card: "Plateforme éducative avec streaming live, paiements, messagerie temps réel et architecture sécurisée.",
          description: "Plateforme éducative web permettant aux enfants, parents et enseignants de collaborer via des cours en direct et des outils interactifs.",
          role: "Développeur Full Stack & UI/UX Designer",
          highlights: ["Front-end Angular 17 / NgRx couvrant 5 modules.", "API Spring Boot sécurisée avec JWT, Spring Security et PostgreSQL.", "Streaming vidéo LiveKit/WebRTC avec salles, permissions et tokens d'accès.", "Événements temps réel avec Kafka et WebSocket, paiements en ligne.", "4 services conteneurisés déployés avec Docker et GitLab CI."],
          stack: ["Angular 17","NgRx","Spring Boot","PostgreSQL","LiveKit","WebRTC","Kafka","Docker"]
        },
        "beekids-mobile": {
          category: "Application mobile",
          card: "Application Flutter pour l'apprentissage social avec streaming, chat et paiements.",
          description: "Application mobile cross-platform étendant l'écosystème Beekids avec streaming live, messagerie et paiements intégrés.",
          role: "Développeur Mobile Flutter & UI/UX Designer",
          highlights: ["Architecture MVVM, des maquettes Figma à la publication store.", "Streaming vidéo LiveKit et paiements in-app.", "Fonctionnalités temps réel Firebase et notifications push.", "Builds APK/AAB automatisés avec GitLab CI et Jenkins."],
          stack: ["Flutter","Dart","Firebase","LiveKit","MVVM"]
        },
        "beehive-lodge": {
          category: "Immobilier & réservation",
          card: "Application de réservation publiée sur Google Play avec messagerie temps réel.",
          description: "Application mobile de réservation immobilière connectant locataires et propriétaires, publiée sur Google Play.",
          role: "Développeur Mobile Flutter & UI/UX Designer",
          highlights: ["Recherche de biens, parcours de réservation et tableaux de bord propriétaires.", "Messagerie temps réel entre locataires et propriétaires.", "Backend Firebase avec cache adapté au mode hors ligne.", "Publiée sur Google Play avec pipeline de release complet."],
          stack: ["Flutter","Dart","Firebase","Google Play"]
        },
        stockhive: {
          category: "Gestion de stock",
          card: "Application de suivi de stock avec alertes WebSocket en temps réel.",
          description: "Application mobile de gestion de stock et d'actifs offrant une visibilité en temps réel aux équipes opérationnelles.",
          role: "Développeur Mobile Flutter",
          highlights: ["Alertes WebSocket temps réel pour les changements de stock et d'actifs.", "Architecture MVVM propre avec persistance hors ligne.", "Backend Docker et builds automatisés.", "Tableaux de bord conçus pour un usage quotidien rapide."],
          stack: ["Flutter","WebSocket","Docker","MVVM"]
        },
        "find-me": {
          category: "Recrutement IA",
          card: "Plateforme de recrutement avec vérification et matching de CV assistés par IA.",
          description: "Plateforme de recrutement qui aide candidats et recruteurs à matcher plus efficacement grâce à un modèle IA de vérification de CV.",
          role: "Développeur Front-end Angular & UI/UX Designer",
          highlights: ["Front-end Angular pour candidats et recruteurs.", "Vérification et matching de CV par IA intégrés.", "API sécurisées et accès basé sur les rôles.", "Optimisation des performances avec lazy loading et cache."],
          stack: ["Angular","Spring Boot","AI/ML","NgRx"]
        },
        dsms: {
          category: "Gestion scolaire",
          card: "Plateformes web de gestion scolaire et de formation avec interfaces Angular performantes.",
          description: "DSMS et Beehive Formation sont des plateformes web de gestion scolaire et e-learning développées pour centraliser l'administration, l'apprentissage et le suivi.",
          role: "Développeur Front-end Angular & UI/UX Designer",
          highlights: ["Interfaces Angular / NgRx pour 3 plateformes (DSMS, Find Me, Beehive Formation).", "Lazy loading, cache et tests unitaires Jasmine pour la performance.", "Parcours utilisateurs adaptés aux administrateurs, enseignants et apprenants.", "Composants réutilisables et design responsive."],
          stack: ["Angular","NgRx","TypeScript","Jasmine"]
        },
        "beekids-site": {
          category: "Site vitrine",
          card: "Site vitrine WordPress optimisé pour le SEO, la performance et la sécurité.",
          description: "Site vitrine WordPress pour Beekids, conçu pour présenter l'offre éducative avec une expérience claire et performante.",
          role: "Développeur WordPress & Web Designer",
          highlights: ["Thème et composants personnalisés avec Elementor.", "Optimisation SEO, performance et sécurité.", "Gestion SSL, sauvegardes et maintenance.", "Design responsive adapté aux familles et écoles."],
          stack: ["WordPress","PHP","Elementor","SEO"],
          link: "https://www.beekids.tn"
        },
        "beekids-design": {
          category: "Product & Admin UI",
          card: "Design system et interface admin pour la plateforme Beekids.",
          description: "Système de design et interface d'administration pour Beekids, garantissant cohérence visuelle et handoff efficace.",
          role: "UI/UX Designer",
          highlights: ["Design system Figma avec composants et tokens réutilisables.", "Dashboards admin pour la gestion de contenu et d'utilisateurs.", "Layouts accessibles et responsives prêts pour le handoff.", "Langage visuel cohérent sur web et mobile."],
          stack: ["Figma","Design System","UI/UX"]
        },
        "beehive-lodge-ui": {
          category: "Mobile Booking UI",
          card: "Expérience mobile de réservation, du wireframe au prototype haute fidélité.",
          description: "Conception complète de l'expérience mobile Beehive Lodge, de la recherche à la réservation.",
          role: "UI/UX Designer",
          highlights: ["Parcours utilisateurs pour recherche, réservation et messagerie.", "Écrans haute fidélité et prototype interactif.", "Bibliothèque de composants réutilisables pour l'équipe Flutter.", "Design mobile-first accessible."],
          stack: ["Figma","Prototype","Mobile UI"]
        },
        "beekids-mobile-ui": {
          category: "Mobile App UI",
          card: "Interfaces mobiles pour onboarding, feed social, chat et cours en direct.",
          description: "Conception UI mobile pour Beekids, couvrant l'onboarding, le feed social, le chat et les cours en direct.",
          role: "UI/UX Designer",
          highlights: ["Parcours d'onboarding et d'authentification.", "Écrans de feed social et chat temps réel.", "Interfaces de cours en direct et de paiement.", "Documentation de handoff pour les développeurs Flutter."],
          stack: ["Figma","Mobile UI","UI/UX"]
        }
      },
      experience: {
        eyebrow: "Expérience",
        title: "Parcours professionnel",
        subtitle: "Un parcours construit sur des produits réels, de la conception à la mise en production.",
        items: {
          dpc: { date: "2023 — Aujourd'hui", role: "Développeur Full Stack & UI/UX Designer", company: "Digital Power Consulting · Tunis", b1: "Conception, développement et déploiement d'applications web, mobiles et internes pour l'entreprise et ses clients.", b2: "Travail en équipe SCRUM sur des produits allant du design UI/UX à la mise en production." },
          taktak: { date: "2026 — Aujourd'hui", role: "Développeur Full Stack & DevOps", company: "TakTak — Plateforme de livraison multisectorielle", b1: "5 espaces utilisateurs, API REST couvrant 11 domaines métier, 4 méthodes d'authentification.", b2: "Paiements Stripe/espèces, suivi temps réel, géolocalisation/ETA, KYC OCR, notifications multicanales, chatbot IA.", b3: "CI/CD, Docker et HashiCorp Vault pour des déploiements sécurisés." },
          cvstudio: { date: "2026 · 3 mois", role: "Designer & Développeur Full Stack", company: "Beehive CV Studio — Application IA interne", b1: "Conversion automatique de CV en 3 formats (PDF, Word, HTML) avec extraction FastAPI/OCR.", b2: "Pipeline IA hybride : règles locales, ML, agent Gemini, anonymisation et historique des versions.", b3: "Recherche plein texte PostgreSQL, génération Puppeteer et sécurisation avancée." },
          flutter: { date: "Nov 2024 — 2025", role: "Développeur Mobile Flutter & UI/UX Designer", company: "Beekids · StockHive · Beehive Lodge", b1: "3 applications Android/iOS en MVVM, de la maquette Figma à la publication.", b2: "Beehive Lodge publiée sur Google Play, LiveKit/paiements dans Beekids Mobile, alertes WebSocket dans StockHive.", b3: "Automatisation des builds APK/AAB avec GitLab CI et Jenkins." },
          beekids: { date: "Juin 2024 — Nov 2024", role: "Développeur Full Stack & UI/UX Designer", company: "Beekids — Plateforme éducative avec streaming live", b1: "Front Angular 17/NgRx et API Spring Boot sécurisée (JWT, Spring Security, PostgreSQL) pour 5 modules.", b2: "Streaming vidéo LiveKit/WebRTC, communication temps réel Kafka/WebSocket, paiements en ligne.", b3: "Déploiement de 4 services conteneurisés avec Docker et GitLab CI." },
          dsms: { date: "Jan 2024 — Juil 2024", role: "Développeur Front-end Angular & UI/UX Designer", company: "DSMS · Find Me · Beehive Formation", b1: "Interfaces Angular/NgRx pour 3 plateformes : gestion scolaire, recrutement et e-learning.", b2: "Intégration d'un modèle IA de vérification de CV dans Find Me, lazy loading, cache et tests unitaires." },
          wordpress: { date: "Juin 2024 — Juin 2025", role: "Développeur WordPress & Web Designer", company: "Beekids · Beehive Enterprise · Construction · Digital", b1: "Conception et développement de 4 sites WordPress responsive avec thèmes et plugins personnalisés.", b2: "Optimisation SEO, performance, sécurité, SSL et sauvegardes." }
        }
      },
      skills: {
        eyebrow: "Compétences",
        title: "Stack technique",
        subtitle: "Un ensemble de technologies maîtrisées à travers des projets réels, du produit au déploiement.",
        groups: { frontend: "Front-end", backend: "Back-end", mobile: "Mobile", ai: "Intelligence artificielle", databases: "Bases de données", devops: "DevOps", architecture: "Architecture", testing: "Tests & outils", uiux: "UI/UX" },
        tags: { docExtraction: "Extraction de documents" }
      },
      education: { eyebrow: "Formation", title: "Formation & certifications", degree: "Brevet de Technicien Professionnel en informatique de gestion" },
      certs: { items: { security: "Software Security for Web Applications", devops: "Introduction to DevOps", cloud: "Introduction to Cloud Computing", angular: "Angular for Front End Engineers", agile: "Introduction to Agile Development and Scrum", ux: "Foundations of User Experience Design", vue: "Introduction to VueJS Framework", python: "Python, SQL, PHP" } },
      languages: { eyebrow: "Langues", title: "Communication", ar: { name: "Arabe", level: "Langue maternelle" }, fr: { name: "Français" }, en: { name: "Anglais" }, de: { name: "Allemand" } },
      blog: {
        eyebrow: "Blog",
        title: "Notes & perspectives",
        subtitle: "Réflexions sur le développement, le design et la carrière internationale.",
        categories: { career: "Carrière", uiux: "UI/UX", mobile: "Mobile" },
        posts: {
          germany: { title: "How I Plan to Move to Germany as a Developer", excerpt: "My preparation for job hunting and relocation to Germany as a Full Stack & DevOps developer from Tunisia — what worked, what I changed and what I would do differently." },
          figma: { title: "Figma vs Adobe XD: What I Actually Use", excerpt: "A real-world comparison between Figma and Adobe XD from my design workflow across mobile and web apps." },
          flutter: { title: "Flutter Performance Tips I Learned", excerpt: "What actually improved the performance of my Flutter apps such as Beekids Mobile and StockHive." },
          cv: { title: "Building a German-Style Developer Resume", excerpt: "What I learned after testing my CV on resume tools and applying to jobs in Germany as a polyvalent developer." }
        }
      },
      testimonials: {
        eyebrow: "Témoignages",
        title: "Ce qu'ils disent",
        roles: { productOwner: "Product Owner", director: "Directeur général", designLead: "Responsable UI/UX", devops: "Ingénieur DevOps" },
        items: {
          eya: { text: "\"Makram was a key asset in the development of the Beekids Mobile App. His ability to handle both Flutter development and UI/UX design helped us deliver a high-quality product within a short timeline.\"" },
          lassaad: { text: "\"I was impressed by Makram's fast learning curve and his capacity to adapt across various stacks: Angular, Spring Boot, Flutter, and even WordPress. He's a versatile developer with a strong sense of aesthetics.\"" },
          nada: { text: "\"Makram has an excellent design sensibility. He contributed beautiful and functional interfaces for Beehive Lodge and Find Me. His Figma work is clean, accessible and responsive-ready.\"" },
          aymen: { text: "\"I collaborated with Makram on several deployment tasks. He understands the importance of clean Git practices, responsive UI integration and testing workflows. A solid developer who cares about quality.\"" }
        }
      },
      contact: {
        eyebrow: "Contact",
        title: "Construisons quelque chose de grand ensemble.",
        subtitle: "Un projet, une opportunité ou une idée ? Je suis disponible pour en discuter.",
        labels: { email: "Email", phone: "Téléphone", location: "Localisation", availability: "Disponibilité" },
        availability: "Ouvert aux opportunités · France / Allemagne / Europe",
        form: { name: "Nom complet", namePh: "Votre nom", email: "Email", emailPh: "votre@email.com", subject: "Sujet", subjectPh: "Sujet de votre message", message: "Message", messagePh: "Décrivez votre projet ou votre besoin...", send: "Envoyer le message" }
      },
      footer: { rights: "Tous droits réservés." },
      modal: { role: "Rôle", stack: "Technologies", highlights: "Points clés" }
    },

    en: {
      meta: { title: "Makram Ben Rhouma — Full Stack, DevOps & AI Developer", description: "Portfolio of Makram Ben Rhouma, Full Stack, DevOps and AI Developer. 3+ years building web, mobile and AI products from design to production." },
      nav: { about: "About", experience: "Experience", portfolio: "Portfolio", skills: "Skills", blog: "Blog", contact: "Contact" },
      actions: { skipToContent: "Skip to content", downloadCv: "Download CV", viewProjects: "View my projects", letsTalk: "Let's talk", viewCase: "View case", readArticle: "Read article", backToTop: "Back to top", send: "Send message", sending: "Sending…", sent: "Message sent successfully! I'll get back to you soon.", error: "Something went wrong. Please try again or email me directly." },
      hero: { eyebrow: "FULL STACK · DEVOPS · AI DEVELOPER", tagline: "I design and deliver web, mobile and AI products, from idea to production.", description: "From UI/UX design to APIs, from mobile apps to AI solutions and automated deployments, I turn complex needs into performant, secure and scalable products.", status: "Open to opportunities · France / Germany / Europe" },
      stats: { years: "years of experience", projects: "projects delivered", apps: "apps published" },
      about: {
        eyebrow: "About", title: "Four domains, one product vision", subtitle: "I combine design, development, artificial intelligence and DevOps to build complete, production-ready products.",
        cards: {
          fullstack: { title: "Full Stack Development", text: "From modern interfaces to robust APIs, I build performant, maintainable and secure web applications." },
          mobile: { title: "Mobile Development", text: "I craft smooth Flutter apps for Android and iOS, with strong focus on UX and quality." },
          ai: { title: "AI & Automation", text: "I integrate AI where it creates real value: document extraction, OCR, intelligent agents and workflow automation." },
          devops: { title: "DevOps & Cloud", text: "I automate build, test and deployment to ship reliable, observable and secure products to production." }
        }
      },
      portfolio: { eyebrow: "Portfolio", title: "Selected projects", subtitle: "Real products, from design to production, focused on impact, quality and scalability.", filters: { all: "All", web: "Web", mobile: "Mobile", ai: "AI", design: "UI/UX" } },
      projects: {
        taktak: { category: "Delivery platform", card: "Multi-sector platform with real-time tracking, payments, OCR KYC and AI assistant.", description: "A multi-sector delivery platform connecting customers, couriers, merchants and admins in one unified ecosystem.", role: "Full Stack & DevOps Developer", highlights: ["5 user workspaces with lazy-loaded modules and role-based guards.", "Spring Boot 3.5 / Java 21 REST API covering 11 business domains.", "4 auth methods: JWT, OTP, Google and Apple.", "Stripe/cash payments, real-time tracking, geolocation and ETA.", "OCR KYC verification, multi-channel notifications and AI chatbot.", "CI/CD with Docker and HashiCorp Vault."], stack: ["Angular 17","Spring Boot 3.5","Java 21","PostgreSQL","Stripe","Docker","Vault"] },
        "cv-studio": { category: "AI application", card: "Intelligent CV conversion with extraction, hybrid AI, anonymization and multi-format export.", description: "An internal app that converts resumes (PDF, DOCX, text) into professional Beehive-format documents using a hybrid AI pipeline.", role: "Designer & Full Stack Developer", highlights: ["Automatic conversion to 3 formats: PDF, Word and HTML.", "FastAPI extraction microservice with OCR and Pydantic validation.", "Hybrid AI pipeline: local rules, shadow-mode ML model and Gemini agent.", "Automatic anonymization, version history and PostgreSQL full-text search.", "Puppeteer document generation and advanced security."], stack: ["React","Python","FastAPI","Gemini","Machine Learning","OCR","PostgreSQL","Puppeteer"] },
        "beekids-web": { category: "Educational platform", card: "Educational platform with live streaming, payments, real-time messaging and secure architecture.", description: "A web educational platform enabling kids, parents and teachers to collaborate through live classes and interactive tools.", role: "Full Stack Developer & UI/UX Designer", highlights: ["Angular 17 / NgRx front end covering 5 modules.", "Secured Spring Boot API with JWT, Spring Security and PostgreSQL.", "LiveKit/WebRTC video streaming with rooms, permissions and access tokens.", "Real-time events with Kafka and WebSocket, online payments.", "4 containerized services deployed with Docker and GitLab CI."], stack: ["Angular 17","NgRx","Spring Boot","PostgreSQL","LiveKit","WebRTC","Kafka","Docker"] },
        "beekids-mobile": { category: "Mobile app", card: "Flutter social learning app with streaming, chat and payments.", description: "A cross-platform mobile app extending the Beekids ecosystem with live streaming, messaging and integrated payments.", role: "Flutter Mobile Developer & UI/UX Designer", highlights: ["MVVM architecture from Figma mockups to store release.", "LiveKit video streaming and in-app payments.", "Firebase real-time features and push notifications.", "Automated APK/AAB builds with GitLab CI and Jenkins."], stack: ["Flutter","Dart","Firebase","LiveKit","MVVM"] },
        "beehive-lodge": { category: "Real estate & booking", card: "Booking app published on Google Play with real-time messaging.", description: "A real-estate booking mobile app connecting tenants and owners, published on Google Play.", role: "Flutter Mobile Developer & UI/UX Designer", highlights: ["Property search, booking flows and owner dashboards.", "Real-time messaging between tenants and owners.", "Firebase backend with offline-friendly caching.", "Published on Google Play with a complete release pipeline."], stack: ["Flutter","Dart","Firebase","Google Play"] },
        stockhive: { category: "Stock management", card: "Stock tracking app with real-time WebSocket alerts.", description: "A mobile stock and asset management app providing real-time visibility to operations teams.", role: "Flutter Mobile Developer", highlights: ["Real-time WebSocket alerts for stock and asset changes.", "Clean MVVM architecture with offline persistence.", "Docker backend and automated builds.", "Dashboards designed for fast daily use."], stack: ["Flutter","WebSocket","Docker","MVVM"] },
        "find-me": { category: "AI recruitment", card: "Recruitment platform with AI-assisted CV verification and matching.", description: "A recruitment platform helping candidates and recruiters match faster with an embedded AI CV verification model.", role: "Angular Front-end Developer & UI/UX Designer", highlights: ["Angular front end for candidates and recruiters.", "Integrated AI CV verification and matching.", "Secure APIs and role-based access.", "Performance optimization with lazy loading and caching."], stack: ["Angular","Spring Boot","AI/ML","NgRx"] },
        dsms: { category: "School management", card: "Web platforms for school management and training with performant Angular interfaces.", description: "DSMS and Beehive Formation are web platforms for school management and e-learning, built to centralize administration, learning and tracking.", role: "Angular Front-end Developer & UI/UX Designer", highlights: ["Angular / NgRx interfaces for 3 platforms (DSMS, Find Me, Beehive Formation).", "Lazy loading, caching and Jasmine unit tests for performance.", "User flows adapted for admins, teachers and learners.", "Reusable components and responsive design."], stack: ["Angular","NgRx","TypeScript","Jasmine"] },
        "beekids-site": { category: "Showcase website", card: "WordPress showcase site optimized for SEO, performance and security.", description: "A WordPress showcase website for Beekids, designed to present the educational offering with a clear and performant experience.", role: "WordPress Developer & Web Designer", highlights: ["Custom theme and components with Elementor.", "SEO, performance and security optimization.", "SSL management, backups and maintenance.", "Responsive design adapted for families and schools."], stack: ["WordPress","PHP","Elementor","SEO"], link: "https://www.beekids.tn" },
        "beekids-design": { category: "Product & Admin UI", card: "Design system and admin interface for the Beekids platform.", description: "Design system and admin interface for Beekids, ensuring visual consistency and efficient handoff.", role: "UI/UX Designer", highlights: ["Figma design system with reusable components and tokens.", "Admin dashboards for content and user management.", "Accessible, responsive layouts ready for developer handoff.", "Consistent visual language across web and mobile."], stack: ["Figma","Design System","UI/UX"] },
        "beehive-lodge-ui": { category: "Mobile Booking UI", card: "Mobile booking experience, from wireframe to high-fidelity prototype.", description: "Complete mobile booking experience design for Beehive Lodge, from search to reservation.", role: "UI/UX Designer", highlights: ["User flows for search, booking and messaging.", "High-fidelity screens and interactive prototype.", "Reusable component library for the Flutter team.", "Accessible mobile-first design."], stack: ["Figma","Prototype","Mobile UI"] },
        "beekids-mobile-ui": { category: "Mobile App UI", card: "Mobile interfaces for onboarding, social feed, chat and live classes.", description: "Mobile UI design for Beekids, covering onboarding, social feed, chat and live classes.", role: "UI/UX Designer", highlights: ["Onboarding and authentication flows.", "Social feed and real-time chat screens.", "Live class and payment interfaces.", "Handoff documentation for Flutter developers."], stack: ["Figma","Mobile UI","UI/UX"] }
      },
      experience: {
        eyebrow: "Experience", title: "Professional journey", subtitle: "A career built on real products, from design to production.",
        items: {
          dpc: { date: "2023 — Present", role: "Full Stack Developer & UI/UX Designer", company: "Digital Power Consulting · Tunis", b1: "Design, development and deployment of web, mobile and internal applications for the company and its clients.", b2: "Work in a SCRUM team on products from UI/UX design to production." },
          taktak: { date: "2026 — Present", role: "Full Stack & DevOps Developer", company: "TakTak — Multi-sector delivery platform", b1: "5 user workspaces, REST API covering 11 business domains, 4 authentication methods.", b2: "Stripe/cash payments, real-time tracking, geolocation/ETA, OCR KYC, multi-channel notifications, AI chatbot.", b3: "CI/CD, Docker and HashiCorp Vault for secure deployments." },
          cvstudio: { date: "2026 · 3 months", role: "Designer & Full Stack Developer", company: "Beehive CV Studio — Internal AI application", b1: "Automatic CV conversion to 3 formats (PDF, Word, HTML) with FastAPI/OCR extraction.", b2: "Hybrid AI pipeline: local rules, ML, Gemini agent, anonymization and version history.", b3: "PostgreSQL full-text search, Puppeteer generation and advanced security." },
          flutter: { date: "Nov 2024 — 2025", role: "Flutter Mobile Developer & UI/UX Designer", company: "Beekids · StockHive · Beehive Lodge", b1: "3 Android/iOS apps in MVVM, from Figma mockup to publication.", b2: "Beehive Lodge published on Google Play, LiveKit/payments in Beekids Mobile, WebSocket alerts in StockHive.", b3: "Automated APK/AAB builds with GitLab CI and Jenkins." },
          beekids: { date: "Jun 2024 — Nov 2024", role: "Full Stack Developer & UI/UX Designer", company: "Beekids — Educational platform with live streaming", b1: "Angular 17/NgRx front end and secured Spring Boot API (JWT, Spring Security, PostgreSQL) for 5 modules.", b2: "LiveKit/WebRTC video streaming, Kafka/WebSocket real-time communication, online payments.", b3: "Deployment of 4 containerized services with Docker and GitLab CI." },
          dsms: { date: "Jan 2024 — Jul 2024", role: "Angular Front-end Developer & UI/UX Designer", company: "DSMS · Find Me · Beehive Formation", b1: "Angular/NgRx interfaces for 3 platforms: school management, recruitment and e-learning.", b2: "Integrated an AI CV verification model in Find Me, lazy loading, caching and unit tests." },
          wordpress: { date: "Jun 2024 — Jun 2025", role: "WordPress Developer & Web Designer", company: "Beekids · Beehive Enterprise · Construction · Digital", b1: "Design and development of 4 responsive WordPress sites with custom themes and plugins.", b2: "SEO, performance, security, SSL and backup optimization." }
        }
      },
      skills: { eyebrow: "Skills", title: "Technical stack", subtitle: "A set of technologies mastered through real projects, from product to deployment.", groups: { frontend: "Front-end", backend: "Back-end", mobile: "Mobile", ai: "Artificial Intelligence", databases: "Databases", devops: "DevOps", architecture: "Architecture", testing: "Testing & Tools", uiux: "UI/UX" }, tags: { docExtraction: "Document extraction" } },
      education: { eyebrow: "Education", title: "Education & certifications", degree: "Professional Technician Certificate in Business Computing" },
      certs: { items: { security: "Software Security for Web Applications", devops: "Introduction to DevOps", cloud: "Introduction to Cloud Computing", angular: "Angular for Front End Engineers", agile: "Introduction to Agile Development and Scrum", ux: "Foundations of User Experience Design", vue: "Introduction to VueJS Framework", python: "Python, SQL, PHP" } },
      languages: { eyebrow: "Languages", title: "Communication", ar: { name: "Arabic", level: "Native" }, fr: { name: "French" }, en: { name: "English" }, de: { name: "German" } },
      blog: { eyebrow: "Blog", title: "Notes & insights", subtitle: "Thoughts on development, design and international career.", categories: { career: "Career", uiux: "UI/UX", mobile: "Mobile" }, posts: { germany: { title: "How I Plan to Move to Germany as a Developer", excerpt: "My preparation for job hunting and relocation to Germany as a Full Stack & DevOps developer from Tunisia — what worked, what I changed and what I would do differently." }, figma: { title: "Figma vs Adobe XD: What I Actually Use", excerpt: "A real-world comparison between Figma and Adobe XD from my design workflow across mobile and web apps." }, flutter: { title: "Flutter Performance Tips I Learned", excerpt: "What actually improved the performance of my Flutter apps such as Beekids Mobile and StockHive." }, cv: { title: "Building a German-Style Developer Resume", excerpt: "What I learned after testing my CV on resume tools and applying to jobs in Germany as a polyvalent developer." } } },
      testimonials: { eyebrow: "Testimonials", title: "What they say", roles: { productOwner: "Product Owner", director: "General Director", designLead: "UI/UX Team Lead", devops: "DevOps Engineer" }, items: { eya: { text: "\"Makram was a key asset in the development of the Beekids Mobile App. His ability to handle both Flutter development and UI/UX design helped us deliver a high-quality product within a short timeline.\"" }, lassaad: { text: "\"I was impressed by Makram's fast learning curve and his capacity to adapt across various stacks: Angular, Spring Boot, Flutter, and even WordPress. He's a versatile developer with a strong sense of aesthetics.\"" }, nada: { text: "\"Makram has an excellent design sensibility. He contributed beautiful and functional interfaces for Beehive Lodge and Find Me. His Figma work is clean, accessible and responsive-ready.\"" }, aymen: { text: "\"I collaborated with Makram on several deployment tasks. He understands the importance of clean Git practices, responsive UI integration and testing workflows. A solid developer who cares about quality.\"" } } },
      contact: { eyebrow: "Contact", title: "Let's build something great together.", subtitle: "A project, an opportunity or an idea? I'm available to discuss it.", labels: { email: "Email", phone: "Phone", location: "Location", availability: "Availability" }, availability: "Open to opportunities · France / Germany / Europe", form: { name: "Full name", namePh: "Your name", email: "Email", emailPh: "your@email.com", subject: "Subject", subjectPh: "What is this about?", message: "Message", messagePh: "Tell me about your project or need...", send: "Send message" } },
      footer: { rights: "All rights reserved." },
      modal: { role: "Role", stack: "Technologies", highlights: "Key highlights" }
    },

    de: {
      meta: { title: "Makram Ben Rhouma — Full-Stack-, DevOps- & KI-Entwickler", description: "Portfolio von Makram Ben Rhouma, Full-Stack-, DevOps- und KI-Entwickler. Über 3 Jahre Erfahrung in der Entwicklung von Web-, Mobile- und KI-Produkten von Design bis Produktion." },
      nav: { about: "Über mich", experience: "Erfahrung", portfolio: "Portfolio", skills: "Kompetenzen", blog: "Blog", contact: "Kontakt" },
      actions: { skipToContent: "Zum Inhalt springen", downloadCv: "Lebenslauf herunterladen", viewProjects: "Projekte ansehen", letsTalk: "Lass uns sprechen", viewCase: "Fallstudie ansehen", readArticle: "Artikel lesen", backToTop: "Nach oben", send: "Nachricht senden", sending: "Wird gesendet…", sent: "Nachricht erfolgreich gesendet! Ich melde mich bald bei Ihnen.", error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt." },
      hero: { eyebrow: "FULL-STACK · DEVOPS · KI-ENTWICKLER", tagline: "Ich konzipiere und liefere Web-, Mobile- und KI-Produkte – von der Idee bis zur Produktion.", description: "Vom UI/UX-Design bis zu APIs, von Mobile-Apps bis zu KI-Lösungen und automatisierten Deployments verwandle ich komplexe Anforderungen in leistungsstarke, sichere und skalierbare Produkte.", status: "Offen für Möglichkeiten · Frankreich / Deutschland / Europa" },
      stats: { years: "Jahre Erfahrung", projects: "Projekte geliefert", apps: "veröffentlichte Apps" },
      about: {
        eyebrow: "Über mich", title: "Vier Bereiche, eine Produktvision", subtitle: "Ich kombiniere Design, Entwicklung, künstliche Intelligenz und DevOps, um vollständige, produktionsreife Produkte zu bauen.",
        cards: {
          fullstack: { title: "Full-Stack-Entwicklung", text: "Von modernen Oberflächen bis zu robusten APIs entwickle ich leistungsstarke, wartbare und sichere Webanwendungen." },
          mobile: { title: "Mobile Entwicklung", text: "Ich entwickle flüssige Flutter-Apps für Android und iOS mit starkem Fokus auf UX und Qualität." },
          ai: { title: "KI & Automatisierung", text: "Ich integriere KI dort, wo sie echten Mehrwert schafft: Dokumentenextraktion, OCR, intelligente Agenten und Workflow-Automatisierung." },
          devops: { title: "DevOps & Cloud", text: "Ich automatisiere Build, Tests und Deployment, um zuverlässige, beobachtbare und sichere Produkte in Produktion zu liefern." }
        }
      },
      portfolio: { eyebrow: "Portfolio", title: "Ausgewählte Projekte", subtitle: "Reale Produkte, von Design bis Produktion, mit Fokus auf Wirkung, Qualität und Skalierbarkeit.", filters: { all: "Alle", web: "Web", mobile: "Mobile", ai: "KI", design: "UI/UX" } },
      projects: {
        taktak: { category: "Lieferplattform", card: "Multisektor-Plattform mit Echtzeit-Tracking, Zahlungen, OCR-KYC und KI-Assistent.", description: "Eine Multisektor-Lieferplattform, die Kunden, Kuriere, Händler und Admins in einem Ökosystem verbindet.", role: "Full-Stack- & DevOps-Entwickler", highlights: ["5 Benutzer-Workspaces mit Lazy-Loading-Modulen und rollenbasierten Guards.", "Spring Boot 3.5 / Java 21 REST-API über 11 Geschäftsdomänen.", "4 Authentifizierungsmethoden: JWT, OTP, Google und Apple.", "Stripe/Bar-Zahlungen, Echtzeit-Tracking, Geolokalisierung und ETA.", "OCR-KYC-Verifizierung, Multi-Channel-Benachrichtigungen und KI-Chatbot.", "CI/CD mit Docker und HashiCorp Vault."], stack: ["Angular 17","Spring Boot 3.5","Java 21","PostgreSQL","Stripe","Docker","Vault"] },
        "cv-studio": { category: "KI-Anwendung", card: "Intelligente CV-Konvertierung mit Extraktion, hybrider KI, Anonymisierung und Multi-Format-Export.", description: "Eine interne App, die Lebensläufe (PDF, DOCX, Text) mithilfe einer hybriden KI-Pipeline in professionelle Beehive-Dokumente umwandelt.", role: "Designer & Full-Stack-Entwickler", highlights: ["Automatische Konvertierung in 3 Formate: PDF, Word und HTML.", "FastAPI-Extraktions-Microservice mit OCR und Pydantic-Validierung.", "Hybride KI-Pipeline: lokale Regeln, Shadow-Mode-ML-Modell und Gemini-Agent.", "Automatische Anonymisierung, Versionshistorie und PostgreSQL-Volltextsuche.", "Puppeteer-Dokumentenerstellung und erweiterte Sicherheit."], stack: ["React","Python","FastAPI","Gemini","Machine Learning","OCR","PostgreSQL","Puppeteer"] },
        "beekids-web": { category: "Bildungsplattform", card: "Bildungsplattform mit Live-Streaming, Zahlungen, Echtzeit-Messaging und sicherer Architektur.", description: "Eine Web-Bildungsplattform, die Kindern, Eltern und Lehrern durch Live-Kurse und interaktive Tools die Zusammenarbeit ermöglicht.", role: "Full-Stack-Entwickler & UI/UX-Designer", highlights: ["Angular 17 / NgRx Frontend mit 5 Modulen.", "Gesicherte Spring-Boot-API mit JWT, Spring Security und PostgreSQL.", "LiveKit/WebRTC-Video-Streaming mit Räumen, Berechtigungen und Zugriffstokens.", "Echtzeit-Events mit Kafka und WebSocket, Online-Zahlungen.", "4 containerisierte Services mit Docker und GitLab CI bereitgestellt."], stack: ["Angular 17","NgRx","Spring Boot","PostgreSQL","LiveKit","WebRTC","Kafka","Docker"] },
        "beekids-mobile": { category: "Mobile App", card: "Flutter-Lern-App mit Streaming, Chat und Zahlungen.", description: "Eine plattformübergreifende Mobile-App, die das Beekids-Ökosystem um Live-Streaming, Messaging und integrierte Zahlungen erweitert.", role: "Flutter-Mobile-Entwickler & UI/UX-Designer", highlights: ["MVVM-Architektur von Figma-Mockups bis zum Store-Release.", "LiveKit-Videostreaming und In-App-Zahlungen.", "Firebase-Echtzeitfunktionen und Push-Benachrichtigungen.", "Automatisierte APK/AAB-Builds mit GitLab CI und Jenkins."], stack: ["Flutter","Dart","Firebase","LiveKit","MVVM"] },
        "beehive-lodge": { category: "Immobilien & Buchung", card: "Buchungs-App auf Google Play veröffentlicht mit Echtzeit-Messaging.", description: "Eine Immobilien-Buchungs-App, die Mieter und Eigentümer verbindet, veröffentlicht auf Google Play.", role: "Flutter-Mobile-Entwickler & UI/UX-Designer", highlights: ["Immobiliensuche, Buchungsabläufe und Eigentümer-Dashboards.", "Echtzeit-Messaging zwischen Mietern und Eigentümern.", "Firebase-Backend mit offlinefreundlichem Caching.", "Auf Google Play mit vollständiger Release-Pipeline veröffentlicht."], stack: ["Flutter","Dart","Firebase","Google Play"] },
        stockhive: { category: "Bestandsmanagement", card: "Bestands-App mit Echtzeit-WebSocket-Alarmen.", description: "Eine mobile Bestands- und Asset-Management-App, die Operationsteams Echtzeit-Sichtbarkeit bietet.", role: "Flutter-Mobile-Entwickler", highlights: ["Echtzeit-WebSocket-Alarme für Bestands- und Asset-Änderungen.", "Saubere MVVM-Architektur mit Offline-Persistenz.", "Docker-Backend und automatisierte Builds.", "Dashboards für den schnellen täglichen Einsatz."], stack: ["Flutter","WebSocket","Docker","MVVM"] },
        "find-me": { category: "KI-Recruiting", card: "Recruiting-Plattform mit KI-gestützter CV-Prüfung und Matching.", description: "Eine Recruiting-Plattform, die Kandidaten und Recruiter durch ein eingebettetes KI-CV-Prüfmodell schneller zusammenbringt.", role: "Angular-Frontend-Entwickler & UI/UX-Designer", highlights: ["Angular-Frontend für Kandidaten und Recruiter.", "Integrierte KI-CV-Prüfung und Matching.", "Sichere APIs und rollenbasierter Zugriff.", "Performance-Optimierung mit Lazy Loading und Caching."], stack: ["Angular","Spring Boot","AI/ML","NgRx"] },
        dsms: { category: "Schulverwaltung", card: "Webplattformen für Schulverwaltung und Training mit performanten Angular-Oberflächen.", description: "DSMS und Beehive Formation sind Webplattformen für Schulverwaltung und E-Learning, entwickelt zur Zentralisierung von Verwaltung, Lernen und Nachverfolgung.", role: "Angular-Frontend-Entwickler & UI/UX-Designer", highlights: ["Angular / NgRx-Oberflächen für 3 Plattformen (DSMS, Find Me, Beehive Formation).", "Lazy Loading, Caching und Jasmine-Unit-Tests für Performance.", "Nutzerabläufe für Admins, Lehrkräfte und Lernende.", "Wiederverwendbare Komponenten und responsives Design."], stack: ["Angular","NgRx","TypeScript","Jasmine"] },
        "beekids-site": { category: "Showcase-Website", card: "WordPress-Showcase-Website, optimiert für SEO, Performance und Sicherheit.", description: "Eine WordPress-Showcase-Website für Beekids, gestaltet um das Bildungsangebot klar und performant zu präsentieren.", role: "WordPress-Entwickler & Webdesigner", highlights: ["Custom Theme und Komponenten mit Elementor.", "SEO-, Performance- und Sicherheitsoptimierung.", "SSL-Verwaltung, Backups und Wartung.", "Responsives Design für Familien und Schulen."], stack: ["WordPress","PHP","Elementor","SEO"], link: "https://www.beekids.tn" },
        "beekids-design": { category: "Product & Admin UI", card: "Designsystem und Admin-Oberfläche für die Beekids-Plattform.", description: "Designsystem und Admin-Oberfläche für Beekids, für visuelle Konsistenz und effizienten Handoff.", role: "UI/UX-Designer", highlights: ["Figma-Designsystem mit wiederverwendbaren Komponenten und Tokens.", "Admin-Dashboards für Content- und Nutzerverwaltung.", "Barrierefreie, responsive Layouts bereit für Developer-Handoff.", "Konsistente visuelle Sprache über Web und Mobile."], stack: ["Figma","Design System","UI/UX"] },
        "beehive-lodge-ui": { category: "Mobile Booking UI", card: "Mobile Buchungserfahrung, vom Wireframe zum High-Fidelity-Prototyp.", description: "Vollständiges mobiles Buchungserlebnis-Design für Beehive Lodge, von der Suche bis zur Reservierung.", role: "UI/UX-Designer", highlights: ["User Flows für Suche, Buchung und Messaging.", "High-Fidelity-Screens und interaktiver Prototyp.", "Wiederverwendbare Komponentenbibliothek für das Flutter-Team.", "Barrierefreies Mobile-First-Design."], stack: ["Figma","Prototype","Mobile UI"] },
        "beekids-mobile-ui": { category: "Mobile App UI", card: "Mobile Oberflächen für Onboarding, Social Feed, Chat und Live-Kurse.", description: "Mobile UI-Design für Beekids, inklusive Onboarding, Social Feed, Chat und Live-Kurse.", role: "UI/UX-Designer", highlights: ["Onboarding- und Authentifizierungsabläufe.", "Screens für Social Feed und Echtzeit-Chat.", "Oberflächen für Live-Kurse und Zahlungen.", "Handoff-Dokumentation für Flutter-Entwickler."], stack: ["Figma","Mobile UI","UI/UX"] }
      },
      experience: {
        eyebrow: "Erfahrung", title: "Beruflicher Werdegang", subtitle: "Ein Werdegang aufgebaut auf realen Produkten, von Design bis Produktion.",
        items: {
          dpc: { date: "2023 — Heute", role: "Full-Stack-Entwickler & UI/UX-Designer", company: "Digital Power Consulting · Tunis", b1: "Konzeption, Entwicklung und Deployment von Web-, Mobile- und internen Anwendungen für das Unternehmen und seine Kunden.", b2: "Arbeit im SCRUM-Team an Produkten vom UI/UX-Design bis zur Produktion." },
          taktak: { date: "2026 — Heute", role: "Full-Stack- & DevOps-Entwickler", company: "TakTak — Multisektor-Lieferplattform", b1: "5 Benutzer-Workspaces, REST-API über 11 Geschäftsdomänen, 4 Authentifizierungsmethoden.", b2: "Stripe/Bar-Zahlungen, Echtzeit-Tracking, Geolokalisierung/ETA, OCR-KYC, Multi-Channel-Benachrichtigungen, KI-Chatbot.", b3: "CI/CD, Docker und HashiCorp Vault für sichere Deployments." },
          cvstudio: { date: "2026 · 3 Monate", role: "Designer & Full-Stack-Entwickler", company: "Beehive CV Studio — Interne KI-Anwendung", b1: "Automatische CV-Konvertierung in 3 Formate (PDF, Word, HTML) mit FastAPI/OCR-Extraktion.", b2: "Hybride KI-Pipeline: lokale Regeln, ML, Gemini-Agent, Anonymisierung und Versionshistorie.", b3: "PostgreSQL-Volltextsuche, Puppeteer-Generierung und erweiterte Sicherheit." },
          flutter: { date: "Nov 2024 — 2025", role: "Flutter-Mobile-Entwickler & UI/UX-Designer", company: "Beekids · StockHive · Beehive Lodge", b1: "3 Android/iOS-Apps in MVVM, vom Figma-Mockup bis zur Veröffentlichung.", b2: "Beehive Lodge auf Google Play veröffentlicht, LiveKit/Zahlungen in Beekids Mobile, WebSocket-Alarme in StockHive.", b3: "Automatisierte APK/AAB-Builds mit GitLab CI und Jenkins." },
          beekids: { date: "Jun 2024 — Nov 2024", role: "Full-Stack-Entwickler & UI/UX-Designer", company: "Beekids — Bildungsplattform mit Live-Streaming", b1: "Angular 17/NgRx Frontend und gesicherte Spring-Boot-API (JWT, Spring Security, PostgreSQL) für 5 Module.", b2: "LiveKit/WebRTC-Video-Streaming, Kafka/WebSocket-Echtzeitkommunikation, Online-Zahlungen.", b3: "Deployment von 4 containerisierten Services mit Docker und GitLab CI." },
          dsms: { date: "Jan 2024 — Jul 2024", role: "Angular-Frontend-Entwickler & UI/UX-Designer", company: "DSMS · Find Me · Beehive Formation", b1: "Angular/NgRx-Oberflächen für 3 Plattformen: Schulverwaltung, Recruiting und E-Learning.", b2: "Integration eines KI-CV-Prüfmodells in Find Me, Lazy Loading, Caching und Unit-Tests." },
          wordpress: { date: "Jun 2024 — Jun 2025", role: "WordPress-Entwickler & Webdesigner", company: "Beekids · Beehive Enterprise · Construction · Digital", b1: "Design und Entwicklung von 4 responsiven WordPress-Sites mit Custom Themes und Plugins.", b2: "SEO-, Performance-, Sicherheits-, SSL- und Backup-Optimierung." }
        }
      },
      skills: { eyebrow: "Kompetenzen", title: "Technischer Stack", subtitle: "Technologien, die durch reale Projekte gemeistert wurden – vom Produkt bis zum Deployment.", groups: { frontend: "Front-end", backend: "Back-end", mobile: "Mobile", ai: "Künstliche Intelligenz", databases: "Datenbanken", devops: "DevOps", architecture: "Architektur", testing: "Tests & Tools", uiux: "UI/UX" }, tags: { docExtraction: "Dokumentenextraktion" } },
      education: { eyebrow: "Ausbildung", title: "Ausbildung & Zertifikate", degree: "Berufstechniker-Zertifikat in Betriebsinformatik" },
      certs: { items: { security: "Software Security for Web Applications", devops: "Introduction to DevOps", cloud: "Introduction to Cloud Computing", angular: "Angular for Front End Engineers", agile: "Introduction to Agile Development and Scrum", ux: "Foundations of User Experience Design", vue: "Introduction to VueJS Framework", python: "Python, SQL, PHP" } },
      languages: { eyebrow: "Sprachen", title: "Kommunikation", ar: { name: "Arabisch", level: "Muttersprache" }, fr: { name: "Französisch" }, en: { name: "Englisch" }, de: { name: "Deutsch" } },
      blog: { eyebrow: "Blog", title: "Notizen & Einblicke", subtitle: "Gedanken zu Entwicklung, Design und internationaler Karriere.", categories: { career: "Karriere", uiux: "UI/UX", mobile: "Mobile" }, posts: { germany: { title: "How I Plan to Move to Germany as a Developer", excerpt: "My preparation for job hunting and relocation to Germany as a Full Stack & DevOps developer from Tunisia — what worked, what I changed and what I would do differently." }, figma: { title: "Figma vs Adobe XD: What I Actually Use", excerpt: "A real-world comparison between Figma and Adobe XD from my design workflow across mobile and web apps." }, flutter: { title: "Flutter Performance Tips I Learned", excerpt: "What actually improved the performance of my Flutter apps such as Beekids Mobile and StockHive." }, cv: { title: "Building a German-Style Developer Resume", excerpt: "What I learned after testing my CV on resume tools and applying to jobs in Germany as a polyvalent developer." } } },
      testimonials: { eyebrow: "Referenzen", title: "Was sie sagen", roles: { productOwner: "Product Owner", director: "Geschäftsführer", designLead: "UI/UX-Teamleitung", devops: "DevOps-Ingenieur" }, items: { eya: { text: "\"Makram was a key asset in the development of the Beekids Mobile App. His ability to handle both Flutter development and UI/UX design helped us deliver a high-quality product within a short timeline.\"" }, lassaad: { text: "\"I was impressed by Makram's fast learning curve and his capacity to adapt across various stacks: Angular, Spring Boot, Flutter, and even WordPress. He's a versatile developer with a strong sense of aesthetics.\"" }, nada: { text: "\"Makram has an excellent design sensibility. He contributed beautiful and functional interfaces for Beehive Lodge and Find Me. His Figma work is clean, accessible and responsive-ready.\"" }, aymen: { text: "\"I collaborated with Makram on several deployment tasks. He understands the importance of clean Git practices, responsive UI integration and testing workflows. A solid developer who cares about quality.\"" } } },
      contact: { eyebrow: "Kontakt", title: "Lass uns gemeinsam etwas Großartiges bauen.", subtitle: "Ein Projekt, eine Gelegenheit oder eine Idee? Ich bin verfügbar, um darüber zu sprechen.", labels: { email: "E-Mail", phone: "Telefon", location: "Standort", availability: "Verfügbarkeit" }, availability: "Offen für Möglichkeiten · Frankreich / Deutschland / Europa", form: { name: "Vollständiger Name", namePh: "Ihr Name", email: "E-Mail", emailPh: "ihre@email.com", subject: "Betreff", subjectPh: "Worum geht es?", message: "Nachricht", messagePh: "Erzählen Sie mir von Ihrem Projekt oder Bedarf...", send: "Nachricht senden" } },
      footer: { rights: "Alle Rechte vorbehalten." },
      modal: { role: "Rolle", stack: "Technologien", highlights: "Wichtige Punkte" }
    }
  };

  var currentLanguage = DEFAULT_LANG;

  function getNested(obj, path) {
    return path.split('.').reduce(function (o, k) { return (o && o[k] !== undefined) ? o[k] : undefined; }, obj);
  }

  function t(key, fallback) {
    var val = getNested(T[currentLanguage], key);
    if (val === undefined) val = getNested(T[DEFAULT_LANG], key);
    if (val === undefined) val = getNested(T.en, key);
    return (val !== undefined && val !== null) ? val : (fallback || key);
  }

  function getCvPath(lang) {
    return lang === 'fr' ? './assets/cv/Makram_Ben_Rhouma_CV_FR.pdf' : './assets/cv/Makram_Ben_Rhouma_Resume_EN.pdf';
  }

  function applyTranslations(lang) {
    var dict = T[lang] || T[DEFAULT_LANG];
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('meta.title'));
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('meta.description'));
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', t('meta.title'));
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', t('meta.description'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = t(key);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    var cvPath = getCvPath(lang);
    document.querySelectorAll('[data-cv-link]').forEach(function (a) {
      a.setAttribute('href', cvPath);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var toggle = document.querySelector('[data-nav-toggle]');
    if (toggle) toggle.setAttribute('aria-label', lang === 'fr' ? 'Ouvrir le menu' : lang === 'de' ? 'Menü öffnen' : 'Open menu');
  }

  function setLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLanguage = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyTranslations(lang);
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: lang } }));
  }

  function init() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    var lang = (saved && SUPPORTED.indexOf(saved) !== -1) ? saved : DEFAULT_LANG;
    currentLanguage = lang;
    applyTranslations(lang);
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLanguage(btn.getAttribute('data-lang')); });
    });
  }

  window.i18n = { t: t, setLanguage: setLanguage, getLanguage: function () { return currentLanguage; }, getCvPath: getCvPath, translations: T, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
