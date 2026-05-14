import React, { useState } from 'react';
import {
  View, Text, Image, StyleSheet, ScrollView, Modal, TextInput,
  TouchableOpacity, KeyboardAvoidingView, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Testimonial {
  image: any;
  comment: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    image: require('../../../assets/images/Perfil1.png'),
    comment: 'Estou muito feliz com os resultados do tratamento de rejuvenescimento facial na Elysium Beauty. A equipe é extremamente profissional e atenciosa. Recomendo!',
    name: 'Carla Silva',
    role: 'Cliente Satisfeita',
  },
  {
    image: require('../../../assets/images/Perfil2.png'),
    comment: 'Os tratamentos na Elysium Beauty realmente fazem a diferença. Estou muito feliz com os resultados!',
    name: 'Marcos Oliveira',
    role: 'Cliente Fiel',
  },
  {
    image: require('../../../assets/images/Perfil3.png'),
    comment: 'Excelente atendimento e resultados incríveis nos tratamentos estéticos. Recomendo a Elysium Beauty para todos!',
    name: 'Patrícia Santos',
    role: 'Cliente Satisfeita',
  },
  {
    image: require('../../../assets/images/Perfil4.png'),
    comment: 'Profissionais competentes e ambiente acolhedor. Sempre saio da clínica renovado!',
    name: 'Lucas Mendes',
    role: 'Cliente Satisfeito',
  },
  {
    image: require('../../../assets/images/Perfil5.png'),
    comment: 'Eu amo os tratamentos de skincare na Elysium Beauty. Minha pele nunca esteve tão radiante!',
    name: 'Ana Clara',
    role: 'Cliente Satisfeita',
  },
];

const TestimonialScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [testimonialsData, setTestimonialsData] = useState(testimonials);

  const addTestimonial = () => {
    if (newName && newComment) {
      const newTestimonial: Testimonial = {
        image: require('../../../assets/images/Perfil1.png'),
        comment: newComment,
        name: newName,
        role: 'Novo Cliente',
      };
      setTestimonialsData([...testimonialsData, newTestimonial]);
      setModalVisible(false);
      setNewName('');
      setNewComment('');
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  return (
    <LinearGradient
      colors={['#24272B', '#1A1A1A', '#0D0D0D']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.testimonialList}>
        {testimonialsData.map((item, index) => (
          <View key={index} style={styles.testimonialItem}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.quoteIcon}>“</Text>
            <Text style={styles.comment}>{item.comment}</Text>
            <View style={styles.intro}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.role}>{item.role}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ ADICIONAR DEPOIMENTO</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>FEEDBACK DO PROTOCOLO</Text>

            <TextInput
              style={styles.input}
              placeholder="Seu nome"
              placeholderTextColor="#666"
              value={newName}
              onChangeText={setNewName}
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Descreva sua experiência..."
              placeholderTextColor="#666"
              value={newComment}
              onChangeText={setNewComment}
              multiline
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.confirmButton} onPress={addTestimonial}>
                <Text style={styles.buttonText}>ENVIAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>CANCELAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  testimonialList: {
    padding: 20,
    alignItems: 'center',
  },
  testimonialItem: {
    backgroundColor: '#2A2E32', // Grafite escovado
    borderRadius: 4,
    padding: 25,
    marginBottom: 20,
    width: '95%',
    maxWidth: 360,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.4)', // Borda Ouro Champagne
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#007BFF', // Borda Azul Reator Arc
  },
  quoteIcon: {
    fontSize: 50,
    color: 'rgba(0, 123, 255, 0.3)', // Azul Reator Arc sutil
    position: 'absolute',
    top: 5,
    left: 15,
    fontWeight: 'bold',
  },
  comment: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#E0E0E0', // Silver
    textAlign: 'center',
    marginVertical: 12,
    lineHeight: 20,
    letterSpacing: 0.5,
  },
  intro: {
    marginTop: 5,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 10,
    width: '80%',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#C5A059', // Ouro
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  role: {
    fontSize: 11,
    color: '#8E8E93',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    borderRadius: 4,
    marginHorizontal: 30,
    marginBottom: 40,
    alignItems: 'center',
    shadowColor: '#007BFF',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1A1A1A',
    borderRadius: 4,
    padding: 25,
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007BFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(197, 160, 89, 0.3)',
    borderWidth: 1,
    borderRadius: 2,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 15,
    fontSize: 14,
    color: '#E0E0E0',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginTop: 10,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#007BFF',
    padding: 14,
    borderRadius: 2,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#666',
    padding: 14,
    borderRadius: 2,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },
});

export default TestimonialScreen;