export const projectsData = [
    {
        id: 19,
        title: "Homelab Command Center & Telemetry PWA (Mert Komuta)",
        description: "Self-hosted Linux command center featuring a live hardware telemetry daemon, HMAC-signed Caddy auth gateway, 6-mode ASUS ROG power/fan controller, Wi-Fi AP Hotspot, and 14-container media & AI stack.",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1500&q=80",
        tags: ["Python", "Caddy Auth", "Docker", "systemd", "Home Assistant", "Cloudflare Tunnel", "ROG Control", "PWA"],
        category: "homelab",
        github: "https://github.com/PehlivanMert",
        webapp: "https://home.mertpehlivan.co.uk",
        details: "Comprehensive self-hosted homelab platform running on Ubuntu / ASUS ROG Strix G513RC with Zero-Trust remote management and local network resilience.\n\nKey technical highlights:\n- Real-time Python telemetry & control daemon (:3011) sampling CPU/iGPU/NVMe/DDR5 temps, fan RPMs, battery curves, Wi-Fi DFS metrics, and Docker container states.\n- Caddy forward_auth proxy (:3012) issuing HMAC-signed HttpOnly session cookies with rate limiting and PWA push-like installability.\n- 6-mode ASUS ROG thermal & PPT profile engine (Ultra Eco, Smart Dynamic, Max Power, and stock ACPI modes) plus passwordless sudoers maintenance wrappers.\n- 14-container Docker fleet: Jellyfin VAAPI GPU transcoding, Immich ML photo cloud, Navidrome Hi-Res FLAC, Kavita reader, Langfuse observability, Qdrant vector DB, and Home Assistant.",
    },
    {
        id: 20,
        title: "Local ML Hub (ml-hub, audio-curator, indir-ml, ebook-rag)",
        description: "Offline-first ONNX & PyTorch CLI ML ecosystem featuring probabilistic forecasting, ECOD anomaly detection, CLAP audiophile playlist search, Whisper subtitle sync, and Qdrant hybrid book RAG.",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1500&q=80",
        tags: ["PyTorch", "ONNX Runtime", "Qdrant RAG", "CLAP Audio", "Chronos-2", "Faster-Whisper", "PyOD ECOD", "Python CLI"],
        category: "ai & automation",
        github: "https://github.com/PehlivanMert",
        webapp: "",
        details: "Modular local machine learning runtime built for GPU (RTX 3050) and CPU efficiency across media curation, observability, and forecasting tasks.\n\nKey modules:\n- ml-hub: Amazon Chronos-2 probabilistic time-series forecasting (p10-p90), PyOD ECOD travel/hotel anomaly filtering, cross-encoder review distillation, and DoWhy causal health analysis.\n- audio-curator: True FLAC vs lossy transcode spectral verifier, Chromaprint acoustic deduplication, and LAION CLAP natural-language mood playlist generator.\n- indir-ml & ebook-rag: Faster-Whisper + visual scene-cut subtitle alignment, plus hybrid dense/sparse Qdrant vector search across personal EPUB/PDF libraries.\n- log-sentinel & prompt-guard: Drain3 log template clustering + ECOD anomaly detector and DeBERTa prompt-injection classifier.",
    },
    {
        id: 21,
        title: "Kavita Modern PWA & Chronological Reader Stack",
        description: "Custom Node.js reverse proxy, WebSocket/SignalR tunnel, and responsive Obsidian-Emerald PWA theme serving 1,100+ chronologically curated comics & books with 4-up/5-up mobile & tablet shelves.",
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1500&q=80",
        tags: ["Node.js", "Reverse Proxy", "CSS Grid", "PWA", "WebSockets", "Cloudflare Edge", "Playwright QA", "Docker"],
        category: "homelab",
        github: "https://github.com/PehlivanMert",
        webapp: "https://read.mertpehlivan.co.uk",
        details: "Production reverse proxy & responsive design overhaul for Kavita (:5000 -> :5001), exposed via Cloudflare Tunnel at read.mertpehlivan.co.uk.\n\nKey technical highlights:\n- Node.js HTTP & SignalR WebSocket proxy injecting versioned CSS/JS assets with strict CDN-Cache-Control: no-store headers to eliminate stale Cloudflare edge caches.\n- Responsive 4-column phone & 5-column tablet CSS Grid shelf layouts across both angular virtual-scroller libraries and Swiper web-component carousels.\n- Automated Python pipeline organizing 228+ unique Star Wars Legends volumes and 1,100+ comics/e-books with verified chronological reading lists.",
    },
    {
        id: 22,
        title: "AI Craft Workshop & Parametric Fabrication Engine",
        description: "Multi-tool CAD/CAM and digital fabrication platform orchestrating FreeCAD parametric modeling, Blender visualization, machine embroidery digitizing, and 2D-to-3D relief STL conversion.",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1500&q=80",
        tags: ["FreeCAD", "Blender", "InkStitch", "SVG/DXF", "STL/STEP", "Relief Heightmap", "CAD/CAM", "MCP Automation"],
        category: "3d printing",
        github: "https://github.com/PehlivanMert",
        webapp: "",
        details: "Unified fabrication suite turning design specs and 2D artwork into verified shop-ready CAD models, cutting templates, and stitch files.\n\nKey technical highlights:\n- Parametric woodworking joinery, furniture cut lists, and precision lost-wax jewelry CAD (STEP/STL with alloy weight calculation).\n- craft-vision 2D-to-3D bas-relief STL heightmap generation, object segmentation, and rotary tooling sequences for Dremel 8260.\n- True-scale 1:1 SVG/PDF garment & wood carving patterns plus machine embroidery DST/PES digitizing with stitch-density QA.",
    },
    {
        id: 1,
        title: "Okur — Personal Reading OS & E-Ink App (v9.3.4)",
        description: "Offline-first React + Capacitor book tracking ecosystem optimized for Boox Note Air 5C E-Ink tablets and Android, featuring Jetpack Glance home widgets and Workers AI reading recommendations.",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1500&q=80",
        tags: ["Capacitor", "Android", "PWA", "React", "TypeScript", "Jetpack Glance", "AI Recommendations", "SQLite", "Firebase"],
        category: "web app",
        github: "https://github.com/PehlivanMert/kitap-takip",
        webapp: "https://okur.mertpehlivan.co.uk",
        details: "Advanced personal reading tracker and digital library companion built for color E-Ink tablets (Boox Note Air 5C) and Android smartphones.\n\nKey technical highlights:\n- Offline-first EPUB, PDF, CBZ & CBR scanner with automated cover extraction and local SQLite persistence synced to Firebase Firestore.\n- Native Material 3 Jetpack Glance Android home screen widgets (Small, Medium, Large responsive layouts).\n- Instant camera ISBN lookup via BarcodeDetector + Open Library API.\n- Live PWA deployed at okur.mertpehlivan.co.uk.",
    },
    {
        id: 2,
        title: "Antigravity AI Travel Orchestrator & Travel OS PWA",
        description: "Multi-agent autonomous travel planner with 10-dimension Workers AI fact-checking, Playwright menu price provenance, OSRM walking TSP routes, and a local-first React 19 / Dexie Travel OS PWA.",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1500&q=80",
        tags: ["Cloudflare Workers AI", "Llama 3.3 70B", "React 19", "Dexie DB", "Leaflet", "Python", "Langfuse", "OSRM TSP"],
        category: "ai & automation",
        github: "https://github.com/PehlivanMert",
        webapp: "https://gezi.mertpehlivan.co.uk",
        details: "End-to-end deterministic multi-agent travel orchestration and local-first companion web application live at gezi.mertpehlivan.co.uk.\n\nKey technical highlights:\n- Closed-loop multi-agent pipeline (flight, lodging, POI TSP, gastro, culture, telemetry & fact-checker scouts) audited across 10 quality dimensions with Cloudflare Workers AI Llama 3.3 70B.\n- Live restaurant & official ticket price scraping (crawl4ai) enforcing zero unverified price assumptions and destination-specific tipping/city-tax rules.\n- Local-first React 19 + Vite + Dexie IndexedDB PWA featuring forensic multi-currency budget telemetry, 33-entry cultural guide, hotel candidate matrix, astronomy golden-hour cards, GPX/KML/ICS exports, and offline interactive maps.",
    },
    {
        id: 3,
        title: "Dynamic Weather PWA — Multi-Model Ensemble",
        description: "High-speed weather telemetry PWA on Cloudflare Edge combining 50-member ECMWF IFS, DWD ICON, NOAA GFS & CMC GEM forecasts with Dynamic Island safe-area fit.",
        image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=1500&q=80",
        tags: ["Cloudflare Edge", "PWA", "Open-Meteo API", "ECMWF Ensemble", "Tailwind CSS", "JavaScript", "Dynamic Island"],
        category: "web app",
        github: "https://github.com/PehlivanMert/didim-weather",
        webapp: "https://weather.mertpehlivan.co.uk",
        details: "Ultra-lightweight meteorological telemetry station served globally from Cloudflare Edge at weather.mertpehlivan.co.uk.\n\nKey technical highlights:\n- Parallel weighted ensemble fetching across ECMWF IFS, DWD ICON, NOAA GFS & CMC GEM (~50ms edge latency).\n- Adaptive vector precipitation intensity icons and hourly comfort indices replacing raw cluttered charts.\n- Pixel-accurate iPhone Dynamic Island & standalone PWA safe-area responsiveness.",
    },
    {
        id: 4,
        title: "Clementine Web Remote — Hi-Res Audio Bridge",
        description: "Low-latency FastAPI WebSocket bridge controlling Linux desktop Clementine Hi-Res FLAC playback remotely through a Zero-Trust Cloudflare Tunnel with automatic Standby failover.",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1500&q=80",
        tags: ["FastAPI", "Python", "WebSocket", "React", "Linux D-Bus", "Cloudflare Tunnel", "PWA"],
        category: "web app",
        github: "https://github.com/PehlivanMert/clementine-web-remote",
        webapp: "https://clementine.mertpehlivan.co.uk",
        details: "Remote audio control plane for Linux desktop Clementine playback live at clementine.mertpehlivan.co.uk.\n\nKey technical highlights:\n- Millisecond WebSocket synchronization for track metadata, album art, playlist queue, and hardware volume control.\n- Background Python D-Bus lifecycle watcher automatically linking desktop player sessions.\n- Serverless Cloudflare Edge Standby fallback UI whenever the desktop host is powered down.",
    },
    {
        id: 5,
        title: "Star Wars 3D Print & Prop Fabrication",
        description: "Full-scale 1:1 Mandalorian Beskar helmet, lightsabers, and starship models paired with an interactive Three.js 3D viewer and tuned FDM / resin slicing profiles.",
        image: "https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=1500&q=80",
        tags: ["3D Printing", "Three.js", "CAD", "Additive Manufacturing", "Prop Making", "STL/STEP", "FDM / Resin"],
        category: "3d printing",
        github: "https://github.com/PehlivanMert/StarWars_3D_Baski_Koleksiyonu",
        webapp: "",
        details: "Additive manufacturing prop & starship collection combining mechanical tolerance design with web-based 3D inspection.\n\nKey technical highlights:\n- Wearable 1:1 Mandalorian Beskar armor helmet alongside modular Luke Skywalker & Ahsoka Tano saber hilts.\n- Multi-part starship kits (Millennium Falcon, Star Destroyer, X-Wing) designed for clean keying and finishing.\n- Interactive WebGL / Three.js previewer alongside calibrated layer height, infill, and support profiles.",
    },
    {
        id: 6,
        title: "Comics-TR v9: Neural Comic Localization Pipeline",
        description: "End-to-end CBZ/CBR localization suite pairing ComicTextDetector & LaMa ONNX neural inpainting, 3-class ML SFX preservation, Laguerre multi-lobe splitting, Lavi font typography, and Llama 3.3 70B.",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1500&q=80",
        tags: ["ONNX LaMa", "CTD Vision", "PyTorch", "Llama 3.3 70B", "OpenCV", "Laguerre Voronoi", "Workers AI", "6-Layer QA"],
        category: "ai & automation",
        github: "https://github.com/PehlivanMert/comic-cevir",
        webapp: "",
        details: "Production neural localization pipeline translating English graphic novels & comics into natural, universe-faithful Turkish CBZ editions.\n\nKey technical highlights:\n- ComicTextDetector ONNX + LaMa ONNX neural inpainting restoring complex multi-tone artwork behind speech bubbles.\n- 3-class leakage-free ML ensemble classifier (Speech / Art / Colored SFX) + Laguerre Power Diagram double-balloon splitter preserving 100% original SFX lettering.\n- Exact Pixel-Mask scanline DP line wrapper paired with custom Lavi hand-lettered Turkish comic typography and Cloudflare Workers AI Llama 3.2 11B Vision / Llama 3.3 70B.\n- Mandatory Direct-CBZ 6-layer ML QA gate verifying zero English residue and zero bubble overflow prior to Kavita library import.",
    },

    {
        id: 7,
        title: "Library Management System (Monolithic)",
        description: "Modern and robust library management system built with Spring Boot 3.x. Complete solution for book management, user management, borrowing operations, and more.",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1590&q=80",
        tags: ["Java 21", "Spring Boot 3.2.3", "PostgreSQL", "Redis", "Kafka", "Docker", "JWT", "Prometheus", "Grafana"],
        category: "monolithic",
        github: "https://github.com/PehlivanMert/library-management-system",
        webapp: "https://github.com/PehlivanMert/library-management-system",
        details: `A comprehensive Library Management System built with Spring Boot 3.x and Java 21. This project demonstrates modern backend development practices with a focus on security, performance, and scalability.

The system provides complete book management functionality including adding, updating, and deleting books, along with advanced search and filtering capabilities. User management is handled through role-based access control, supporting both Librarian and Reader roles with secure JWT authentication and refresh token system.

Key technical features include PostgreSQL for data persistence, Redis for caching, Apache Kafka for event-driven messaging, and comprehensive monitoring with Prometheus and Grafana. The application follows clean architecture principles with layered design including presentation, business, data, and security layers.

Performance optimizations include EntityGraph for N+1 problem resolution, pagination for large datasets, and custom queries for optimal database performance. The system also includes email notifications, real-time metrics, security logging, and health checks.

The project includes Docker support for easy deployment, comprehensive test coverage with JUnit 5 and Mockito, and detailed API documentation with OpenAPI/Swagger. Default credentials are provided for testing: Librarian (librarian@library.com/librarian123) and Reader (reader@reader.com/reader123).

Service ports include Application (8080), PostgreSQL (5432), Redis (6379), Kafka (9092), Kafka UI (8090), Prometheus (9090), and Grafana (3000). The system is production-ready with monitoring dashboards, rate limiting, and comprehensive error handling.`,
    },
    {
        id: 8,
        title: "Stay Healthy With Me",
        description: "Health tracking application. Developed with Firebase, Qwen AI, PWA, and multi-language support.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        tags: ["React", "Firebase", "PWA", "AI", "i18n"],
        category: "web app",
        github: "https://github.com/PehlivanMert/my-health-tracker-app",
        webapp: "https://www.stayhealthywith.me/",
        details: `A modern PWA for personal health and fitness tracking. Features smart water tracking, AI-powered health dashboard, multi-language and offline support.

Technologies: React, Firebase, Qwen AI, PWA
Highlights: Routine and water tracking, exercise library, AI suggestions, responsive design.`,
    },
    {
        id: 9,
        title: "Veterinary Management System",
        description: "Veterinary management system. Frontend and Backend developed separately.",
        image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
        tags: ["React", "Node.js", "MongoDB", "Express"],
        category: "web app",
        github: "https://github.com/PehlivanMert/VetApp-FrontEnd",
        webapp: "https://veterinarymanagementapp.netlify.app/",
        details: `Comprehensive management system for veterinary clinics. Includes customer, animal, appointment, and report management with a user-friendly interface.

Technologies: Spring Boot, React, PostgreSQL/MySQL
Highlights: Full CRUD, live demo, easy to use.`,
    },
    {
        id: 10,
        title: "AWS Microservices Projects",
        description: "Microservice projects developed using AWS Lambda, SQS, DynamoDB, and S3.",
        image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        tags: ["AWS", "Lambda", "SQS", "DynamoDB", "S3"],
        category: "microservices",
        github: "https://github.com/PehlivanMert/aws-lambda-sqs-dynamodb-demo",
        webapp: "",
        details: `Order management app simulating AWS services (DynamoDB, SQS, Lambda, S3) on LocalStack. Asynchronous order processing and status updates via Lambda.

Technologies: Spring Boot, PostgreSQL, LocalStack, Docker
Highlights: SQS queue, Lambda function, REST API, easy Docker setup.`,
    },
    {
        id: 11,
        title: "Library Management System (Microservices)",
        description: "Library management system. Developed with microservice architecture. Book, member, borrowing, and notification services developed separately.",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1590&q=80",
        tags: ["Spring Boot", "Microservices", "Docker", "Kubernetes", "RabbitMQ", "PostgreSQL"],
        category: "microservices",
        github: "https://github.com/PehlivanMert/library-microservices",
        webapp: "https://github.com/PehlivanMert/library-management-system",
        details: `Library management system with microservice architecture. Book and library operations are handled in separate services, with centralized configuration and monitoring.

Technologies: Java 21, Spring Boot, Spring Cloud, Docker
Highlights: Eureka, Config Server, Zipkin monitoring.`,
    },
    {
        id: 12,
        title: "E-commerce Microservices",
        description: "E-commerce microservice project. Developed with Spring Boot and Docker.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        tags: ["Spring Boot", "Microservices", "Docker", "Kubernetes"],
        category: "microservices",
        github: "https://github.com/PehlivanMert/ecommerce-microservices",
        webapp: "https://github.com/PehlivanMert/ecommerce-microservices",
        details: `Microservices-based e-commerce project with Spring Boot and Docker. Product and order management, centralized configuration, and monitoring support.

Technologies: Java 21, Spring Boot, Spring Cloud, Docker
Highlights: API Gateway, Prometheus & Grafana monitoring.`,
    },
    {
        id: 13,
        title: "Quarkus Todo Service",
        description: "Todo application developed with Quarkus.",
        image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80",
        tags: ["Quarkus", "Java", "REST API"],
        category: "monolithic",
        github: "https://github.com/PehlivanMert/quarkus-todo-service",
        webapp: "https://github.com/PehlivanMert/quarkus-todo-service",
        details: `A fast and lightweight Todo app built with Quarkus and PostgreSQL. RESTful API and Docker support for easy deployment.

Technologies: Quarkus, Java 17, Docker
Highlights: Fast startup, hot reload, Swagger/OpenAPI.`,
    },
    {
        id: 14,
        title: "Kafka Producer Consumer",
        description: "Kafka producer and consumer example.",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        tags: ["Kafka", "Java", "Spring Boot"],
        category: "microservices",
        github: "https://github.com/PehlivanMert/kafka-produce-consume-example",
        webapp: "https://github.com/PehlivanMert/kafka-produce-consume-example",
        details: `Event-driven architecture example with Kafka. Real-time data flow with user, notification, and address services.

Technologies: Java 11, Spring Boot, PostgreSQL, Couchbase, Docker
Highlights: 3 microservices, event processing, easy testing.`,
    },
    {
        id: 15,
        title: "Redis Cache Example",
        description: "Redis cache usage example.",
        image: "https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
        tags: ["Redis", "Java", "Spring Boot"],
        category: "monolithic",
        github: "https://github.com/PehlivanMert/redis-cache",
        webapp: "https://github.com/PehlivanMert/redis-cache",
        details: `Spring Boot app integrating Redis Cache and PostgreSQL for fast data access and soft-delete support in user management.

Technologies: Spring Boot, PostgreSQL, Redis, Docker
Highlights: Soft-delete, fast cache, easy setup.`,
    },
    {
        id: 16,
        title: "Airport Reservation System",
        description: "Airport reservation system.",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80",
        tags: ["Java", "Spring Boot", "MySQL"],
        category: "monolithic",
        github: "https://github.com/PehlivanMert/Airport-Reservation-System",
        webapp: "https://github.com/PehlivanMert/Airport-Reservation-System",
        details: `Spring Boot-based airport reservation system. Complete management of airports, flights, routes, and tickets.

Technologies: Java 21, Spring Boot, PostgreSQL, Kafka, Docker
Highlights: CRUD operations, Kafka event handling, easy Docker setup.`,
    },
    {
        id: 17,
        title: "Finance and Investment Management",
        description: "Finance and investment management application.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1415&q=80",
        tags: ["Java", "Spring Boot", "MySQL"],
        category: "monolithic",
        github: "https://github.com/PehlivanMert/FinanceAndInvesmentManagementApplication",
        webapp: "https://github.com/PehlivanMert/FinanceAndInvesmentManagementApplication",
        details: `Modern app for financial portfolio management, market tracking, and investment analysis. Real-time data and notification support.

Technologies: Java 22, Spring Boot, PostgreSQL, Prometheus, Grafana, Zipkin, Docker
Highlights: Portfolio management, analytics, live data.`,
    },
    {
        id: 18,
        title: "Netflix Clone",
        description: "Netflix clone. Developed with React and Firebase.",
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
        tags: ["React", "Firebase", "Redux"],
        category: "web app",
        github: "https://github.com/PehlivanMert/netflix-clone",
        webapp: "https://github.com/PehlivanMert/netflix-clone",
        details: `A modern, responsive Netflix clone built with React and TMDB API. Features category-based movie display and a custom trailer player.

Technologies: React, Axios, TMDB API, CSS, Netlify
Highlights: Category-based movie list, modern UI.`,
    },
];

