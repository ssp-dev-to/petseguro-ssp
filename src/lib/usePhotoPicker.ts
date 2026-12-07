import { useCallback, useState } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';

/**
 * Seleção de fotos pela galeria (Photo Picker do Android — dispensa
 * permissão de armazenamento). Mantém no máximo `max` imagens.
 */
export function usePhotoPicker(max: number, initial: ImageSourcePropType[] = []) {
  const [photos, setPhotos] = useState<ImageSourcePropType[]>(initial);

  const pick = useCallback(async () => {
    const remaining = max - photos.length;
    if (remaining <= 0) return;
    const result = await launchImageLibrary({ mediaType: 'photo', selectionLimit: remaining, quality: 0.8 });
    const picked = (result.assets ?? []).filter(a => !!a.uri).map(a => ({ uri: a.uri! }));
    if (picked.length) setPhotos(current => [...current, ...picked].slice(0, max));
  }, [max, photos.length]);

  const remove = useCallback((index: number) => {
    setPhotos(current => current.filter((_, i) => i !== index));
  }, []);

  return { photos, pick, remove, setPhotos, canAdd: photos.length < max };
}
