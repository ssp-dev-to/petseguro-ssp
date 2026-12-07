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
import { AnimalDetailsScreen, AnimalListScreen, FoundAnimalScreen, LostAnimalScreen } from '../screens/animals/AnimalScreens';
import { AnimalMatchScreen, RegisterAnimalScreen, ReportSightingScreen } from '../screens/animals/AnimalExtraScreens';
import { MyPetDetailsScreen, MyPetFormScreen, MyPetsScreen } from '../screens/pets/MyPetsScreens';
import {
  ComplaintDetailsScreen, ComplaintSuccessScreen, MyComplaintsScreen, NewComplaintScreen,
} from '../screens/complaints/ComplaintScreens';
import {
  NGOsScreen, SheltersScreen, SupportDetailsScreen, SupportFavoritesScreen, SupportMapScreen, SupportPointsScreen, VetClinicsScreen,
} from '../screens/support/SupportScreens';
import { AddNetworkScreen } from '../screens/support/AddNetworkScreen';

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

  'new-complaint': NewComplaintScreen,
  'complaint-success': ComplaintSuccessScreen,
  'complaint-details': ComplaintDetailsScreen,
  'my-complaints': MyComplaintsScreen,
  'lost-animal': LostAnimalScreen,
  'found-animal': FoundAnimalScreen,
  'register-animal': RegisterAnimalScreen,
  'animal-list': AnimalListScreen,
  'animal-details': AnimalDetailsScreen,
  'animal-match': AnimalMatchScreen,
  'report-sighting': ReportSightingScreen,
  'support-points': SupportPointsScreen,
  'support-map': SupportMapScreen,
  'support-details': SupportDetailsScreen,
  'support-favorites': SupportFavoritesScreen,
  'vet-clinics': VetClinicsScreen,
  ngos: NGOsScreen,
  shelters: SheltersScreen,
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
  'add-network': AddNetworkScreen,
  'edit-profile': EditProfileScreen,
  settings: SettingsScreen,
  notifications: NotificationsScreen,
  'help-center': HelpCenterScreen,
  about: AboutScreen,
};
