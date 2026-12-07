// Rotas do app — mesmos identificadores usados no protótipo (src/app/shared.tsx).

export type Screen =
  | 'splash' | 'onboarding' | 'login' | 'register' | 'forgot-password' | 'permissions'
  | 'home' | 'map' | 'requests' | 'my-pets' | 'profile'
  | 'my-pet-form' | 'my-pet-details'
  | 'new-complaint' | 'complaint-details' | 'my-complaints'
  | 'lost-animal' | 'found-animal' | 'register-animal' | 'animal-list' | 'animal-details'
  | 'animal-match' | 'report-sighting'
  | 'support-points' | 'support-map' | 'support-details' | 'support-favorites'
  | 'vet-clinics' | 'ngos' | 'shelters'
  | 'campaigns' | 'campaign-details' | 'create-campaign' | 'useful-phones' | 'education' | 'article'
  | 'edu-videos' | 'edu-events' | 'edu-quiz' | 'edu-favorites' | 'edu-category'
  | 'request-detail' | 'add-network'
  | 'edit-profile' | 'settings' | 'notifications' | 'help-center' | 'about'
  | 'complaint-success';

export type TabScreen = 'home' | 'map' | 'requests' | 'my-pets' | 'profile';

export const MAIN_TABS: TabScreen[] = ['map', 'requests', 'home', 'my-pets', 'profile'];

export type Params = Record<string, any>;

/** Mesma interface de navegação das telas do protótipo. */
export interface NavProps {
  navigate: (screen: Screen, params?: Params) => void;
  goBack: () => void;
  params?: Params;
}
