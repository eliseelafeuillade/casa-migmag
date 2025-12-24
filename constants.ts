import { Language, TranslationStructure } from './types';

// UPDATED IMAGE MAPPING
export const IMAGES = {
  logo: "./logo.png",
  bottleHero: "https://picsum.photos/id/42/1200/1600",
  grove: "https://picsum.photos/id/431/1600/900",
  production: "https://picsum.photos/id/326/1200/800",
  detail: "https://picsum.photos/id/512/800/800",
  chef: "https://picsum.photos/id/23/800/600",
  landscape: "https://picsum.photos/id/58/1600/900",
  saplings: "https://picsum.photos/id/10/800/600",
};

export const TRANSLATIONS: Record<Language, TranslationStructure> = {
  [Language.FR]: {
    nav: { home: "Accueil", story: "Notre Histoire", oil: "L'Huile", contact: "Contact" },
    home: {
      slogan: "L'Or Liquide d'une Terre Rare",
      cta_discover: "Découvrir la Cuvée",
      cta_history: "L'Âme de la Maison",
      features: { terroir: "Terroir Schisteux", harvest: "Sélection Manuelle", press: "Extraction à Froid", artisanal: "Édition Confidentielle" }
    },
    story: {
      terroir: { p1: "C’est ici, dans l’intimité sauvage de la Beira Baixa...", p2: "C’est cette lutte pour la survie qui confère à notre huile son caractère sacré." },
      grove: { p1: "Nos oliveraies centenaires s'étendent sur des terrasses de pierre sèche...", p2: "Chaque olivier est soigné individuellement." },
      values: { tradition: "Héritage", excellence: "Rare", authenticity: "Vérité", heritage: "Mémoire" },
      process: { harvest: "Récolte exclusivement manuelle", selection: "Double tri rigoureux", extraction: "Extraction immédiate à froid (<20°C)", maturation: "Repos en chambre obscure" },
      quote: { text: "L'huile d'olive n'est pas un simple ingrédient. C'est la lumière captive de notre terre.", author: "Fondateur, Casa MIGMAG" }
    },
    oil: {
      hero: { title: "Cuvée", highlight: "Impériale", description: "Une huile d'olive vierge extra d'une rareté absolue. Monovariétale, issue d'une récolte précoce sur des arbres centenaires." },
      history: { 
        title: "Un Héritage Millénaire", 
        text: "L'histoire de notre huile est indissociable de la variété Galega, 'la reine des oliviers portugais'. Depuis des millénaires, elle s'adapte à nos sols de schiste. Notre secret réside dans la récolte précoce : nous sacrifions le rendement pour capturer la puissance aromatique maximale du fruit vert, juste avant qu'il ne change de couleur. C'est ce moment précis qui définit l'âme de Casa MIGMAG." 
      },
      characteristics: { label: "Identité", varieties: "Galega & Cobrançosa", harvest: "Récolte Précoce (Octobre)", extraction: "Mécanique à froid < 22°C", production: "2500 Bouteilles Numérotées" },
      tasting: { label: "Expérience Sensorielle", nose: "Un bouquet explosif d'herbe coupée, de feuille de tomate et d'amande fraîche.", palate: "Une attaque franche et végétale, suivie d'une ardence progressive et d'une finale poivrée persistante.", pairing: "Sublime les poissons grillés, le pain chaud, ou simplement dégustée pure." },
      origin: { subtitle: "Origine Certifiée • Portugal" }
    },
    contact: {
      title: "Nous", highlight: "Écrire", desc: "La production étant limitée, nous vous invitons à nous contacter.",
      form: { name: "Votre Nom", email: "Votre Email", message: "Votre Message", send: "Envoyer la demande" }
    }
  },
  [Language.EN]: {
    nav: { home: "Home", story: "Our Legacy", oil: "The Elixir", contact: "Contact" },
    home: {
      slogan: "Liquid Gold from a Rare Earth",
      cta_discover: "Discover the Cuvée",
      cta_history: "The House Soul",
      features: { terroir: "Schist Terroir", harvest: "Hand Selection", press: "Cold Extraction", artisanal: "Confidential Edition" }
    },
    story: {
      terroir: { p1: "It is here, in the wild intimacy...", p2: "It is this struggle for survival..." },
      grove: { p1: "Our centennial olive groves...", p2: "Each olive tree is tended to individually." },
      values: { tradition: "Heritage", excellence: "Rarity", authenticity: "Truth", heritage: "Memory" },
      process: { harvest: "Exclusively manual harvest", selection: "Rigorous double sorting", extraction: "Immediate cold extraction", maturation: "Rest in dark chambers" },
      quote: { text: "Olive oil is not a mere ingredient. It is the captive light of our land.", author: "Founder, Casa MIGMAG" }
    },
    oil: {
      hero: { title: "Cuvée", highlight: "Imperiale", description: "An extra virgin olive oil of absolute rarity. Monovarietal, from an early harvest on centennial trees." },
      history: { 
        title: "A Millennial Legacy", 
        text: "The story of our oil is inseparable from the Galega variety, the 'queen of Portuguese olive trees'. For millennia, it has adapted to our schist soils. Our secret lies in the early harvest: we sacrifice yield to capture the maximum aromatic power of the green fruit, just before it turns color." 
      },
      characteristics: { label: "Identity", varieties: "Galega & Cobrançosa", harvest: "Early Harvest (October)", extraction: "Mechanical cold press < 22°C", production: "2500 Numbered Bottles" },
      tasting: { label: "Sensory Experience", nose: "An explosive bouquet of cut grass, tomato leaf, and fresh almond.", palate: "A bold, vegetal attack followed by progressive pungency and a lingering peppery finish.", pairing: "Sublimes grilled fish, warm bread, or simply tasted pure." },
      origin: { subtitle: "Certified Origin • Portugal" }
    },
    contact: {
      title: "Contact", highlight: "Us", desc: "Production being limited, we invite you to contact us.",
      form: { name: "Your Name", email: "Your Email", message: "Your Message", send: "Send Request" }
    }
  },
  [Language.DE]: {
    nav: { home: "Startseite", story: "Vermächtnis", oil: "Das Elixier", contact: "Kontakt" },
    home: {
      slogan: "Flüssiges Gold seltener Erde",
      cta_discover: "Die Cuvée Entdecken",
      cta_history: "Die Seele des Hauses",
      features: { terroir: "Schiefer-Terroir", harvest: "Handverlesen", press: "Kaltextraktion", artisanal: "Limitierte Edition" }
    },
    story: {
      terroir: { p1: "Hier, in der wilden Intimität...", p2: "Dieser karge Boden..." },
      grove: { p1: "Unsere jahrhundertealten Olivenhaine...", p2: "Wir kultivieren absoluten Respekt vor dem Lebendigen." },
      values: { tradition: "Erbe", excellence: "Rarität", authenticity: "Wahrheit", heritage: "Gedächtnis" },
      process: { harvest: "Ausschließlich manuelle Ernte", selection: "Strenge Auswahl", extraction: "Sofortige Kaltextraktion", maturation: "Ruhe in Dunkelheit" },
      quote: { text: "Olivenöl ist nicht nur eine Zutat.", author: "Gründer, Casa MIGMAG" }
    },
    oil: {
      hero: { title: "Cuvée", highlight: "Imperiale", description: "Ein natives Olivenöl extra von absoluter Seltenheit." },
      history: { title: "Ein Jahrtausendealtes Erbe", text: "Die Geschichte unseres Öls ist untrennbar mit der Sorte Galega verbunden..." },
      characteristics: { label: "Identität", varieties: "Galega & Cobrançosa", harvest: "Frühe Ernte", extraction: "Kalt < 22°C", production: "2500 Nummerierte Flaschen" },
      tasting: { label: "Sensorik", nose: "Schnittgras, Tomatenblatt.", palate: "Pfeffriger Abgang.", pairing: "Grillfisch, warmes Brot." },
      origin: { subtitle: "Zertifizierte Herkunft • Portugal" }
    },
    contact: {
      title: "Kontaktieren", highlight: "Sie Uns", desc: "Limitierte Produktion.",
      form: { name: "Ihr Name", email: "Ihre E-Mail", message: "Ihre Nachricht", send: "Anfrage Senden" }
    }
  },
  [Language.ES]: {
    nav: { home: "Inicio", story: "Legado", oil: "El Elixir", contact: "Contacto" },
    home: {
      slogan: "Oro Líquido de una Tierra Rara",
      cta_discover: "Descubrir la Cuvée",
      cta_history: "El Alma de la Casa",
      features: { terroir: "Terruño de Pizarra", harvest: "Selección Manual", press: "Extracción en Frío", artisanal: "Edición Confidencial" }
    },
    story: {
      terroir: { p1: "Es aquí, en la intimidad salvaje...", p2: "Suelos pobres que obligan al olivo..." },
      grove: { p1: "Nuestros olivares centenarios...", p2: "Cultivamos un respeto absoluto." },
      values: { tradition: "Herencia", excellence: "Rareza", authenticity: "Verdad", heritage: "Memoria" },
      process: { harvest: "Cosecha manual", selection: "Doble selección", extraction: "Extracción inmediata", maturation: "Reposo en oscuridad" },
      quote: { text: "El aceite de oliva no es un ingrediente.", author: "Fondateur, Casa MIGMAG" }
    },
    oil: {
      hero: { title: "Cuvée", highlight: "Imperial", description: "Un aceite de oliva virgen extra de absoluta rareza." },
      history: { title: "Un Legado Milenario", text: "La historia de nuestro aceite es inseparable de la variedad Galega..." },
      characteristics: { label: "Identidad", varieties: "Galega & Cobrançosa", harvest: "Cosecha Temprana", extraction: "Mecánica < 22°C", production: "2500 Botellas Numeradas" },
      tasting: { label: "Experiencia", nose: "Hierba cortada, hoja de tomate.", palate: "Final picante persistente.", pairing: "Pescados a la parrilla, pan caliente." },
      origin: { subtitle: "Origen Certificado • Portugal" }
    },
    contact: {
      title: "Contáctenos", highlight: "Aquí", desc: "Producción limitada.",
      form: { name: "Su Nombre", email: "Su Email", message: "Su Message", send: "Enviar Solicitud" }
    }
  },
  [Language.PT]: {
    nav: { home: "Início", story: "Legado", oil: "O Elixir", contact: "Contacto" },
    home: {
      slogan: "Ouro Líquido de uma Terra Rara",
      cta_discover: "Descobrir a Cuvée",
      cta_history: "A Alma da Casa",
      features: { terroir: "Terroir de Xisto", harvest: "Seleção Manual", press: "Extração a Frio", artisanal: "Edição Confidencial" }
    },
    story: {
      terroir: { p1: "É aqui, na intimidade selvagem...", p2: "Solos pobres que obrigam a oliveira..." },
      grove: { p1: "Os nossos olivais centenários...", p2: "Cultivamos o respeito absoluto." },
      values: { tradition: "Herança", excellence: "Raridade", authenticity: "Verdade", heritage: "Memória" },
      process: { harvest: "Colheita exclusivamente manual", selection: "Triagem rigorosa", extraction: "Extração imediata a frio", maturation: "Repouso em câmara escura" },
      quote: { text: "O azeite não é um ingrediente.", author: "Fundador, Casa MIGMAG" }
    },
    oil: {
      hero: { title: "Cuvée", highlight: "Imperial", description: "Um azeite virgem extra de absoluta raridade. Monovarietal de colheita precoce." },
      history: { title: "Um Legado Milenar", text: "A história do nosso azeite é indissociável da variedade Galega, 'a rainha das oliveiras portuguesas'..." },
      characteristics: { label: "Identidade", varieties: "Galega & Cobrançosa", harvest: "Colheita Precoce (Outubro)", extraction: "Mecânica < 22°C", production: "2500 Garrafas Numeradas" },
      tasting: { label: "Experiência", nose: "Erva cortada, folha de tomate, amêndoa.", palate: "Ataque vegetal, final picante persistente.", pairing: "Peixe grelhado, pão quente." },
      origin: { subtitle: "Origine Certificada • Portugal" }
    },
    contact: {
      title: "Fale", highlight: "Connosco", desc: "Produção limitada.",
      form: { name: "O Seu Nome", email: "O Seu Email", message: "A Sua Mensagem", send: "Enviar Pedido" }
    }
  },
};