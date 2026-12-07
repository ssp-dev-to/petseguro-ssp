import React from 'react';
import { StatusBar } from 'react-native';
import { useIsFocused } from '@react-navigation/native';

/**
 * Define o estilo da barra de status apenas enquanto a tela está em foco.
 * Use "light" em telas com cabeçalho escuro (gradientes azuis/vermelhos).
 */
export function FocusStatusBar({ style }: { style: 'light' | 'dark' }) {
  const focused = useIsFocused();
  return focused ? (
    <StatusBar barStyle={style === 'light' ? 'light-content' : 'dark-content'} />
  ) : null;
}
