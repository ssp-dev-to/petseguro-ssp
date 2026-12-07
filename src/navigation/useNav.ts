import { useMemo } from 'react';
import { CommonActions, StackActions, useNavigation, useRoute } from '@react-navigation/native';
import { MAIN_TABS, NavProps, Params, Screen, TabScreen } from './types';

/** Telas de pré-autenticação: ao sair delas para o app, a pilha é reiniciada. */
const PRE_AUTH: Screen[] = ['splash', 'onboarding', 'login', 'register', 'forgot-password', 'permissions'];

const isTab = (s: Screen): s is TabScreen => (MAIN_TABS as Screen[]).includes(s);

/**
 * Adapta o React Navigation à API usada pelas telas do protótipo:
 * navigate(tela, params), goBack() e params.
 */
export function useNav(): NavProps {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  return useMemo<NavProps>(
    () => ({
      params: route.params,
      goBack: () => {
        if (navigation.canGoBack()) navigation.goBack();
      },
      navigate: (screen: Screen, params?: Params) => {
        if (isTab(screen)) {
          const currentIsPreAuth = PRE_AUTH.includes(route.name as Screen);
          if (currentIsPreAuth) {
            // Entrou no app: a pilha de login não deve voltar com o botão "voltar".
            navigation.dispatch(
              CommonActions.reset({ index: 0, routes: [{ name: 'main', params: { screen, params } }] }),
            );
          } else {
            navigation.navigate('main', { screen, params });
          }
          return;
        }
        if (screen === 'login' && !PRE_AUTH.includes(route.name as Screen)) {
          // Sair da conta: volta ao login sem histórico do app.
          navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'login', params }] }));
          return;
        }
        if (route.name === 'splash') {
          navigation.dispatch(StackActions.replace(screen, params));
          return;
        }
        navigation.dispatch(StackActions.push(screen, params));
      },
    }),
    [navigation, route.name, route.params],
  );
}
