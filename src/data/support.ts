import { useEffect, useState } from 'react';
import { ImageSourcePropType } from 'react-native';
import { IMG } from '../assets/images';

// Dados da Rede de Apoio (App.tsx do protótipo, "SUPPORT MODULE — DATA").

export interface Estab {
  id: string;
  name: string;
  catId: string;
  catLabel: string;
  catColor: string;
  catEmoji: string;
  hood: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  reviews: number;
  isOpen: boolean;
  is24h: boolean;
  isFree: boolean;
  isGov: boolean;
  wildlife: boolean;
  homeVisit: boolean;
  fav: boolean;
  emoji: string;
  bgColor: string;
  photo?: ImageSourcePropType;
  hours?: string;
  whatsapp?: string;
  website?: string;
  instagram?: string;
  services?: string[];
  specialties?: string[];
  /** Posição do marcador no mapa ilustrativo (percentuais). */
  mx: `${number}%`;
  my: `${number}%`;
}

export const SUPPORT_CATS = [
  { id: 'all', label: 'Todos', emoji: '🗺', color: '#00897B' },
  { id: 'clinic', label: 'Clínicas', emoji: '🏥', color: '#0891B2' },
  { id: 'hospital', label: 'Hospitais', emoji: '🏨', color: '#DC2626' },
  { id: 'ngo', label: 'ONGs', emoji: '💚', color: '#7C3AED' },
  { id: 'shelter', label: 'Abrigos', emoji: '🏠', color: '#D97706' },
  { id: 'castration', label: 'Castração', emoji: '✂️', color: '#059669' },
  { id: 'feeding', label: 'Alimentação', emoji: '🍚', color: '#F97316' },
  { id: 'emergency', label: 'Emergência', emoji: '🚨', color: '#991B1B' },
];

export const SUPPORT_FILTER_OPTS = [
  { id: 'h24', icon: '🌙', label: 'Aberto 24 horas' },
  { id: 'free', icon: '🆓', label: 'Gratuito' },
  { id: 'emergency', icon: '🚨', label: 'Atende emergências' },
  { id: 'home', icon: '🏠', label: 'Atendimento domiciliar' },
  { id: 'gov', icon: '🏛', label: 'Serviço público' },
  { id: 'private', icon: '🏢', label: 'Clínica privada' },
  { id: 'castration', icon: '✂️', label: 'Castração' },
  { id: 'shelter', icon: '🏠', label: 'Abrigo' },
];

