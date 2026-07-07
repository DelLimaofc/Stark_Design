import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AboutScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <LinearGradient
      colors={['#24272B', '#1A1A1A', '#0D0D0D']} // Gradiente Industrial de Luxo
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.imageContainer}>
          <Image 
            source={require('../../../assets/images/logo.png')} 
            style={styles.image} 
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Stark Design</Text>

          <View style={styles.infoContainer}>
            <Text style={styles.info}>ESTABLISHED: <Text style={styles.highlight}>2010</Text></Text>
            <Text style={styles.info}>CORE SECTOR: <Text style={styles.highlight}>High-Tech Esthetics</Text></Text>
            <Text style={styles.info}>COMMUNICATIONS: <Text style={styles.highlight}>PT / EN</Text></Text>
            <Text style={styles.info}>HQ LOCATION: <Text style={styles.highlight}>São Paulo, Brazil</Text></Text>
            <Text style={styles.info}>OPERATIONS: <Text style={styles.highlight}>Mon - Sat</Text></Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
            <Text style={styles.buttonText}>MISSION BRIEFING</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>14+</Text>
            <Text style={styles.statText}>Years of Innovation</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>1000+</Text>
            <Text style={styles.statText}>High-End Clients</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>2000+</Text>
            <Text style={styles.statText}>Successful Procedures</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>50+</Text>
            <Text style={styles.statText}>Global Awards</Text>
          </View>
        </View>

        {/* Modal de Saiba Mais - Estilo Stark Interface */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>STARK LEGACY & ELYSIUM</Text>
              <Text style={styles.modalDescription}>
                Na StarkDesign, aplicamos a precisão da engenharia ao cuidado pessoal. 
                Nossa missão é fornecer tratamentos estéticos de elite, utilizando 
                tecnologia de ponta para otimizar o bem-estar e a performance visual de nossos clientes.
              </Text>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>CLOSE INTERFACE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    minHeight: '100%',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    width: '100%',
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    borderRadius: 75,
    borderWidth: 2,
    borderColor: '#007BFF', // Brilho Reator Arc
  },
  content: {
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E0E0E0', // Silver Chrome
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 4,
  },
  infoContainer: {
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 15,
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#C5A059', // Detalhe em Ouro
  },
  info: {
    fontSize: 13,
    color: '#AAA',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  highlight: {
    fontWeight: 'bold',
    color: '#E0E0E0',
  },
  button: {
    backgroundColor: '#007BFF', // Azul do Reator
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 2, // Botão mais quadrado/industrial
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#007BFF',
    shadowRadius: 10,
    shadowOpacity: 0.5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
    paddingBottom: 20,
  },
  statBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // Efeito de vidro
    padding: 15,
    margin: 6,
    borderRadius: 4,
    alignItems: 'center',
    width: '44%',
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.2)', // Borda dourada sutil
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C5A059', // Ouro Champagne
  },
  statText: {
    fontSize: 11,
    textAlign: 'center',
    color: '#888',
    textTransform: 'uppercase',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#1A1A1A',
    padding: 25,
    borderRadius: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 15,
    letterSpacing: 2,
  },
  modalDescription: {
    fontSize: 14,
    textAlign: 'center',
    color: '#E0E0E0',
    lineHeight: 22,
    marginBottom: 25,
  },
  modalButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#C5A059',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 2,
  },
  modalButtonText: {
    color: '#C5A059',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },
});

export default AboutScreen;
