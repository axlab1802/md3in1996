export interface HardwareSpec {
  component: string;
  detail: string;
  subDetail?: string;
}

export interface Game {
  id: string;
  title: string;
  releaseDate: string;
  genre: string;
  media: string;
  imageUrl: string;
  description: string;
  isLaunch: boolean;
  isHddCompatible?: boolean;
  isNetCompatible?: boolean;
  publisher?: string;
}

export interface Module {
  id: string;
  name: string;
  type: 'base' | 'addon-bottom' | 'addon-side' | 'addon-top' | 'card';
  price: string;
  description: string;
  specs: string[];
  imageUrl?: string;
}

export interface ThirdParty {
  name: string;
  region: 'Japan' | 'USA' | 'Europe' | '日本' | '米国' | '欧州';
  comment: string;
  logoUrl?: string;
}

export interface PageContent {
  hero: {
    title: string;
    subtitle: string;
    welcomeMessage: string;
  };
  footer: {
    disclaimer: string;
    contact: string;
  };
  hardware: {
    title: string;
    quote: string;
  };
  tower: {
    title: string;
    diagnostic: string;
  };
  devzone: {
    title: string;
    warning: string;
    codeSnippet: string;
  };
  sound: {
    title: string;
    trackList: string[];
  };
}

export interface BBSPost {
  id: string;
  name: string;
  content: string;
  timestamp: string;
  isAi?: boolean;
  aiCharacter?: 'sega_staff' | 'game_fan';
  image?: BBSImage;
  replies?: BBSReply[];
}

export interface BBSReply {
  id: string;
  name: string;
  content: string;
  timestamp: string;
  isAi?: boolean;
  aiCharacter?: 'sega_staff' | 'game_fan';
  image?: BBSImage;
}

export interface BBSImage {
  dataUrl: string;
  source: 'upload' | 'ai';
  prompt?: string;
}
