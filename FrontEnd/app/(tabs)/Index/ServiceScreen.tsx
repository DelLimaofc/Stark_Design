import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

// Importa suas telas filhas
import Login from '../usuario/Login';
import CadastroAtendimento from '../agendamento/CadastroAtendimento';
import GerenciamentoAgendamento from '../agendamento/GerenciamentoAgendamento';

interface ServiceItemProps {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  title: string;
  description: string;
}

type ViewKey = 'services' | 'login' | 'cadastro' | 'gerenciamento' | null;

export default function ServicesScreen() {
  const [modalView, setModalView] = useState<ViewKey>(null);

  const handleAgendar = async () => {
    const userType = await AsyncStorage.getItem('userType');

    // Fecha o modal atual (caso esteja aberto)
    setModalView(null);

    // Aguarda 300ms para garantir que o modal anterior se feche
    setTimeout(() => {
      if (userType === '1') setModalView('cadastro');
      else if (userType === '0') setModalView('gerenciamento');
      else setModalView('login');
    }, 300);
  };

  const renderModalContent = () => {
    switch (modalView) {
      case 'login':
        return <Login />;
      case 'cadastro':
        return <CadastroAtendimento />;
      case 'gerenciamento':
        return <GerenciamentoAgendamento />;
      default:
        return null;
    }
  };

  return (
    <>
      <LinearGradient
        colors={['#24272B', '#1A1A1A', '#0D0D0D']}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.serviceContainer}>
          <View style={styles.serviceContainer}>
            <ServiceItem
              icon="search"
              title="Tratamentos Faciais Avançados"
              description="Nossos tratamentos faciais incluem limpeza de pele profunda, peelings químicos, microagulhamento, laser facial, radiofrequência e hidratação facial intensiva."
            />
            <ServiceItem
              icon="heart"
              title="Tratamentos Corporais"
              description="Oferecemos massagens terapêuticas, lipocavitação, criolipólise, radiofrequência corporal, endermologia e envoltórios corporais para desintoxicação e hidratação."
            />
            <ServiceItem
              icon="cut"
              title="Tratamentos Capilares"
              description="Nossos tratamentos capilares incluem mesoterapia, terapia com LED, PRP capilar, detox capilar, hidratação e nutrição profunda dos fios."
            />
            <ServiceItem
              icon="stethoscope"
              title="Podologia"
              description="Oferecemos tratamento de calos e calosidades, cuidados com unhas encravadas, tratamento de micoses, reflexologia podal, hidratação e esfoliação dos pés e tratamento para pés diabéticos."
            />
            <ServiceItem
              icon="leaf"
              title="Bem-Estar e Terapias Alternativas"
              description="Nossos serviços incluem aromaterapia, acupuntura estética, terapia com pedras quentes, reflexologia, reiki e meditação guiada."
            />
            <ServiceItem
              icon="cut"
              title="Estética e Remodelação"
              description="Oferecemos depilação a laser, tratamentos para estrias e cicatrizes, tratamentos para flacidez, bronzeamento artificial, clareamento de áreas específicas e esfoliação corporal."
            />
          </View>          
        </ScrollView>
        
        <View style={styles.fixedButtonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleAgendar}>
              <Text style={styles.buttonText}>INICIAR AGENDAMENTO</Text>
            </TouchableOpacity>
          </View>
      </LinearGradient>

      <Modal
        visible={modalView !== null}
        animationType="slide"
        onRequestClose={() => setModalView(null)}
      >
        <View style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
          {/* Botão de Voltar */}
          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: '#1A1A1A',
              flexDirection: 'row',
              alignItems: 'center',
              borderBottomWidth: 1,
              borderBottomColor: '#007BFF'
            }}
            onPress={() => setModalView(null)}
          >
            <FontAwesome name="arrow-left" size={20} color="#007BFF" />
            <Text style={{ color: '#007BFF', marginLeft: 10, fontSize: 16, fontWeight: 'bold' }}>VOLTAR AO SISTEMA</Text>
          </TouchableOpacity>

          {/* Conteúdo do Modal */}
          <View style={{ flex: 1 }}>{renderModalContent()}</View>
        </View>
      </Modal>

    </>
  );
}

// Componente ServiceItem
export function ServiceItem({ icon, title, description }: ServiceItemProps) {
  return (
    <LinearGradient
      colors={['#2A2E32', '#141414']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.serviceItem}
    >
      <View style={styles.iconContainer}>
        <FontAwesome name={icon} size={30} color="#007BFF" />
      </View>
      <Text style={styles.serviceTitle}>{title}</Text>
      <Text style={styles.serviceDescription}>{description}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  serviceContainer: {
    padding: 20,
    paddingBottom: 100,
    alignItems: 'center'
  },
  fixedButtonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 4,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#007BFF',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 15,
    elevation: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 2,
  },
  serviceItem: {
    padding: 25,
    marginBottom: 20,
    borderRadius: 4,
    alignItems: 'center',
    width: '100%',
    maxWidth: 350,
    borderWidth: 1,
    borderColor: 'rgba(0, 123, 255, 0.2)',
    elevation: 4,
  },
  iconContainer: {
    marginBottom: 15,
    backgroundColor: 'rgba(0, 123, 255, 0.1)',
    padding: 15,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C5A059', // Destaque Ouro
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  serviceDescription: {
    fontSize: 14,
    color: '#B0B0B0',
    textAlign: 'center',
    lineHeight: 20,
  },
});
