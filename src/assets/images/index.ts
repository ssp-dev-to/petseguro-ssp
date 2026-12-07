// Imagens do protótipo (antes em src/imports), agora via require() do Metro.

export const IMG = {
  // Carrossel da Home
  carousel1: require('./IMG-20261027-WA0006.jpg'),
  carousel2: require('./IMG-20261027-WA0007.jpg'),
  carousel3: require('./IMG-20261027-WA0008.jpg'),
  carousel4: require('./IMG-20261027-WA0009.jpg'),
  carouselEducation: require('./Pastor_Belga_com_Guia_Azul_no_Gramado.png'),
  carouselPhones: require('./C_o_atento_no_piso_azulejado__1_.png'),
  carouselTravel: require('./C_o_feliz_na_janela_do_carro.png'),
  carouselCozyCat: require('./Gato_tigrado_aconchegado_na_manta_floral.png'),
  carouselWhiteCat: require('./WhatsApp_Image_2026-11-15_at_11.25.58.jpeg'),
  carouselCatFriends: require('./WhatsApp_Image_2026-11-15_at_11.25.58__1_.jpeg'),

  // Campanhas
  campaignVaccination: require('./4-_VACINA.png'),
  campaignCastration: require('./IMG-20261027-WA0007-1.jpg'),
  campaignProtection: require('./maus-tratos.jpg'),
  campaignIdentification: require('./animal_segura.jpg'),

  // Animais / pets
  pet7: require('./image-7.png'), // Rex — cachorro dourado
  pet8: require('./image-8.png'), // Mia — gato branco
  pet10: require('./image-10.png'), // Sem nome — cachorro caramelo
  pet13: require('./image-13.png'), // Romeu — gato preto
  pet14: require('./image-14.png'), // Bob — pinscher preto
  foundCat: require('./image.png'),
  foundDog: require('./image-2.png'),

  // Rede de apoio
  vetAmigos: require('./image-11.png'), // Clínica VetAmigos

  // Onboarding (silhuetas)
  dogProtectionSilhouette: require('./Silhueta_de_cachorro_branco_em_transpar_ncia.png'),
  barkingDogSilhouette: require('./Cachorro_Branco_Uivando_em_Silhueta.png'),
  caringKittensSilhouette: require('./Gatinhos_Brancos_em_Carinho__1_.png'),
} as const;
