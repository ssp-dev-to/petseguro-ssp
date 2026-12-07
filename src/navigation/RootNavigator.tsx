import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigation } from './BottomNavigation';
import { useNav } from './useNav';
import { MAIN_TABS, NavProps, Screen, TabScreen } from './types';
import { SCREENS, TAB_SCREENS } from './registry';
import { PS } from '../theme/tokens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/** Injeta navigate/goBack/params (API do protótipo) na tela. */
function withNav(Component: React.ComponentType<NavProps>) {
  function Wrapped() {
    const nav = useNav();
    return <Component {...nav} />;
  }
  Wrapped.displayName = `withNav(${Component.displayName ?? Component.name ?? 'Screen'})`;
  return Wrapped;
}

const wrappedTabs = Object.fromEntries(
  MAIN_TABS.map(t => [t, withNav(TAB_SCREENS[t])]),
) as unknown as Record<TabScreen, React.ComponentType>;

const wrappedScreens = Object.fromEntries(
  Object.entries(SCREENS).map(([name, C]) => [name, withNav(C as React.ComponentType<NavProps>)]),
) as Record<string, React.ComponentType>;

function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="home"
      tabBar={props => <BottomNavigation {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: PS.gray50 } }}
    >
      {MAIN_TABS.map(t => (
        <Tab.Screen key={t} name={t} component={wrappedTabs[t]} />
      ))}
    </Tab.Navigator>
  );
}

export function RootNavigator({ initialRoute = 'splash' }: { initialRoute?: Screen }) {
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: PS.gray50 } }}
    >
      <Stack.Screen name="main" component={MainTabs} />
      {Object.entries(wrappedScreens).map(([name, C]) => (
        <Stack.Screen key={name} name={name} component={C} />
      ))}
    </Stack.Navigator>
  );
}
