import React, { useState, useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Text, Image, } from 'react-native';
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
      colors={['#0D0D0D', '#1A1A1A', '#002D5E']} // Antracite para azul profundo (Base Tech)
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
        <Text style={styles.title}>Bem-vindo à Stark Desing!</Text>
        <Text style={styles.subtitle}>Nós Somos Especialistas em</Text>
        
        <LinearGradient
          colors={['#007BFF', '#00C2FF']} // Gradiente Azul Reator Arc
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientText}
        >
          <Animated.Text style={[styles.typingText, { opacity: fadeAnim }]}>
            {texts[index]}
          </Animated.Text>
        </LinearGradient>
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
  },
  imageWrapper: {
    borderRadius: 100,
    padding: 3,
    backgroundColor: '#007BFF', // Glow do Reator ao redor da logo
    marginBottom: 30,
    elevation: 20,
    shadowColor: '#007BFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
  },
  image: {
    width: 180,
    height: 180,
    borderRadius: 90,
    resizeMode: 'cover',
    borderWidth: 2,
    borderColor: '#1A1A1A',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF', // Branco Puro (Contraste Máximo)
    marginBottom: 5,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '400',
    marginBottom: 20,
    color: '#8E8E93', // Prata Metálico/Cinza Espacial
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  gradientText: {
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  typingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
});