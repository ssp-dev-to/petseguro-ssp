import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, PanResponder, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { ChevronRight } from 'lucide-react-native';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { IMG } from '../../assets/images';
import { Screen } from '../../navigation/types';

// Porta de HomeCarousel do protótipo: troca a cada 6 s com fade,
// swipe horizontal para navegar e pausa de 3 s após interação.

const CAROUSEL_SLIDES: Array<{
  img: number;
  alt: string;
  title: string;
  body: string;
  cta: string;
  screen: Screen;
  imageScale?: number;
}> = [
  {
    img: IMG.carousel1,
    alt: 'Dois cães da raça Pug sentados juntos em uma cadeira azul',
    title: '🐾 Como podemos ajudar seu pet hoje?',
    body: 'Encontre serviços, registre ocorrências e ajude a proteger os animais do Tocantins.',
    cta: 'Explorar serviços',
    screen: 'support-points',
  },
  {
    img: IMG.carouselWhiteCat,
    alt: 'Gato branco de olhos azuis descansando em uma área externa',
    title: 'Encontrou um animal sozinho?',
    body: 'Registre as informações e ajude a localizar o tutor com segurança.',
    cta: 'Registrar encontrado',
    screen: 'found-animal',
  },
  {
    img: IMG.carouselEducation,
    alt: 'Pastor-belga usando guia azul enquanto descansa no gramado',
    title: 'Cuidado também se aprende.',
    body: 'Veja orientações sobre passeios seguros, saúde, bem-estar e proteção animal.',
    cta: 'Acessar Educação',
    screen: 'education',
  },
  {
    img: IMG.carousel2,
    alt: 'Dois gatos, um preto e um tigrado, sobre um fundo azul',
    title: 'Cada denúncia pode salvar uma vida.',
    body: 'Denuncie maus-tratos, abandono ou situações de risco com rapidez, segurança e sigilo.',
    cta: 'Fazer denúncia',
    screen: 'new-complaint',
  },
  {
    img: IMG.carouselTravel,
    alt: 'Cão feliz usando uma bandana enquanto observa a paisagem pela janela do carro',
    title: 'Vai sair com seu pet?',
    body: 'Consulte no mapa os pontos de apoio e serviços próximos durante o trajeto.',
    cta: 'Abrir mapa',
    screen: 'map',
  },
  {
    img: IMG.carouselCozyCat,
    alt: 'Gato tigrado aconchegado sobre uma manta floral',
    title: 'Os cuidados do seu pet sempre à mão.',
    body: 'Mantenha identificação, saúde e informações importantes organizadas em um só lugar.',
    cta: 'Acessar Meus Pets',
    screen: 'my-pets',
  },
  {
    img: IMG.carousel3,
    alt: 'Cão pequeno caramelo descansando em uma poltrona',
    title: 'Seu melhor amigo merece voltar para casa.',
    body: 'Cadastre animais desaparecidos ou ajude a identificar animais encontrados pela comunidade.',
    cta: 'Localizar animal',
    screen: 'animal-list',
  },
  {
    img: IMG.carouselCatFriends,
    alt: 'Dois gatos juntos sobre um sofá',
    title: 'Acompanhe ações que fazem diferença.',
    body: 'Veja campanhas de saúde, cidadania e proteção animal em todo o Tocantins.',
    cta: 'Ver campanhas',
    screen: 'campaigns',
  },
  {
    img: IMG.carouselPhones,
    alt: 'Cão atento deitado sobre um piso azulejado',
    imageScale: 1.3,
    title: 'Precisa de ajuda? Saiba para quem ligar.',
    body: 'Encontre contatos de emergência, proteção animal e serviços públicos do Tocantins.',
    cta: 'Ver telefones úteis',
    screen: 'useful-phones',
  },
  {
    img: IMG.carousel4,
    alt: 'Filhote de Yorkshire sentado sobre uma manta azul',
    title: 'Juntos protegemos quem não pode pedir ajuda.',
    body: 'Conectando cidadãos, instituições e órgãos públicos para fortalecer a proteção animal.',
    cta: 'Saiba mais',
    screen: 'about',
  },
];

