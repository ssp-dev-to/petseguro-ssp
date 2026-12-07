import type { ImageSourcePropType } from 'react-native';
import { IMG } from '../assets/images';

// Pets do usuário (porta de Pet / MY_PETS_INITIAL do protótipo).

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  sex: string;
  color: string;
  weight: string;
  birthday: string;
  emoji: string;
  /** Fundo atrás da foto/emoji (CSS linear-gradient). */
  bg: string;
  photo?: ImageSourcePropType;
  vaccinated: boolean;
  castrated: boolean;
  microchip: string;
  vet: string;
  notes: string;
  missing?: boolean;
}

export const MY_PETS_INITIAL: Pet[] = [
  {
    id: 'p1', name: 'Romeu', species: 'Gato', breed: 'SRD',
    age: '2 anos', sex: 'Macho', color: 'Preto', weight: '4 kg',
    birthday: '14/03/2023', emoji: '🐈‍⬛',
    bg: 'linear-gradient(145deg,#1E293B,#334155)',
    photo: IMG.pet13,
    vaccinated: true, castrated: true, microchip: '',
    vet: '',
    notes: 'Gato calmo e independente. Adora sol e sonecas longas.',
    missing: true,
  },
  {
    id: 'p2', name: 'Bob', species: 'Cão', breed: 'Pinscher',
    age: '8 meses', sex: 'Macho', color: 'Preto e fogo', weight: '3 kg',
    birthday: '10/10/2025', emoji: '🐕',
    bg: 'linear-gradient(145deg,#292524,#44403C)',
    photo: IMG.pet14,
    vaccinated: true, castrated: false, microchip: '',
    vet: '',
    notes: 'Muito esperto e curioso. Adora brincar e fazer novas amizades.',
  },
];
