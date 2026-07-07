import React, { useState, useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Text, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const texts = [
  'Mark I',
  'Ajuste de Chassis',
  'Protocolo Vingador',
  'Descontaminação Nano',
  'Revestimento de Titânio',
  'Iniciativa Iron Man',
];

export default function HomeScreen() {
  const [index, setIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.delay(1500),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIndex((prevIndex) => (prevIndex + 1) % texts.length);
      });
    };

    animate();
  }, [index]);

  return (
    <LinearGradient
      colors={['#0D0D0D', '#1A1A1A', '#001A33']} // Antracite para azul profundo (Base Tech)
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.image}
        />
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.title}>Bem-vindo à Stark Design!</Text>
        <Text style={styles.subtitle}>Especialistas em</Text>
        
        <View style={styles.carouselContainer}>
          <Animated.Text style={[styles.typingText, { opacity: fadeAnim }]}>
            {texts[index]}
          </Animated.Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#0D0D0D',
  },
  imageWrapper: {
    borderRadius: 100,
    padding: 3,
    backgroundColor: '#C5A059', // Glow Dourado de Luxo ao redor da logo
    marginBottom: 35,
    elevation: 25,
    shadowColor: '#007BFF', // Sombra projetada em Azul Reator Arc
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
  },
  image: {
    width: 170,
    height: 170,
    borderRadius: 85,
    resizeMode: 'cover',
    borderWidth: 3,
    borderColor: '#121212',
  },
  textContainer: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF', // Branco Puro (Contraste Máximo)
    marginBottom: 6,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 25,
    color: '#8E8E93', // Prata Metálico / Cinza Espacial
    textTransform: 'uppercase',
    letterSpacing: 3,
    textAlign: 'center',
  },
  carouselContainer: {
    width: '80%',
    backgroundColor: 'rgba(0, 123, 255, 0.06)', // Fundo sutil tecnológico translúcido
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(0, 123, 255, 0.4)', // Borda energizada em Azul Reator
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 55,
  },
  typingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007BFF', // Texto iluminado com a cor do reator
    textAlign: 'center',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});