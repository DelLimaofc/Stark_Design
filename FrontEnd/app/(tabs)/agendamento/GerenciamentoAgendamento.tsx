import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  Platform,
  KeyboardAvoidingView,
  StyleSheet,
  Dimensions,
} from 'react-native';

import {
  Provider as PaperProvider,
  Card,
  Text,
  Button,
  Modal,
  Portal,
  TextInput,
  Avatar,
  IconButton,
} from 'react-native-paper';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import { LinearGradient } from 'expo-linear-gradient';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';

import API_URL from '../../../conf/api'; 

const { width } = Dimensions.get('window');

interface Agendamento {
  id?: number;
  dataAtendimento: string;
  dthoraAgendamento: string;
  horario: string;
  usuario_id?: number;
  servico_id?: number;
  usuarioNome?: string;
  tipoServico?: string;
  usuarioEmail?: string;
  valor?: number;
  fk_usuario_id: number;
  fk_servico_id: number;
}

interface Servico {
  id: number;
  tiposervico: string;
  valor: number;
}

const GerenciamentoAgendamento = () => {
  const [visible, setVisible] = useState({
    addAgendamento: false,
    editAgendamento: false,
    deleteAgendamento: false,
  });

  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [currentAgendamento, setCurrentAgendamento] = useState<Agendamento | null>(null);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServico, setSelectedServico] = useState('');

  const [showDatePicker, setShowDatePicker] = useState(false);

  const [newAgendamento, setNewAgendamento] = useState({
    dataAtendimento: '',
    dthoraAgendamento: '',
    horario: '',
    fk_usuario_id: 0,
    fk_servico_id: 0,
  });

  const horarios = [
    '08:00:00', '09:00:00', '10:00:00', '11:00:00', '12:00:00',
    '13:00:00', '14:00:00', '15:00:00', '16:00:00', '17:00:00', '18:00:00'
  ];

  useEffect(() => {
    fetchAgendamentos();
    fetchServicos();
  }, []);

  const fetchAgendamentos = async () => {
    try {
      const response = await axios.get(`${API_URL}/agendamentos_vw`);

      const data = response.data.map((item: any) => ({
        id: item.agendamento_id,
        dataAtendimento: item.dataatendimento,
        dthoraAgendamento: item.dthoraagendamento,
        horario: item.horario,
        usuarioNome: item.usuario_nome,
        usuarioEmail: item.usuario_email,
        tipoServico: item.tiposervico,
        valor: item.valor,
        usuario_id: item.usuario_id,
        servico_id: item.servico_id,
      }));

      setAgendamentos(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchServicos = async () => {
    try {
      const response = await axios.get(`${API_URL}/servicos`);
      setServicos(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredAgendamentos = agendamentos.filter((item) => {
    const query = searchQuery.toLowerCase();
    return (
      item.usuarioNome?.toLowerCase().includes(query) ||
      item.tipoServico?.toLowerCase().includes(query) ||
      item.usuarioEmail?.toLowerCase().includes(query) ||
      item.dataAtendimento?.toLowerCase().includes(query)
    );
  });

  const showModal = (type: 'addAgendamento' | 'editAgendamento' | 'deleteAgendamento') => {
    setVisible({ ...visible, [type]: true });
  };

  const hideModal = (type: 'addAgendamento' | 'editAgendamento' | 'deleteAgendamento') => {
    setVisible({ ...visible, [type]: false });
  };

  const onChangeDate = (event: any, date?: Date) => {
    if (date) {
      const formattedDate = date.toLocaleDateString('pt-BR');
      setNewAgendamento((prev) => ({
        ...prev,
        dataAtendimento: formattedDate,
      }));
    }
    setShowDatePicker(false);
  };

  const addAgendamento = async () => {
    if (!newAgendamento.dataAtendimento || !newAgendamento.horario || !newAgendamento.fk_servico_id) {
      Alert.alert('JARVIS', 'Por favor, preencha todos os parâmetros do protocolo.');
      return;
    }

    try {
      const userId = await AsyncStorage.getItem('userId');
      const [day, month, year] = newAgendamento.dataAtendimento.split('/');

      const payload = {
        dataAtendimento: `${year}-${month}-${day}`,
        dthoraAgendamento: new Date().toISOString(),
        horario: newAgendamento.horario,
        fk_usuario_id: Number(userId),
        fk_servico_id: newAgendamento.fk_servico_id,
      };

      await axios.post(`${API_URL}/agendamento/inserir`, payload);
      Alert.alert('Stark Design', 'Protocolo ativado e cadastrado com sucesso.');
      hideModal('addAgendamento');

      setNewAgendamento({
        dataAtendimento: '',
        dthoraAgendamento: '',
        horario: '',
        fk_usuario_id: 0,
        fk_servico_id: 0,
      });
      setSelectedServico('');
      fetchAgendamentos();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAgendamento = async () => {
    if (!currentAgendamento?.id) return;

    try {
      await axios.delete(`${API_URL}/agendamento/deletar/${currentAgendamento.id}`);
      Alert.alert('JARVIS', 'Protocolo abortado e limpo da memória ativa.');
      hideModal('deleteAgendamento');
      fetchAgendamentos();
    } catch (error) {
      console.log(error);
    }
  };

  const getServiceIcon = (serviceType: string) => {
    const type = serviceType.toLowerCase();
    if (type.includes('mark i')) return 'content-cut';
    if (type.includes('aerofólio')) return 'face-man-profile';
    if (type.includes('chassis')) return 'eye-outline';
    if (type.includes('vingador')) return 'weather-pour-lazy';
    if (type.includes('nano')) return 'biometric';
    if (type.includes('titânio')) return 'shield-check';
    if (type.includes('iron man')) return 'lightning-bolt';
    return 'mustache';
  };

  return (
    <LinearGradient
      colors={['#1A1A1A', '#151719', '#121212']} // --stark-bg gradativo
      style={styles.gradientBackground}
    >
      <PaperProvider>
        <SafeAreaView style={styles.container}>
          <Image
            source={require('../../../assets/images/logo.png')}
            style={styles.image}
          />

          <Button
            icon="shield-plus"
            mode="contained"
            style={styles.addButton}
            buttonColor="#007BFF" // --stark-accent-blue (Luz do Reator)
            textColor="#FFFFFF"
            onPress={() => showModal('addAgendamento')}
          >
            Iniciar Novo Protocolo
          </Button>

          <TextInput
            label="Filtrar Painel de Controle..."
            mode="outlined"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
            outlineColor="#C5A059" // --stark-gold
            activeOutlineColor="#007BFF" // --stark-accent-blue
            theme={{ colors: { background: '#24272B', text: '#E0E0E0', placeholder: '#888' } }}
            textColor="#E0E0E0" // --stark-text
            left={<TextInput.Icon icon="magnify" color="#007BFF" />}
          />

          <View style={styles.titleContainer}>
            <Text style={styles.tableTitle}>
              Protocolos Ativos - Stark Design
            </Text>
            <Text style={styles.tableSubtitle}>
              {filteredAgendamentos.length} upgrades operacionais em execução
            </Text>
          </View>

          <ScrollView
            contentContainerStyle={styles.cardsContainer}
            showsVerticalScrollIndicator={false}
          >
            {filteredAgendamentos.map((agendamento, index) => (
              <Card
                key={agendamento.id}
                style={[
                  styles.card,
                  index % 2 === 0 ? styles.cardEven : styles.cardOdd,
                ]}
              >
                <Card.Content style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <Avatar.Icon
                      size={52}
                      icon={getServiceIcon(agendamento.tipoServico || '')}
                      color="#FFFFFF"
                      style={styles.serviceAvatar}
                    />

                    <View style={styles.agendamentoInfo}>
                      <Text style={styles.serviceName}>
                        {agendamento.tipoServico}
                      </Text>
                      <Text style={styles.userName}>
                        Piloto: {agendamento.usuarioNome}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardDetails}>
                    <Text style={styles.detailValue}>
                      📅 Data Estelar: {agendamento.dataAtendimento}
                    </Text>
                    <Text style={styles.detailValue}>
                      🕒 Janela Temporal: {agendamento.horario}
                    </Text>
                    <Text style={styles.detailValue}>
                      📧 Identificador: {agendamento.usuarioEmail}
                    </Text>
                    <Text style={styles.priceValue}>
                      💰 Custo do Upgrade: R$ {agendamento.valor}
                    </Text>
                  </View>
                </Card.Content>

                <Card.Actions style={styles.cardActions}>
                  <Button
                    mode="text"
                    style={styles.editButton}
                    textColor="#C5A059" // --stark-gold
                    onPress={() => {
                      setCurrentAgendamento(agendamento);
                      showModal('editAgendamento');
                    }}
                  >
                    Recalibrar
                  </Button>

                  <Button
                    mode="contained"
                    style={styles.deleteButton}
                    buttonColor="rgba(255, 255, 255, 0.05)" // --stark-glass
                    textColor="#FF5252"
                    onPress={() => {
                      setCurrentAgendamento(agendamento);
                      showModal('deleteAgendamento');
                    }}
                  >
                    Abortar
                  </Button>
                </Card.Actions>
              </Card>
            ))}
          </ScrollView>

          {/* MODAL ADICIONAR PROTOCOLO */}
          <Portal>
            <Modal
              visible={visible.addAgendamento}
              onDismiss={() => hideModal('addAgendamento')}
              contentContainerStyle={styles.modalOverlay}
            >
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              >
                <View style={styles.modalContainer}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>
                      Configurar Novo Protocolo
                    </Text>
                  </View>

                  <View style={styles.modalContent}>
                    <TouchableOpacity
                      style={styles.dateButton}
                      onPress={() => setShowDatePicker(true)}
                    >
                      <View style={styles.dateButtonContent}>
                        <Text style={styles.dateButtonText}>
                          {newAgendamento.dataAtendimento || 'Definir Data Star'}
                        </Text>
                        <IconButton icon="calendar-clock" iconColor="#007BFF" />
                      </View>
                    </TouchableOpacity>

                    {showDatePicker && (
                      <DateTimePicker
                        value={new Date()}
                        mode="date"
                        display="default"
                        onChange={onChangeDate}
                      />
                    )}

                    <View style={styles.pickerWrapper}>
                      <Picker
                        selectedValue={newAgendamento.horario}
                        style={{ color: '#E0E0E0', backgroundColor: '#24272B' }}
                        dropdownIconColor="#007BFF"
                        onValueChange={(value) =>
                          setNewAgendamento((prev) => ({
                            ...prev,
                            horario: value,
                          }))
                        }
                      >
                        <Picker.Item label="Janela Horária" value="" color="#888" />
                        {horarios.map((item) => (
                          <Picker.Item key={item} label={item} value={item} color="#E0E0E0" />
                        ))}
                      </Picker>
                    </View>

                    <View style={styles.pickerWrapper}>
                      <Picker
                        selectedValue={selectedServico}
                        style={{ color: '#E0E0E0', backgroundColor: '#24272B' }}
                        dropdownIconColor="#007BFF"
                        onValueChange={(value) => {
                          setSelectedServico(value);
                          setNewAgendamento((prev) => ({
                            ...prev,
                            fk_servico_id: Number(value),
                          }));
                        }}
                      >
                        <Picker.Item label="Menu Stark Design" value="" color="#888" />
                        {servicos.map((servico) => (
                          <Picker.Item
                            key={servico.id}
                            label={`${servico.tiposervico} - R$ ${servico.valor}`}
                            value={servico.id}
                            color="#E0E0E0"
                          />
                        ))}
                      </Picker>
                    </View>
                  </View>

                  <View style={styles.modalFooter}>
                    <Button
                      mode="contained"
                      style={styles.modalActionButton}
                      buttonColor="#007BFF" // --stark-accent-blue
                      textColor="#FFFFFF"
                      onPress={addAgendamento}
                    >
                      Inicializar Upgrade
                    </Button>
                  </View>
                </View>
              </KeyboardAvoidingView>
            </Modal>
          </Portal>
        </SafeAreaView>
      </PaperProvider>
    </LinearGradient>
  );
};

export default GerenciamentoAgendamento;

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  image: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 15,
  },
  addButton: {
    borderRadius: 8,
    marginBottom: 20,
    paddingVertical: 4,
  },
  searchInput: {
    marginBottom: 20,
    backgroundColor: '#24272B', // --stark-panel
  },
  titleContainer: {
    backgroundColor: '#24272B', // --stark-panel
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)', // --stark-glass
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
  },
  tableTitle: {
    color: '#C5A059', // --stark-gold
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tableSubtitle: {
    color: '#E0E0E0', // --stark-text
    textAlign: 'center',
    marginTop: 4,
    fontSize: 13,
  },
  cardsContainer: {
    paddingBottom: 20,
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#24272B', // --stark-panel
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  cardEven: {
    borderLeftWidth: 3,
    borderLeftColor: '#007BFF', // --stark-accent-blue
  },
  cardOdd: {
    borderLeftWidth: 3,
    borderLeftColor: '#C5A059', // --stark-gold
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceAvatar: {
    marginRight: 14,
    backgroundColor: '#007BFF', // --stark-accent-blue
  },
  agendamentoInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E0E0E0', // --stark-text
  },
  userName: {
    color: '#C5A059', // --stark-gold
    marginTop: 2,
    fontSize: 13,
  },
  cardDetails: {
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)', // --stark-glass
    paddingTop: 12,
  },
  detailValue: {
    color: '#E0E0E0', // --stark-text
    fontSize: 13,
  },
  priceValue: {
    color: '#007BFF', // --stark-accent-blue
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 4,
  },
  cardActions: {
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 0,
  },
  editButton: {
    flex: 1,
    marginRight: 8,
  },
  deleteButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 8,
  },
  modalOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    flex: 1,
  },
  modalContainer: {
    width: width * 0.9,
    backgroundColor: '#1A1A1A', // --stark-bg
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#C5A059', // --stark-gold
    overflow: 'hidden',
  },
  modalHeader: {
    backgroundColor: '#24272B', // --stark-panel
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#C5A059', // --stark-gold
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalContent: {
    padding: 20,
    gap: 16,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#C5A059', // --stark-gold
    borderRadius: 8,
    backgroundColor: '#24272B', // --stark-panel
  },
  dateButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    minHeight: 50,
  },
  dateButtonText: {
    color: '#E0E0E0', // --stark-text
    fontSize: 15,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#24272B', // --stark-panel
  },
  modalFooter: {
    padding: 20,
    paddingTop: 0,
  },
  modalActionButton: {
    borderRadius: 8,
    paddingVertical: 2,
  },
});