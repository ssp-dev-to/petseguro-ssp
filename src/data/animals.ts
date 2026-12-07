import type { ImageSourcePropType } from 'react-native';
import { IMG } from '../assets/images';

// Dados de exemplo portados de src/app/screens/AnimalScreens.tsx do protótipo.
// Serão substituídos pela API quando o backend estiver disponível.

export interface AnimalRecord {
  id: string;
  type: 'lost' | 'found';
  name?: string;
  species: string;
  breed: string;
  sex: string;
  size: string;
  color: string;
  age?: string;
  date: string;
  neighborhood: string;
  location: string;
  timeAgo: string;
  distance: string;
  emoji: string;
  /** Fundo exibido atrás da foto/emoji (CSS linear-gradient, aceito pelo RN 0.88). */
  bg: string;
  photo?: ImageSourcePropType;
  urgent?: boolean;
  microchip?: boolean;
  collar?: boolean;
  collarDescription?: string;
  description: string;
  contact?: string;
}

export const MOCK_LOST: AnimalRecord[] = [
  {
    id: 'l1', type: 'lost', name: 'Rex', species: 'Cão', breed: 'Labrador Amarelo',
    sex: 'Macho', size: 'Grande', color: 'Amarelo dourado', age: '3 anos',
    date: '18/06/2026', neighborhood: 'Quadra 304 Sul', location: 'Palmas, TO',
    timeAgo: 'há 1 dia', distance: '0,8 km',
    emoji: '🐕', bg: 'linear-gradient(145deg,#FEF9C3,#FDE68A)', photo: IMG.pet7,
    microchip: true, collar: true,
    description: 'Rex desapareceu perto de casa. Usa coleira azul e tem microchip. Muito dócil e sociável.',
    contact: '(63) 9 9000-0001',
  },
  {
    id: 'l2', type: 'lost', name: 'Mia', species: 'Gato', breed: 'Persa',
    sex: 'Fêmea', size: 'Pequeno', color: 'Branca', age: '2 anos',
    date: '16/06/2026', neighborhood: 'Plano Diretor Norte', location: 'Palmas, TO',
    timeAgo: 'há 3 dias', distance: '1,4 km',
    emoji: '🐈', bg: 'linear-gradient(145deg,#FCE7F3,#FBCFE8)', photo: IMG.pet8,
    urgent: false, microchip: true,
    description: 'Mia é uma gata persa branca muito meiga. Desapareceu após fogos de artifício.',
    contact: '(63) 9 9000-0002',
  },
  {
    id: 'l3', type: 'lost', name: 'Romeu', species: 'Gato', breed: 'SRD',
    sex: 'Macho', size: 'Pequeno', color: 'Preto', age: '2 anos',
    date: '20/06/2026', neighborhood: 'Plano Diretor Sul', location: 'Palmas, TO',
    timeAgo: 'há 6h', distance: '1,6 km',
    emoji: '🐈‍⬛', bg: 'linear-gradient(145deg,#1E293B,#334155)', photo: IMG.pet13,
    microchip: false, collar: true, collarDescription: 'Coleira verde sem plaquinha',
    description:
      'Romeu desapareceu próximo de casa. É um gato preto, calmo e um pouco assustado com desconhecidos. Usa coleira verde.',
    contact: '(63) 9 9000-0007',
  },
];

export const MOCK_FOUND: AnimalRecord[] = [
  {
    id: 'f1', type: 'found', species: 'Gato', breed: 'SRD',
    sex: 'Fêmea', size: 'Pequeno', color: 'Laranja',
    date: '19/06/2026', neighborhood: 'Jardim Taquari', location: 'Palmas, TO',
    timeAgo: 'há 3h', distance: '0,6 km',
    emoji: '🐱', bg: 'linear-gradient(145deg,#DCFCE7,#BBF7D0)',
    description: 'Gatinho laranja encontrado sem coleira. Filhote, aparentemente saudável.',
    contact: '(63) 9 9000-0003',
  },
  {
    id: 'f2', type: 'found', species: 'Cão', breed: 'SRD',
    sex: 'Fêmea', size: 'Médio', color: 'Caramelo',
    date: '17/06/2026', neighborhood: 'Palmas Sul Q406', location: 'Palmas, TO',
    timeAgo: 'há 2 dias', distance: '2,0 km',
    emoji: '🐶', bg: 'linear-gradient(145deg,#FEF3C7,#FDE68A)', photo: IMG.pet10,
    description: 'Cachorra caramelo encontrada na rua. Muito dócil, aparenta ser doméstica.',
    contact: '(63) 9 9000-0004',
  },
  {
    id: 'f3', type: 'found', species: 'Gato', breed: 'Siamês mestiço',
    sex: 'Macho', size: 'Pequeno', color: 'Creme com extremidades cinzas',
    date: '20/06/2026', neighborhood: 'Rodoviária de Palmas', location: 'Palmas, TO',
    timeAgo: 'há 1h', distance: '1,1 km',
    emoji: '🐱', bg: 'linear-gradient(145deg,#E0F2FE,#BAE6FD)', photo: IMG.foundCat,
    description:
      'Gato jovem de olhos azuis encontrado dentro de uma mochila próxima à rodoviária. Está alerta, dócil e aparentemente saudável.',
    contact: '(63) 9 9000-0005',
  },
  {
    id: 'f4', type: 'found', species: 'Cão', breed: 'SRD',
    sex: 'Macho', size: 'Médio', color: 'Caramelo',
    date: '20/06/2026', neighborhood: 'Jardim Aureny III', location: 'Palmas, TO',
    timeAgo: 'há 4h', distance: '3,2 km',
    emoji: '🐕', bg: 'linear-gradient(145deg,#FEF3C7,#FDE68A)', photo: IMG.foundDog,
    description:
      'Cão caramelo encontrado caminhando sozinho próximo à calçada. Não usava coleira e aparenta estar bem cuidado.',
    contact: '(63) 9 9000-0006',
  },
];

export function animalRegistrationTime(animal: AnimalRecord) {
  const [day, month, year] = animal.date.split('/').map(Number);
  return new Date(year || 0, (month || 1) - 1, day || 1).getTime();
}

/** Fixados primeiro; depois do registro mais recente para o mais antigo. */
export function orderAnimals(animals: AnimalRecord[], pinnedIds: Set<string>) {
  return [...animals].sort((a, b) => {
    const pinDifference = Number(pinnedIds.has(b.id)) - Number(pinnedIds.has(a.id));
    return pinDifference || animalRegistrationTime(b) - animalRegistrationTime(a);
  });
}
