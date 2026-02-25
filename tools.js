const TOOLS = [
    // 💬 Chatbots
    { name: "ChatGPT", emoji: "🤖", category: "chat", pricing: "freemium", desc: "Le chatbot IA le plus populaire par OpenAI. GPT-4o pour la conversation, analyse, code et plus.", url: "https://chat.openai.com", tags: ["conversation", "code", "analyse"] },
    { name: "Claude", emoji: "🧠", category: "chat", pricing: "freemium", desc: "Assistant IA par Anthropic. Excellent pour les longs documents, le raisonnement et le code.", url: "https://claude.ai", tags: ["raisonnement", "documents", "code"] },
    { name: "Gemini", emoji: "💎", category: "chat", pricing: "free", desc: "IA de Google avec accès au web en temps réel et capacités multimodales.", url: "https://gemini.google.com", tags: ["google", "multimodal", "web"] },
    { name: "Perplexity", emoji: "🔮", category: "chat", pricing: "freemium", desc: "Moteur de recherche IA avec citations. Parfait pour la recherche factuelle.", url: "https://perplexity.ai", tags: ["recherche", "citations", "facts"] },
    { name: "Mistral Le Chat", emoji: "🇫🇷", category: "chat", pricing: "free", desc: "IA française open-source. Rapide, multilingue et respectueux de la vie privée.", url: "https://chat.mistral.ai", tags: ["français", "open-source", "rapide"] },
    { name: "DeepSeek", emoji: "🌊", category: "chat", pricing: "free", desc: "IA chinoise avec raisonnement avancé R1. Gratuit et impressionnant en maths/code.", url: "https://chat.deepseek.com", tags: ["raisonnement", "maths", "gratuit"] },
    { name: "Groq", emoji: "⚡", category: "chat", pricing: "free", desc: "Inférence ultra-rapide sur Llama et autres modèles open-source. Vitesse record.", url: "https://groq.com", tags: ["rapide", "open-source", "llama"] },

    // ✍️ Rédaction
    { name: "Jasper", emoji: "✨", category: "writing", pricing: "paid", desc: "Rédaction marketing IA. Articles de blog, emails, pubs, posts sociaux.", url: "https://jasper.ai", tags: ["marketing", "blog", "copywriting"] },
    { name: "Copy.ai", emoji: "📝", category: "writing", pricing: "freemium", desc: "Génération de texte marketing. Templates pour tous types de contenu.", url: "https://copy.ai", tags: ["marketing", "templates", "contenu"] },
    { name: "Writesonic", emoji: "🚀", category: "writing", pricing: "freemium", desc: "Rédacteur IA avec SEO intégré. Articles longs, landing pages, ads.", url: "https://writesonic.com", tags: ["seo", "articles", "ads"] },
    { name: "Notion AI", emoji: "📓", category: "writing", pricing: "freemium", desc: "IA intégrée à Notion. Résumés, brainstorming, rédaction dans vos notes.", url: "https://notion.so", tags: ["notes", "productivité", "résumés"] },
    { name: "Grammarly", emoji: "✅", category: "writing", pricing: "freemium", desc: "Correction grammaticale IA. Ton, clarté, plagiat pour anglais et plus.", url: "https://grammarly.com", tags: ["grammaire", "correction", "anglais"] },
    { name: "QuillBot", emoji: "🪶", category: "writing", pricing: "freemium", desc: "Paraphrase et réécriture IA. Idéal pour reformuler et améliorer vos textes.", url: "https://quillbot.com", tags: ["paraphrase", "réécriture", "gratuit"] },

    // 🎨 Images
    { name: "Midjourney", emoji: "🎨", category: "image", pricing: "paid", desc: "Génération d'images IA de qualité artistique exceptionnelle via Discord.", url: "https://midjourney.com", tags: ["art", "design", "créatif"] },
    { name: "DALL-E 3", emoji: "🖼️", category: "image", pricing: "freemium", desc: "Générateur d'images par OpenAI. Intégré à ChatGPT, excellent pour le texte dans les images.", url: "https://openai.com/dall-e-3", tags: ["openai", "texte", "illustration"] },
    { name: "Stable Diffusion", emoji: "🌀", category: "image", pricing: "free", desc: "Modèle open-source de génération d'images. Personnalisable à l'infini.", url: "https://stability.ai", tags: ["open-source", "local", "personnalisable"] },
    { name: "Leonardo.ai", emoji: "🎭", category: "image", pricing: "freemium", desc: "Plateforme créative IA pour game assets, illustrations et concept art.", url: "https://leonardo.ai", tags: ["gaming", "concept art", "assets"] },
    { name: "Ideogram", emoji: "🔤", category: "image", pricing: "freemium", desc: "Spécialiste du texte dans les images IA. Logos, posters, typographie.", url: "https://ideogram.ai", tags: ["typographie", "logo", "poster"] },
    { name: "Remove.bg", emoji: "✂️", category: "image", pricing: "freemium", desc: "Suppression automatique d'arrière-plan en 5 secondes. Simple et efficace.", url: "https://remove.bg", tags: ["background", "détourage", "rapide"] },
    { name: "Flux", emoji: "🔥", category: "image", pricing: "free", desc: "Nouveau modèle de Black Forest Labs. Qualité photo-réaliste impressionnante, open-source.", url: "https://blackforestlabs.ai", tags: ["photoréaliste", "open-source", "nouveau"] },

    // 🎬 Vidéo
    { name: "Sora", emoji: "🎬", category: "video", pricing: "paid", desc: "Génération vidéo par OpenAI. Créez des vidéos réalistes à partir de texte.", url: "https://openai.com/sora", tags: ["text-to-video", "openai", "réaliste"] },
    { name: "Runway", emoji: "🎥", category: "video", pricing: "freemium", desc: "Suite créative IA. Gen-3 pour la vidéo, effets visuels et édition.", url: "https://runwayml.com", tags: ["édition", "effets", "gen-3"] },
    { name: "HeyGen", emoji: "👤", category: "video", pricing: "freemium", desc: "Avatars IA pour vidéos. Parfait pour les présentations et le marketing.", url: "https://heygen.com", tags: ["avatar", "présentation", "marketing"] },
    { name: "Kling AI", emoji: "🌟", category: "video", pricing: "freemium", desc: "Génération vidéo par Kuaishou. Concurrent sérieux de Sora, résultats bluffants.", url: "https://klingai.com", tags: ["text-to-video", "chinois", "qualité"] },
    { name: "CapCut", emoji: "📱", category: "video", pricing: "freemium", desc: "Éditeur vidéo avec IA intégrée. Sous-titres auto, effets, montage simplifié.", url: "https://capcut.com", tags: ["montage", "sous-titres", "mobile"] },
    { name: "Pika", emoji: "⚡", category: "video", pricing: "freemium", desc: "Génération et édition vidéo IA. Transformez images en vidéos animées.", url: "https://pika.art", tags: ["animation", "image-to-video", "créatif"] },

    // 🎵 Audio
    { name: "ElevenLabs", emoji: "🗣️", category: "audio", pricing: "freemium", desc: "Synthèse vocale ultra-réaliste. Clonage de voix et text-to-speech premium.", url: "https://elevenlabs.io", tags: ["voix", "tts", "clonage"] },
    { name: "Suno", emoji: "🎵", category: "audio", pricing: "freemium", desc: "Génération de musique IA complète. Chant, instruments, paroles. Créez des hits.", url: "https://suno.ai", tags: ["musique", "chant", "composition"] },
    { name: "Udio", emoji: "🎶", category: "audio", pricing: "freemium", desc: "Création musicale IA. Concurrent de Suno avec une qualité audio impressionnante.", url: "https://udio.com", tags: ["musique", "qualité", "création"] },
    { name: "Whisper", emoji: "👂", category: "audio", pricing: "free", desc: "Transcription audio par OpenAI. Open-source, multilingue, précis.", url: "https://github.com/openai/whisper", tags: ["transcription", "open-source", "multilingue"] },
    { name: "Descript", emoji: "🎙️", category: "audio", pricing: "freemium", desc: "Édition audio/vidéo par le texte. Éditez vos podcasts comme un document.", url: "https://descript.com", tags: ["podcast", "édition", "transcription"] },

    // 💻 Code
    { name: "GitHub Copilot", emoji: "🤝", category: "code", pricing: "paid", desc: "Assistant de code IA dans VS Code. Auto-complétion intelligente par GitHub/OpenAI.", url: "https://github.com/features/copilot", tags: ["vscode", "autocomplétion", "github"] },
    { name: "Cursor", emoji: "💻", category: "code", pricing: "freemium", desc: "Éditeur de code IA natif. Fork de VS Code avec IA intégrée partout.", url: "https://cursor.sh", tags: ["éditeur", "vscode", "intégré"] },
    { name: "Replit", emoji: "🔄", category: "code", pricing: "freemium", desc: "IDE en ligne avec IA. Codez, déployez et collaborez dans le navigateur.", url: "https://replit.com", tags: ["cloud", "deploy", "collaboration"] },
    { name: "Claude Code", emoji: "🧑‍💻", category: "code", pricing: "paid", desc: "Agent de code par Anthropic. Terminal-first, refactoring, debugging autonome.", url: "https://claude.ai", tags: ["agent", "terminal", "autonome"] },
    { name: "v0.dev", emoji: "🎯", category: "code", pricing: "freemium", desc: "Génération d'UI par Vercel. Décrivez votre interface, obtenez du React/Next.js.", url: "https://v0.dev", tags: ["ui", "react", "nextjs"] },
    { name: "Bolt.new", emoji: "⚡", category: "code", pricing: "freemium", desc: "Générez des apps web complètes par prompt. Full-stack en quelques minutes.", url: "https://bolt.new", tags: ["fullstack", "prompt", "rapide"] },

    // 📊 Productivité
    { name: "Gamma", emoji: "📊", category: "productivity", pricing: "freemium", desc: "Présentations IA. Créez des slides professionnels en quelques secondes.", url: "https://gamma.app", tags: ["slides", "présentation", "design"] },
    { name: "Tome", emoji: "📖", category: "productivity", pricing: "freemium", desc: "Storytelling IA. Présentations narratives générées automatiquement.", url: "https://tome.app", tags: ["storytelling", "présentation", "narration"] },
    { name: "Otter.ai", emoji: "🦦", category: "productivity", pricing: "freemium", desc: "Transcription de réunions IA en temps réel. Notes automatiques et résumés.", url: "https://otter.ai", tags: ["réunion", "transcription", "notes"] },
    { name: "Reclaim.ai", emoji: "📅", category: "productivity", pricing: "freemium", desc: "Planning IA. Optimise automatiquement votre calendrier et vos priorités.", url: "https://reclaim.ai", tags: ["calendrier", "planning", "automatisation"] },
    { name: "Zapier AI", emoji: "🔗", category: "productivity", pricing: "freemium", desc: "Automatisation avec IA. Connectez vos apps et créez des workflows intelligents.", url: "https://zapier.com", tags: ["automatisation", "workflow", "intégration"] },

    // 🔍 SEO
    { name: "Surfer SEO", emoji: "🏄", category: "seo", pricing: "paid", desc: "Optimisation SEO par IA. Analyse de contenu, mots-clés, score d'optimisation.", url: "https://surferseo.com", tags: ["contenu", "mots-clés", "optimisation"] },
    { name: "SEMrush AI", emoji: "📈", category: "seo", pricing: "paid", desc: "Suite SEO complète avec IA. Audit, backlinks, recherche de mots-clés.", url: "https://semrush.com", tags: ["audit", "backlinks", "complet"] },
    { name: "Ahrefs", emoji: "🔗", category: "seo", pricing: "paid", desc: "Analyse SEO et backlinks. Content Explorer et keyword research puissants.", url: "https://ahrefs.com", tags: ["backlinks", "keywords", "analyse"] },
    { name: "NeuronWriter", emoji: "🧬", category: "seo", pricing: "paid", desc: "Rédaction SEO assistée par IA. Optimisation NLP et analyse de la concurrence.", url: "https://neuronwriter.com", tags: ["nlp", "rédaction", "concurrence"] },

    // 🎯 Design
    { name: "Canva AI", emoji: "🎨", category: "design", pricing: "freemium", desc: "Design graphique avec Magic Studio IA. Génération, édition, templates.", url: "https://canva.com", tags: ["graphisme", "templates", "facile"] },
    { name: "Figma AI", emoji: "🖌️", category: "design", pricing: "freemium", desc: "Design d'interface avec IA intégrée. Auto-layout, suggestions, prototypage.", url: "https://figma.com", tags: ["ui/ux", "prototypage", "collaboration"] },
    { name: "Looka", emoji: "✏️", category: "design", pricing: "freemium", desc: "Création de logos par IA. Brand kit complet généré automatiquement.", url: "https://looka.com", tags: ["logo", "branding", "identité"] },
    { name: "Framer AI", emoji: "🌐", category: "design", pricing: "freemium", desc: "Créez des sites web design avec IA. De l'idée au site publié en minutes.", url: "https://framer.com", tags: ["website", "no-code", "animation"] },

    // 🛠️ Dev Tools
    { name: "Supabase", emoji: "⚡", category: "dev", pricing: "freemium", desc: "Backend as a Service open-source. Auth, base de données, storage avec IA.", url: "https://supabase.com", tags: ["backend", "database", "open-source"] },
    { name: "Vercel", emoji: "▲", category: "dev", pricing: "freemium", desc: "Déploiement frontend avec AI SDK. Next.js, Edge Functions, Analytics.", url: "https://vercel.com", tags: ["deploy", "nextjs", "edge"] },
    { name: "LangChain", emoji: "🔗", category: "dev", pricing: "free", desc: "Framework pour apps LLM. Chaînez des modèles, RAG, agents autonomes.", url: "https://langchain.com", tags: ["framework", "llm", "agents"] },
    { name: "Hugging Face", emoji: "🤗", category: "dev", pricing: "free", desc: "Plateforme modèles IA open-source. +500k modèles, datasets, spaces.", url: "https://huggingface.co", tags: ["modèles", "open-source", "communauté"] },
    { name: "Ollama", emoji: "🦙", category: "dev", pricing: "free", desc: "Exécutez des LLMs en local. Llama, Mistral, Phi sur votre machine.", url: "https://ollama.ai", tags: ["local", "llm", "privé"] },

    // 💼 Business
    { name: "Beautiful.ai", emoji: "💼", category: "business", pricing: "paid", desc: "Présentations business IA. Design automatique, templates corporate.", url: "https://beautiful.ai", tags: ["présentation", "corporate", "auto-design"] },
    { name: "Fireflies.ai", emoji: "🪲", category: "business", pricing: "freemium", desc: "Assistant de réunion IA. Enregistrement, transcription, résumés, actions.", url: "https://fireflies.ai", tags: ["réunion", "crm", "résumés"] },
    { name: "Intercom Fin", emoji: "💬", category: "business", pricing: "paid", desc: "Support client IA. Résolution autonome des tickets avec contexte.", url: "https://intercom.com", tags: ["support", "chatbot", "client"] },
    { name: "Salesforce Einstein", emoji: "☁️", category: "business", pricing: "paid", desc: "IA intégrée au CRM #1. Prédictions, automatisation, insights clients.", url: "https://salesforce.com", tags: ["crm", "prédiction", "enterprise"] },
];