function Slide({ index }: { index: number }) {
  const s = CAROUSEL_SLIDES[index];
  return (
    <>
      <Image
        source={s.img}
        accessibilityLabel={s.alt}
        resizeMode="cover"
        style={[
          StyleSheet.absoluteFill,
          { width: '100%', height: '100%' },
          s.imageScale ? { transform: [{ scale: s.imageScale }, { translateX: -24 }] } : null,
        ]}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.08) 100%)' },
        ]}
      />
    </>
  );
}

export function HomeCarousel({ navigate }: { navigate: (s: Screen) => void }) {
  const total = CAROUSEL_SLIDES.length;
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (idx: number) => {
      setActive(current => {
        const next = ((idx % total) + total) % total;
        if (next !== current) setPrevious(current);
        return next;
      });
    },
    [total],
  );

  const pauseBriefly = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 3000);
  }, []);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  // Avanço automático a cada 6 s
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => goTo(active + 1), 6000);
    return () => clearTimeout(id);
  }, [active, paused, goTo]);

  const activeRef = useRef(active);
  activeRef.current = active;

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderGrant: () => setPaused(true),
        onPanResponderRelease: (_, g) => {
          if (Math.abs(g.dx) > 40) goTo(activeRef.current + (g.dx < 0 ? 1 : -1));
          pauseBriefly();
        },
        onPanResponderTerminate: () => pauseBriefly(),
      }),
    [goTo, pauseBriefly],
  );

  const slide = CAROUSEL_SLIDES[active];

  return (
    <View style={{ paddingHorizontal: 16, marginBottom: 20, zIndex: 1 }}>
      <View
        {...pan.panHandlers}
        style={{ height: 200, borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.14)', backgroundColor: '#0F172A' }}
      >
        {previous !== null && (
          <View style={StyleSheet.absoluteFill}>
            <Slide index={previous} />
          </View>
        )}
        <Animated.View key={active} entering={FadeIn.duration(500)} style={StyleSheet.absoluteFill}>
          <Slide index={active} />
        </Animated.View>

        {/* Texto sobre os slides */}
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 10, paddingHorizontal: 16, paddingBottom: 14 }}>
          <Text
            display
            style={{
              color: '#FFFFFF',
              fontWeight: '800',
              fontSize: 14,
              lineHeight: 19,
              marginBottom: 4,
              letterSpacing: -0.14,
              textShadowColor: 'rgba(0,0,0,0.5)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 4,
            }}
          >
            {slide.title}
          </Text>
          <Text
            style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: 11,
              lineHeight: 15,
              marginBottom: 12,
              textShadowColor: 'rgba(0,0,0,0.5)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 3,
            }}
          >
            {slide.body}
          </Text>
          <Touchable
            onPress={() => navigate(slide.screen)}
            activeScale={0.95}
            style={{
              alignSelf: 'flex-start',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              height: 32,
              paddingHorizontal: 16,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.95)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.20)',
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#0066CC' }}>{slide.cta}</Text>
            <ChevronRight size={14} color="#0066CC" />
          </Touchable>
        </View>
      </View>

      {/* Indicadores */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 }}>
        {CAROUSEL_SLIDES.map((_, i) => (
          <Touchable
            key={i}
            onPress={() => {
              goTo(i);
              pauseBriefly();
            }}
            accessibilityLabel={`Slide ${i + 1}`}
            hitSlop={6}
            activeScale={1}
            style={{ width: i === active ? 20 : 6, height: 6, borderRadius: 999, backgroundColor: i === active ? '#0066CC' : '#CBD5E1' }}
          />
        ))}
      </View>
    </View>
  );
}