export const socialLinks = [
    {
        id: 1,
        name: "GitHub",
        icon: "github",
        url: "https://github.com/PehlivanMert",
    },
    {
        id: 2,
        name: "LinkedIn",
        icon: "linkedin",
        url: "https://www.linkedin.com/in/smertpehlivan/",
    },
    {
        id: 3,
        name: "Medium",
        icon: "medium",
        url: "https://pehlivanmert.medium.com",
    },
    {
        id: 4,
        name: "Mail",
        icon: "mail",
        url: "mailto:mert@mertpehlivan.co.uk",
    },
    {
        id: 5,
        name: "CV",
        icon: "cv",
        url: "/Mert_Pehlivan_Java_Backend_Developer.pdf",
    },
];

export const educationData = [
    {
        id: 1,
        title: "Patika - Getir Java Spring Boot Bootcamp",
        organization: "Patika.dev - Getir",
        date: "Mar 2025 - May 2025",
        description: "I participated in the Java Spring Boot Bootcamp organized by Patika.dev and Getir, where I had the opportunity to learn the Java and Spring Boot ecosystem in depth. I gained knowledge about microservice architecture, API development, Spring Security, data management, and many other important topics.",
        skills: ["Java 21", "Spring Boot 3.2.3", "Spring Security", "Spring Data JPA", "Spring WebFlux", "Spring Mail", "PostgreSQL", "Redis", "Flyway", "Apache Kafka", "Spring Actuator", "Prometheus", "Grafana", "JavaMailSender", "Bucket4j", "JUnit 5", "Mockito", "JaCoCo", "OpenAPI/Swagger", "SpringDoc", "Maven", "Docker", "Docker Compose"],
        logo: "https://patika.dev/static/patika-logo.svg",
        certificate: "http://cohorts.patika.dev/certificates/MMtegv0Z"
    },
    {
        id: 2,
        title: "Full Stack Web Developer Bootcamp",
        organization: "Patika.dev",
        date: "Dec 2023 - Jul 2024",
        description: "The Patika+ Full Stack Developer Bootcamp offered the opportunity to acquire technical skills across a wide range from Java to React. We built our careers on a strong foundation with real-life projects and guidance from industry leaders.",
        skills: ["Java", "Spring Framework", "JavaScript", "React.js", "SQL"],
        logo: "https://patika.dev/static/patika-logo.svg",
        certificate: "http://cohorts.patika.dev/certificates/1a325727"
    },
    {
        id: 3,
        title: "Superteam Rust Bootcamp",
        organization: "Rise In",
        date: "Aug 2024 - Sep 2024",
        description: "Bootcamp focusing on Rust and Web3 technologies.",
        skills: ["Rust", "Web3"],
        logo: "https://rise.in/assets/images/logo.png"
    },
    {
        id: 4,
        title: "Frontend & Backend Devs Challenge",
        organization: "Rise In",
        date: "Jul 2024 - Aug 2024",
        description: "Frontend and Backend development competition.",
        skills: ["Solidity"],
        logo: "https://rise.in/assets/images/logo.png"
    },
    {
        id: 5,
        title: "Associate Degree, Computer Programming",
        organization: "Anadolu University",
        date: "2024 - Jun 2026",
        description: "Computer Programming associate degree program.",
        logo: "https://www.anadolu.edu.tr/assets/images/logo.png"
    },
    {
        id: 6,
        title: "Bachelor's Degree, International Relations and National Security Studies",
        organization: "Balıkesir University",
        date: "Sep 2011 - Jan 2018",
        description: "International Relations and National Security Studies bachelor's degree program.",
        logo: "https://www.balikesir.edu.tr/assets/images/logo.png"
    }
];

