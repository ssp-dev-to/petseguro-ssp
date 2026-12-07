import React from 'react';
import { View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FileText, Home, Map, PawPrint, User } from 'lucide-react-native';
import { Text } from '../components/ui/Text';
import { Touchable } from '../components/ui/Touchable';
import { TabScreen } from './types';

// Porta de components/ui/bottom-navigation.tsx + itens definidos em MainApp do protótipo.

const ITEMS: Record<TabScreen, { label: string; Icon: typeof Home; badge?: number }> = {
  map: { label: 'Mapa', Icon: Map },
  requests: { label: 'Registro', Icon: FileText, badge: 2 },
  home: { label: 'Início', Icon: Home },
  'my-pets': { label: 'Pets', Icon: PawPrint },
  profile: { label: 'Perfil', Icon: User },
};

export function BottomNavigation({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ backgroundColor: '#F0F4F8', paddingHorizontal: 12, paddingTop: 8, paddingBottom: 12 + insets.bottom }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          height: 64,
          padding: 6,
          borderRadius: 12,
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: 'rgba(226,232,240,0.8)',
          boxShadow: '0 6px 24px rgba(15,23,42,0.12)',
        }}
      >
        {state.routes.map((route, index) => {
          const item = ITEMS[route.name as TabScreen];
          const isActive = state.index === index;
          const color = isActive ? '#0066CC' : '#64748B';
          return (
            <Touchable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={item.label}
              activeScale={0.96}
              onPress={() => {
                const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!isActive && !event.defaultPrevented) navigation.navigate(route.name);
              }}
              style={{
                flex: 1,
                minWidth: 0,
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 4,
                borderRadius: 12,
                backgroundColor: isActive ? 'rgba(0,102,204,0.10)' : 'transparent',
              }}
            >
              <View style={{ marginBottom: 2 }}>
                <item.Icon size={22} color={color} strokeWidth={isActive ? 2.5 : 2} />
                {item.badge ? (
                  <View
                    style={{
                      position: 'absolute',
                      top: -6,
                      right: -8,
                      height: 16,
                      minWidth: 16,
                      paddingHorizontal: 4,
                      borderRadius: 8,
                      backgroundColor: '#DC2626',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderWidth: 2,
                      borderColor: '#FFFFFF',
                    }}
                  >
                    <Text style={{ fontSize: 9, fontWeight: '700', color: '#FFFFFF', lineHeight: 11 }}>{item.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text
                numberOfLines={1}
                style={{ fontSize: 10, lineHeight: 12, color, fontWeight: isActive ? '700' : '600', opacity: isActive ? 1 : 0.9 }}
              >
                {item.label}
              </Text>
            </Touchable>
          );
        })}
      </View>
    </View>
  );
}
