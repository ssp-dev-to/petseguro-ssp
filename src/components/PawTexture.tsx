import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, G, Path, Pattern, Rect, Symbol, Use } from 'react-native-svg';

// Textura institucional (porta de HomePawTexture do protótipo):
// pegadas outline quase invisíveis, distribuídas sem sobreposição
// num ladrilho de 390×800 repetido via <Pattern>.

type Paw = { x: number; y: number; s: number; r: number; o: number };

function buildPaws(): Paw[] {
  const paws: Paw[] = [];
  let seed = 24731;
  let attempts = 0;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  while (paws.length < 130 && attempts < 12000) {
    attempts += 1;
    const candidate = {
      x: 14 + random() * 362,
      y: 14 + random() * 772,
      s: 0.62 + random() * 0.34,
      r: -35 + random() * 70,
      o: 0.11 + random() * 0.025,
    };
    const overlaps = paws.some(p => {
      const minimumDistance = 17 + (candidate.s + p.s) * 8;
      return Math.hypot(candidate.x - p.x, candidate.y - p.y) < minimumDistance;
    });
    if (!overlaps) paws.push(candidate);
  }
  return paws;
}

const ALL_PAWS = buildPaws();

export function PawTexture({ dense = false, zIndex = 0 }: { dense?: boolean; zIndex?: number }) {
  const paws = useMemo(() => (dense ? ALL_PAWS : ALL_PAWS.filter((_, i) => i % 2 === 0)), [dense]);
  const patternId = dense ? 'paw-pattern-dense' : 'paw-pattern-standard';

  return (
    // react-native-svg ignora `opacity` em <Use> dentro de <Pattern>: a
    // opacidade (~0.12 no protótipo) é aplicada ao contêiner inteiro.
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden', zIndex, opacity: 0.12 }]}>
      <Svg width="100%" height="100%">
        <Defs>
          {/* Mesmo path do ícone PawPrint do Lucide */}
          <Symbol id="paw" viewBox="0 0 24 24">
            <G fill="none" stroke="#0066CC" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <Circle cx="11" cy="4" r="2" />
              <Circle cx="18" cy="8" r="2" />
              <Circle cx="20" cy="16" r="2" />
              <Path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
            </G>
          </Symbol>
          <Pattern id={patternId} width="390" height="800" patternUnits="userSpaceOnUse">
            {paws.map((p, i) => (
              <Use
                key={i}
                href="#paw"
                width={24 * p.s}
                height={24 * p.s}
                x={p.x - 12 * p.s}
                y={p.y - 12 * p.s}
                rotation={p.r}
                origin={`${p.x}, ${p.y}`}
                opacity={p.o}
              />
            ))}
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </Svg>
    </View>
  );
}
