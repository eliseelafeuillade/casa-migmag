export enum Language {
  FR = 'fr',
  EN = 'en',
  DE = 'de',
  PT = 'pt',
  ES = 'es'
}

export type TranslationKey = string;

export interface TranslationStructure {
  nav: {
    home: string;
    story: string;
    oil: string;
    contact: string;
  };
  home: {
    slogan: string;
    cta_discover: string;
    cta_history: string;
    features: {
      terroir: string;
      harvest: string;
      press: string;
      artisanal: string;
    }
  };
  story: {
    terroir: { p1: string; p2: string; };
    grove: { p1: string; p2: string; };
    values: { tradition: string; excellence: string; authenticity: string; heritage: string; };
    process: { harvest: string; selection: string; extraction: string; maturation: string; };
    quote: { text: string; author: string; };
  };
  oil: {
    hero: { title: string; highlight: string; description: string; };
    history: { title: string; text: string; };
    characteristics: { 
      label: string;
      varieties: string;
      harvest: string;
      extraction: string;
      production: string; 
    };
    tasting: { 
      label: string;
      nose: string; 
      palate: string; 
      pairing: string; 
    };
    origin: { subtitle: string; };
  };
  contact: {
    title: string;
    highlight: string;
    desc: string;
    form: { name: string; email: string; message: string; send: string; };
  };
}