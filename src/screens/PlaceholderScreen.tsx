import React from 'react';
import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Hammer } from 'lucide-react-native';
import { BackBar, EmptyCard, ScreenShell } from '../components/shared';
import { NavProps } from '../navigation/types';
import { PS } from '../theme/tokens';

/** Tela temporária para rotas que ainda não foram migradas do protótipo. */
export function PlaceholderScreen({ goBack }: NavProps) {
  const route = useRoute();
  return (
    <ScreenShell header={<BackBar title="Em migração" onBack={goBack} />}>
      <View style={{ paddingTop: 32 }}>
        <EmptyCard
          icon={<Hammer size={32} color={PS.gray400} />}
          title="Tela em migração"
          body={`A tela "${route.name}" ainda está sendo portada do protótipo para o app nativo.`}
        />
      </View>
    </ScreenShell>
  );
}
