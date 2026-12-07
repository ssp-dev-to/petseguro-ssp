import React from 'react';
import { NavProps, Screen, TabScreen } from './types';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import {
  ForgotPasswordScreen, LoginScreen, OnboardingScreen, PermissionsScreen, RegisterScreen, SplashScreen,
} from '../screens/PreAuthScreens';
import { HomeScreen } from '../screens/home/HomeScreen';
import { MapScreen } from '../screens/map/MapScreen';
import { RequestDetailScreen, RequestsScreen } from '../screens/requests/RequestsScreens';
import {
  AboutScreen, EditProfileScreen, HelpCenterScreen, NotificationsScreen, ProfileScreen, SettingsScreen,
} from '../screens/profile/ProfileScreens';
import { MyPetDetailsScreen, MyPetFormScreen, MyPetsScreen } from '../screens/pets/MyPetsScreens';

type ScreenComponent = React.ComponentType<NavProps>;

/** Abas principais (MainApp do protótipo). */
export const TAB_SCREENS: Record<TabScreen, ScreenComponent> = {
  home: HomeScreen,
  map: MapScreen,
  requests: RequestsScreen,
  'my-pets': MyPetsScreen,
  profile: ProfileScreen,
};

/** Demais telas da pilha (switch de renderScreen() no protótipo). */
export const SCREENS: Partial<Record<Exclude<Screen, TabScreen>, ScreenComponent>> = {
  splash: SplashScreen,
  onboarding: OnboardingScreen,
  login: LoginScreen,
  register: RegisterScreen,
  'forgot-password': ForgotPasswordScreen,
  permissions: PermissionsScreen,

  'new-complaint': PlaceholderScreen,
  'complaint-success': PlaceholderScreen,
  'lost-animal': PlaceholderScreen,
  'found-animal': PlaceholderScreen,
  'register-animal': PlaceholderScreen,
  'animal-list': PlaceholderScreen,
  'animal-details': PlaceholderScreen,
  'animal-match': PlaceholderScreen,
  'report-sighting': PlaceholderScreen,
  'support-points': PlaceholderScreen,
  'support-map': PlaceholderScreen,
  'support-details': PlaceholderScreen,
  'support-favorites': PlaceholderScreen,
  'vet-clinics': PlaceholderScreen,
  ngos: PlaceholderScreen,
  shelters: PlaceholderScreen,
  campaigns: PlaceholderScreen,
  'campaign-details': PlaceholderScreen,
  'create-campaign': PlaceholderScreen,
  'useful-phones': PlaceholderScreen,
  education: PlaceholderScreen,
  article: PlaceholderScreen,
  'edu-videos': PlaceholderScreen,
  'edu-events': PlaceholderScreen,
  'edu-quiz': PlaceholderScreen,
  'edu-favorites': PlaceholderScreen,
  'my-pet-form': MyPetFormScreen,
  'my-pet-details': MyPetDetailsScreen,
  'request-detail': RequestDetailScreen,
  'add-network': PlaceholderScreen,
  'edit-profile': EditProfileScreen,
  settings: SettingsScreen,
  notifications: NotificationsScreen,
  'help-center': HelpCenterScreen,
  about: AboutScreen,
};
