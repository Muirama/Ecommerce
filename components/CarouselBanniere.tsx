import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

type Slide = {
  key: number;
  type: 'promo' | 'conseil' | 'cta';
  title?: string;
  subtitle?: string;
  colors: [string, string, ...string[]];
  text?: string;
};

const originalSlides: Slide[] = [
  {
    key: 1,
    type: 'promo',
    title: '🔥 Soldes exclusifs ! Jusqu’à -50%',
    subtitle: 'Valable 24h seulement',
    colors: ['#FF6B6B', '#FF8E53'],
  },
  {
    key: 2,
    type: 'promo',
    title: '✨ Découvrez nos nouveautés',
    subtitle: 'Collections printemps-été 2025',
    colors: ['#FF8E53', '#4ECDC4'],
  },
  {
    key: 3,
    type: 'conseil',
    title: '💡 Conseil du jour',
    text: 'Pensez à vérifier la météo chaque matin pour bien planifier votre journée !',
    colors: ['#4ECDC4', '#556270'],
  },
  {
    key: 4,
    type: 'cta',
    title : 'Notre App est dispo 📲',
    text: ' Téléchargez notre app mobile pour plus d’avantages !',
    colors: ['#556270', '#FF6B6B'],
  },
];

// Duplication pour boucle infinie
const loopedSlides = [
  originalSlides[originalSlides.length - 1],
  ...originalSlides,
  originalSlides[0],
];

const CENTER_INDEX = 1;

export default function CarouselBanniere() {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(CENTER_INDEX);
  const [flatListReady, setFlatListReady] = useState(false);

  // Scroll initial
  useEffect(() => {
    if (flatListReady) {
      flatListRef.current?.scrollToIndex({ index: CENTER_INDEX, animated: false });
    }
  }, [flatListReady]);

  // Auto-scroll
  useEffect(() => {
    if (!flatListReady) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= loopedSlides.length) {
          flatListRef.current?.scrollToIndex({ index: CENTER_INDEX, animated: false });
          return CENTER_INDEX;
        } else {
          flatListRef.current?.scrollToIndex({ index: next, animated: true });
          return next;
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [flatListReady]);

  // Réajustement de position en fin de scroll
  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);

    if (index === 0) {
      flatListRef.current?.scrollToIndex({ index: originalSlides.length, animated: false });
      setCurrentIndex(originalSlides.length);
    } else if (index === loopedSlides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: CENTER_INDEX, animated: false });
      setCurrentIndex(CENTER_INDEX);
    } else {
      setCurrentIndex(index);
    }
  };

  const getItemLayout = (_: any, index: number) => ({
    length: width,
    offset: width * index,
    index,
  });

  const renderSlide = ({ item }: { item: Slide }) => (
    <View style={styles.slide}>
      <LinearGradient
        colors={item.colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.card}
      >
        {item.title && <Text style={styles.title}>{item.title}</Text>}
        {item.subtitle && <Text style={styles.subtitle}>{item.subtitle}</Text>}
        {item.text && <Text style={styles.text}>{item.text}</Text>}
      </LinearGradient>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={loopedSlides}
        keyExtractor={(item, i) => item.key.toString() + '-' + i}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={renderSlide}
        getItemLayout={getItemLayout}
        onLayout={() => setFlatListReady(true)}
        onMomentumScrollEnd={handleScrollEnd}
        initialScrollIndex={CENTER_INDEX}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 140,
    marginTop: 12,
  },
  slide: {
    width,
    height: 140,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flex: 1,
    width: '100%',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: 'white',
    fontSize: 14,
  },
  text: {
    color: 'white',
    fontSize: 14,
    fontStyle: 'italic',
  },
});