export const ESTABS: Estab[] = [
  {
    id: 'e1', name: 'Clínica VetAmigos', catId: 'clinic', catLabel: 'Clínica Veterinária',
    catColor: '#0891B2', catEmoji: '🏥', hood: 'Plano Diretor Sul', address: 'Quadra 210 Sul, Conjunto 1, Palmas/TO',
    phone: '(63) 3213-0000', distance: '0,8 km', rating: 4.8, reviews: 312, isOpen: true, is24h: false,
    isFree: false, isGov: false, wildlife: false, homeVisit: true, fav: true, emoji: '🩺', bgColor: '#E0F7FA', photo: IMG.vetAmigos,
    hours: 'Seg–Sex 8h–20h · Sáb 8h–14h · Dom fechado', whatsapp: '(63) 9 8800-0000',
    services: ['Consultas', 'Vacinas', 'Cirurgias', 'Exames', 'Internação', 'Banho & Tosa'],
    specialties: ['Cães e Gatos', 'Animais Exóticos'],
    mx: '28%', my: '42%',
  },
  {
    id: 'e2', name: 'Hospital Veterinário UNITINS', catId: 'hospital', catLabel: 'Hospital Veterinário',
    catColor: '#DC2626', catEmoji: '🏨', hood: 'Aureny III', address: 'Av. NS-15, Bloco Universitário, Palmas/TO',
    phone: '(63) 3219-8800', distance: '2,1 km', rating: 4.6, reviews: 187, isOpen: true, is24h: true,
    isFree: false, isGov: true, wildlife: true, homeVisit: false, fav: false, emoji: '🏥', bgColor: '#FEE2E2',
    hours: '24 horas', whatsapp: '(63) 9 9900-8800',
    services: ['Emergência 24h', 'Cirurgias', 'UTI Animal', 'Diagnóstico por imagem', 'Oncologia'],
    specialties: ['Fauna silvestre', 'Grandes animais', 'Cães e Gatos'],
    mx: '70%', my: '30%',
  },
  {
    id: 'e3', name: 'ONG Patinhas Unidas', catId: 'ngo', catLabel: 'ONG',
    catColor: '#7C3AED', catEmoji: '💚', hood: 'Palmas Sul', address: 'Rua 03, Quadra 1504 Sul, Palmas/TO',
    phone: '(63) 9 8000-0000', distance: '1,5 km', rating: 4.9, reviews: 521, isOpen: true, is24h: false,
    isFree: true, isGov: false, wildlife: false, homeVisit: false, fav: true, emoji: '🐾', bgColor: '#F5F3FF',
    hours: 'Seg–Sáb 9h–18h', instagram: '@patinhasunidas.to',
    services: ['Adoção', 'Castração gratuita', 'Resgate', 'Tratamento', 'Lar temporário'],
    specialties: ['Cães e Gatos', 'Animais de rua'],
    mx: '50%', my: '58%',
  },
  {
    id: 'e4', name: 'Abrigo Municipal de Palmas', catId: 'shelter', catLabel: 'Abrigo',
    catColor: '#D97706', catEmoji: '🏠', hood: 'Taquaralto', address: 'Av. LO-27, Setor Taquaralto, Palmas/TO',
    phone: '(63) 3218-0000', distance: '3,2 km', rating: 4.2, reviews: 94, isOpen: true, is24h: false,
    isFree: true, isGov: true, wildlife: false, homeVisit: false, fav: false, emoji: '🏡', bgColor: '#FEF3C7',
    hours: 'Seg–Sex 8h–17h · Sáb 8h–12h',
    services: ['Abrigo temporário', 'Adoção', 'Castração', 'Microchipagem'],
    specialties: ['Cães', 'Gatos'],
    mx: '22%', my: '74%',
  },
  {
    id: 'e5', name: 'Centro de Castração SSP/TO', catId: 'castration', catLabel: 'Castração',
    catColor: '#059669', catEmoji: '✂️', hood: 'Plano Diretor Norte', address: 'Av. JK, Quadra 101 Norte, Palmas/TO',
    phone: '(63) 3218-1100', distance: '1,1 km', rating: 4.7, reviews: 203, isOpen: true, is24h: false,
    isFree: true, isGov: true, wildlife: false, homeVisit: false, fav: false, emoji: '💉', bgColor: '#D1FAE5',
    hours: 'Ter e Qui 8h–16h (com agendamento)',
    services: ['Castração gratuita', 'Microchipagem', 'Vacinação'],
    specialties: ['Cães e Gatos', 'Famílias de baixa renda'],
    mx: '62%', my: '48%',
  },
  {
    id: 'e6', name: 'ONG Animal Feliz', catId: 'ngo', catLabel: 'ONG',
    catColor: '#DB2777', catEmoji: '❤️', hood: 'Palmas Norte', address: 'Rua 06, Quadra 105 Norte, Palmas/TO',
    phone: '(63) 9 9100-2233', distance: '2,4 km', rating: 4.5, reviews: 178, isOpen: false, is24h: false,
    isFree: true, isGov: false, wildlife: false, homeVisit: true, fav: false, emoji: '❤️', bgColor: '#FCE7F3',
    hours: 'Seg–Sex 10h–17h · Sáb 9h–14h',
    services: ['Adoção responsável', 'Lar temporário', 'Castração parceira'],
    specialties: ['Cães', 'Gatos', 'Aves'],
    mx: '80%', my: '64%',
  },
  {
    id: 'e7', name: 'ClínicaPet Tocantins', catId: 'clinic', catLabel: 'Clínica Veterinária',
    catColor: '#0891B2', catEmoji: '🏥', hood: 'Plano Diretor Norte', address: 'Rua 27, Quadra 203 Norte, Palmas/TO',
    phone: '(63) 3215-1122', distance: '3,4 km', rating: 4.3, reviews: 142, isOpen: false, is24h: false,
    isFree: false, isGov: false, wildlife: false, homeVisit: false, fav: false, emoji: '🩺', bgColor: '#E0F7FA',
    hours: 'Seg–Sex 8h–18h · Sáb 8h–13h',
    services: ['Consultas', 'Vacinas', 'Exames', 'Banho & Tosa', 'Hospedagem'],
    specialties: ['Cães e Gatos'],
    mx: '40%', my: '28%',
  },
  {
    id: 'e8', name: 'Ponto de Alimentação Palmas Sul', catId: 'feeding', catLabel: 'Alimentação',
    catColor: '#F97316', catEmoji: '🍚', hood: 'Palmas Sul', address: 'Praça da Cidadania, Palmas Sul',
    phone: '(63) 9 7700-0000', distance: '0,5 km', rating: 4.6, reviews: 56, isOpen: true, is24h: false,
    isFree: true, isGov: false, wildlife: false, homeVisit: false, fav: false, emoji: '🥣', bgColor: '#FFF7ED',
    hours: 'Diário 7h e 17h',
    services: ['Ração gratuita', 'Água potável', 'Primeiros socorros básicos'],
    specialties: ['Animais de rua'],
    mx: '38%', my: '84%',
  },
];

// Favoritos compartilhados entre lista, detalhes e favoritos (em memória até existir backend).
let favorites = new Set(ESTABS.filter(e => e.fav).map(e => e.id));
const listeners = new Set<(ids: Set<string>) => void>();

function toggleSupportFavorite(id: string) {
  const next = new Set(favorites);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  favorites = next;
  listeners.forEach(listener => listener(favorites));
}

export function useSupportFavorites(): [Set<string>, (id: string) => void] {
  const [ids, setIds] = useState(favorites);
  useEffect(() => {
    listeners.add(setIds);
    setIds(favorites);
    return () => {
      listeners.delete(setIds);
    };
  }, []);
  return [ids, toggleSupportFavorite];
}
