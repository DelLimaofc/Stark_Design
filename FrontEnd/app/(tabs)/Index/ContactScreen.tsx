import React from "react";
import { View, Text, TextInput, TouchableOpacity, Linking, ScrollView, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

// Componente reutilizável de fundo com degradê - Estilo Stark Industries
interface GradientProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const BackgroundGradient: React.FC<GradientProps> = ({ children, style }) => (
  <LinearGradient
    colors={['#24272B', '#1A1A1A', '#0D0D0D']} // Paleta Industrial Escura
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={[styles.gradient, style]}
  >
    {children}
  </LinearGradient>
);

// Tela de Contato
const ContactScreen = () => {
  return (
    <BackgroundGradient>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>
          <Text style={styles.brand}>ELYSIUM BEAUTY</Text>
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>COMMS CENTER</Text>
          <Text style={styles.sectionText}>
            Entre em contato para mais informações sobre nossos protocolos de estética e alta performance.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SECURE PHONE:</Text>
          <Text style={styles.sectionText}>+123-456-789</Text>
          <Text style={styles.sectionText}>+111-222-333</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ENCRYPTED EMAIL:</Text>
          <Text style={styles.sectionText}>info@elysiumbeauty.com</Text>
          <Text style={styles.sectionText}>appointments@elysiumbeauty.com</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SOCIAL NETWORK:</Text>
          <Text
            style={styles.link}
            onPress={() => Linking.openURL("https://www.instagram.com/elysiumbeauty")}
          >
            instagram.com/elysiumbeauty
          </Text>
          <Text
            style={styles.link}
            onPress={() => Linking.openURL("https://www.facebook.com/elysiumbeauty")}
          >
            facebook.com/elysiumbeauty
          </Text>
        </View>

        {/* Inputs com estilo futurista */}
        <TextInput 
          style={styles.input} 
          placeholder="NOME" 
          placeholderTextColor="#666" 
        />
        <TextInput
          style={styles.input}
          placeholder="EMAIL"
          keyboardType="email-address"
          placeholderTextColor="#666"
        />
        <TextInput 
          style={styles.input} 
          placeholder="ASSUNTO" 
          placeholderTextColor="#666" 
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="MENSAGEM"
          multiline
          placeholderTextColor="#666"
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>TRANSMITIR MENSAGEM</Text>
        </TouchableOpacity>
      </ScrollView>
    </BackgroundGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    letterSpacing: 3,
  },
  brand: {
    color: "#E0E0E0", // Silver Chrome
  },
  section: {
    marginBottom: 20,
    paddingLeft: 10,
    borderLeftWidth: 2,
    borderLeftColor: '#C5A059', // Detalhe em Ouro
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007BFF", // Azul Reator Arc
    letterSpacing: 1,
    marginBottom: 5,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#C5A059", // Gold Accent
    textTransform: "uppercase",
  },
  sectionText: {
    fontSize: 14,
    color: "#AAA",
    marginTop: 5,
  },
  link: {
    fontSize: 14,
    color: "#007BFF",
    marginTop: 8,
    textDecorationLine: "none",
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: "rgba(197, 160, 89, 0.3)", // Borda dourada sutil
    backgroundColor: "rgba(255, 255, 255, 0.05)", // Glassmorphism
    padding: 12,
    borderRadius: 2,
    marginBottom: 12,
    fontSize: 14,
    color: "#E0E0E0",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007BFF", // Azul Vibrante Reator Arc
    padding: 18,
    borderRadius: 2,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#007BFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});

export default ContactScreen;