export const certificatesData = [
    {
        id: 1,
        title: "Certificate of Getir Java Spring Boot Bootcamp",
        organization: "Patika.dev - Getir",
        date: "May 2025",
        certificate: "http://cohorts.patika.dev/certificates/MMtegv0Z",
        skills: ["Java 21", "Spring Boot 3.2.3", "Spring Security", "Spring Data JPA", "Spring WebFlux", "Spring Mail", "PostgreSQL", "Redis", "Flyway", "Apache Kafka", "Spring Actuator", "Prometheus", "Grafana", "JavaMailSender", "Bucket4j", "JUnit 5", "Mockito", "JaCoCo", "OpenAPI/Swagger", "SpringDoc", "Maven", "Docker", "Docker Compose"],
        logo: "https://patika.dev/static/patika-logo.svg"
    },
    {
        id: 2,
        title: "Clean Code",
        organization: "Udemy",
        date: "May 2025",
        certificateId: "UC-ed61b734-9152-40d1-bd5c-1a183969f114",
        certificate: "https://www.udemy.com/certificate/UC-ed61b734-9152-40d1-bd5c-1a183969f114/",
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 3,
        title: "Design Patterns",
        organization: "Udemy",
        date: "May 2025",
        certificateId: "UC-d65b7dca-96fd-44a5-815e-717c0c49cc0b",
        certificate: "https://www.udemy.com/certificate/UC-d65b7dca-96fd-44a5-815e-717c0c49cc0b/",
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 4,
        title: "Introduction to Object-Oriented Programming with Java",
        organization: "Udemy",
        date: "Apr 2025",
        certificateId: "UC-e59f4dd8-ea7b-4688-9ef0-e66b930fd672",
        certificate: "https://www.udemy.com/certificate/UC-e59f4dd8-ea7b-4688-9ef0-e66b930fd672/",
        skills: ["Java"],
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 5,
        title: "Object-Oriented and Functional Programming with Java",
        organization: "Udemy",
        date: "Apr 2025",
        certificateId: "UC-a8842728-f40d-49cb-96f6-0dc8c4d3c814",
        certificate: "https://www.udemy.com/certificate/UC-a8842728-f40d-49cb-96f6-0dc8c4d3c814/",
        skills: ["Java"],
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 6,
        title: "RESTful Web Service Development with Java",
        organization: "Udemy",
        date: "Apr 2025",
        certificateId: "UC-ad3a3bc7-d811-4e92-a5ce-2ba12df6df45",
        certificate: "https://www.udemy.com/certificate/UC-ad3a3bc7-d811-4e92-a5ce-2ba12df6df45/",
        skills: ["Java EE", "REST", "SOAP", "JaxRs"],
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 7,
        title: "Enterprise Application Development with Spring: AOP",
        organization: "Udemy",
        date: "Apr 2025",
        certificateId: "UC-042106ff-5685-46f1-86e1-e40066c6b261",
        certificate: "https://www.udemy.com/certificate/UC-042106ff-5685-46f1-86e1-e40066c6b261/",
        skills: ["AOP", "Spring AOP"],
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 8,
        title: "Enterprise Application Development with Spring: Fundamentals",
        organization: "Udemy",
        date: "Apr 2025",
        certificateId: "UC-74111b1e-2c43-4eeb-84ab-ab2621a2940d",
        certificate: "https://www.udemy.com/certificate/UC-74111b1e-2c43-4eeb-84ab-ab2621a2940d/",
        skills: ["Spring Framework"],
        logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg"
    },
    {
        id: 9,
        title: "Automotive Summer Camp",
        organization: "OSD - Automotive Industry Association",
        date: "Jul 2024",
        certificateId: "OSDA39CE2F0",
        certificate: "https://dogrulama.ogrencikariyeri.com/images/documents/OSDA39CE2F0.jpg",
        logo: "https://www.osd.org.tr/assets/images/logo.png"
    },
    {
        id: 10,
        title: "Certificate of Patika FullStack Web Development Bootcamp",
        organization: "Rise In",
        date: "Jul 2024",
        certificate: "http://cohorts.patika.dev/certificates/1a325727",
        skills: ["Java", "Hibernate", "JDBC", "Spring Framework", "SQL", "PostgreSQL", "Postman", "Swagger", "REST", "Agile", "HTML", "CSS", "Bootstrap", "Material UI", "JavaScript", "React.js"],
        logo: "https://rise.in/assets/images/logo.png"
    },
    {
        id: 11,
        title: "Programming Fundamentals: Object-Oriented Design",
        organization: "LinkedIn",
        date: "Jun 2024",
        certificate: "https://www.linkedin.com/learning/certificates/f5488e4794d1e1335cb839447286db54554a256b52e8f5c48a0b16f96023bc41",
        skills: ["OOP"],
        logo: "https://static.licdn.com/sc/h/akt4ae504epesldzj74dzred8"
    },
    {
        id: 12,
        title: "Agile Software Development",
        organization: "LinkedIn",
        date: "May 2024",
        certificate: "https://www.linkedin.com/learning/certificates/32467992bad33802d5a9c60eb4282486d533dd86356319fde464d5b87951b5e9",
        skills: ["Agile Software Development"],
        logo: "https://static.licdn.com/sc/h/akt4ae504epesldzj74dzred8"
    },
    {
        id: 13,
        title: "Back-End Web Development Beginner Program",
        organization: "Kodluyoruz",
        date: "Dec 2023",
        certificateId: "51288303579928",
        certificate: "https://verified.sertifier.com/tr/verify/51288303579928/",
        skills: ["Java"],
        logo: "https://www.kodluyoruz.org/assets/images/logo.png"
    },
    {
        id: 14,
        title: "Beginner Level Frontend Web Development Path",
        organization: "Patika.dev",
        date: "Oct 2023",
        certificate: "https://academy.patika.dev/certificates/db1c0f51",
        skills: ["CSS", "JavaScript"],
        logo: "https://patika.dev/static/patika-logo.svg"
    }
]; 