import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  Image,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import {
  Provider as PaperProvider,
  Card,
  Button,
  Avatar,
  TextInput,
  Modal,
  Portal,
} from 'react-native-paper';

import { LinearGradient } from 'expo-linear-gradient';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect } from '@react-navigation/native';

import API_URL from '../../../conf/api';

const { width } = Dimensions.get('window');

interface Agendamento {
  id?: number;
  dataAtendimento: string;
  dthoraAgendamento: string;
  horario: string;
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

const GerenciamentoAgendamentoUser = () => {

  const [visible, setVisible] = useState({
    add: false,
    edit: false,
    delete: false,
  });

  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [currentAgendamento, setCurrentAgendamento] = useState<Agendamento | null>(null);

  const [newAgendamento, setNewAgendamento] = useState<Agendamento>({
    dataAtendimento: '',
    dthoraAgendamento: '',
    horario: '',
    fk_usuario_id: 0,
    fk_servico_id: 0,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [selectedServico, setSelectedServico] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const horarios = [
    '08:00:00',
    '09:00:00',
    '10:00:00',
    '11:00:00',
    '12:00:00',
  ];

  const filteredAgendamentos = agendamentos.filter((item) => {
    const query = searchQuery.toLowerCase();

    return (
      item.tipoServico?.toLowerCase().includes(query) ||
      item.usuarioNome?.toLowerCase().includes(query) ||
      item.dataAtendimento?.toLowerCase().includes(query)
    );
  });

  const fetchAgendamentos = async () => {
    try {
      const email = await AsyncStorage.getItem('userEmail');

      const response = await axios.get(`${API_URL}/agendamentosUser`, {
        params: { email },
      });

      const data = response.data.map((item: any) => ({
        id: item.agendamento_id,
        dataAtendimento: item.dataatendimento,
        dthoraAgendamento: item.dthoraagendamento,
        horario: item.horario,
        usuarioNome: item.usuario_nome,
        tipoServico: item.tiposervico,
        usuarioEmail: item.usuario_email,
        valor: item.valor,
        fk_usuario_id: item.usuario_id,
        fk_servico_id: item.servico_id,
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

  const addAgendamento = async () => {

    if (
      !newAgendamento.dataAtendimento ||
      !newAgendamento.horario ||
      !newAgendamento.fk_servico_id
    ) {
      Alert.alert('JARVIS', 'Por favor, preencha todos os campos do protocolo.');
      return;
    }

    try {

      const userId = await AsyncStorage.getItem('userId');

      await axios.post(`${API_URL}/agendamento/inserir`, {
        dataAtendimento: newAgendamento.dataAtendimento,
        dthoraAgendamento: new Date().toISOString(),
        horario: newAgendamento.horario,
        fk_usuario_id: Number(userId),
        fk_servico_id: newAgendamento.fk_servico_id,
      });

      Alert.alert('Stark Design', 'Upgrade agendado com sucesso.');

      hideModal('add');

      setNewAgendamento({
        dataAtendimento: '',
        dthoraAgendamento: '',
        horario: '',
        fk_usuario_id: 0,
        fk_servico_id: 0,
      });

      fetchAgendamentos();

    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Falha ao processar requisição.');
    }
  };

  const updateAgendamento = async () => {

    if (!currentAgendamento?.id) return;

    try {

      const userId = await AsyncStorage.getItem('userId');

      await axios.put(
        `${API_URL}/agendamento/atualizar/${currentAgendamento.id}`,
        {
          dataatendimento: currentAgendamento.dataAtendimento,
          dthoraAgendamento: currentAgendamento.dthoraAgendamento,
          horario: currentAgendamento.horario,
          fk_usuario_id: Number(userId),
          fk_servico_id: currentAgendamento.fk_servico_id,
        }
      );

      Alert.alert('Stark Design', 'Protocolo recalibrado com sucesso.');

      hideModal('edit');

      fetchAgendamentos();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteAgendamento = async () => {

    if (!currentAgendamento?.id) return;

    try {

      await axios.delete(
        `${API_URL}/agendamento/deletar/${currentAgendamento.id}`
      );

      Alert.alert('JARVIS', 'Agendamento abortado e removido do painel.');

      hideModal('delete');

      fetchAgendamentos();

    } catch (error) {
      console.log(error);
    }
  };

  const showModal = (type: 'add' | 'edit' | 'delete') => {
    setVisible((prev) => ({
      ...prev,
      [type]: true,
    }));
  };

  const hideModal = (type: 'add' | 'edit' | 'delete') => {
    setVisible((prev) => ({
      ...prev,
      [type]: false,
    }));
  };

  const onChangeDate = (_: any, selectedDate?: Date) => {

    if (selectedDate) {

      const formatted = selectedDate.toLocaleDateString('pt-BR');

      setNewAgendamento((prev) => ({
        ...prev,
        dataAtendimento: formatted,
      }));
    }

    setShowDatePicker(false);
  };

  const getStatusColor = () => '#C5A059'; // --stark-gold para status premium

  const getServiceIcon = () => 'shield-check'; // Ícone mais integrado ao tema Stark

  useFocusEffect(
    useCallback(() => {
      fetchAgendamentos();
    }, [])
  );

  useEffect(() => {
    fetchAgendamentos();
    fetchServicos();
  }, []);

  return (
    <PaperProvider>

      <LinearGradient
        colors={['#1A1A1A', '#161616', '#121212']} // Variâncias do --stark-bg
        style={styles.gradient}
      >

        <SafeAreaView style={styles.container}>

          <Image
            source={require('../../../assets/images/logo.png')}
            style={styles.logo}
          />

          <Button
            mode="contained"
            icon="plus"
            style={styles.addButton}
            buttonColor="#007BFF" // --stark-accent-blue (Luz do Reator)
            textColor="#FFFFFF"
            onPress={() => showModal('add')}
          >
            Novo Agendamento
          </Button>

          <TextInput
            label="Pesquisar no Painel"
            mode="outlined"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.search}
            textColor="#E0E0E0" // --stark-text
            outlineColor="#24272B" // --stark-panel
            activeOutlineColor="#007BFF" // --stark-accent-blue
            theme={{ colors: { background: '#24272B', placeholder: '#888' } }}
          />

          <Text style={styles.title}>
            Meus Agendamentos
          </Text>

          <ScrollView showsVerticalScrollIndicator={false}>

            {filteredAgendamentos.map((item) => (

              <Card key={item.id} style={styles.card}>

                <Card.Content>

                  <View style={styles.cardHeader}>

                    <Avatar.Icon
                      size={55}
                      icon={getServiceIcon()}
                      style={{
                        backgroundColor: 'rgba(0, 123, 255, 0.1)', // --stark-accent-blue translúcido
                      }}
                      color="#007BFF" // --stark-accent-blue
                    />

                    <View style={{ marginLeft: 15, flex: 1 }}>

                      <Text style={styles.service}>
                        {item.tipoServico}
                      </Text>

                      <Text style={styles.user}>
                        {item.usuarioNome}
                      </Text>

                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: 'rgba(197, 160, 89, 0.1)', // --stark-gold translúcido
                            borderColor: getStatusColor(),
                            borderWidth: 1,
                          },
                        ]}
                      >
                        <Text style={styles.badgeText}>
                          Ativo
                        </Text>
                      </View>

                    </View>

                  </View>

                  <View style={styles.infoArea}>

                    <Text style={styles.info}>
                      📅 {item.dataAtendimento}
                    </Text>

                    <Text style={styles.info}>
                      🕒 {item.horario}
                    </Text>

                    <Text style={styles.priceInfo}>
                      💰 Custo: R$ {item.valor}
                    </Text>

                  </View>

                </Card.Content>

                <Card.Actions>

                  <Button
                    mode="contained"
                    style={styles.editBtn}
                    buttonColor="#24272B" // --stark-panel
                    textColor="#C5A059" // --stark-gold
                    onPress={() => {
                      setCurrentAgendamento(item);
                      showModal('edit');
                    }}
                  >
                    Editar
                  </Button>

                  <Button
                    mode="contained"
                    style={styles.deleteBtn}
                    buttonColor="rgba(255, 255, 255, 0.05)" // --stark-glass
                    textColor="#FF5252"
                    onPress={() => {
                      setCurrentAgendamento(item);
                      showModal('delete');
                    }}
                  >
                    Cancelar
                  </Button>

                </Card.Actions>

              </Card>

            ))}

          </ScrollView>

          {/* MODAL ADICIONAR */}

          <Portal>

            <Modal
              visible={visible.add}
              onDismiss={() => hideModal('add')}
              contentContainerStyle={styles.modalOverlay}
            >

              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              >

                <View style={styles.modal}>

                  <Text style={styles.modalTitle}>
                    Novo Agendamento
                  </Text>

                  <TouchableOpacity
                    style={styles.dateButton}
                    onPress={() => setShowDatePicker(true)}
                  >

                    <Text style={{ color: '#E0E0E0' }}>
                      {newAgendamento.dataAtendimento || 'Selecionar Data'}
                    </Text>

                  </TouchableOpacity>

                  {showDatePicker && (
                    <DateTimePicker
                      value={new Date()}
                      mode="date"
                      display="default"
                      onChange={onChangeDate}
                    />
                  )}

                  <View style={styles.pickerContainer}>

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

                      <Picker.Item
                        label="Selecione horário"
                        value=""
                        color="#888"
                        style={{ backgroundColor: '#24272B' }}
                      />

                      {horarios.map((hora) => (
                        <Picker.Item
                          key={hora}
                          label={hora}
                          value={hora}
                          color="#E0E0E0"
                          style={{ backgroundColor: '#24272B' }}
                        />
                      ))}

                    </Picker>

                  </View>

                  <View style={styles.pickerContainer}>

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

                      <Picker.Item
                        label="Selecione serviço"
                        value=""
                        color="#888"
                        style={{ backgroundColor: '#24272B' }}
                      />

                      {servicos.map((servico) => (
                        <Picker.Item
                          key={servico.id}
                          label={`${servico.tiposervico} - R$ ${servico.valor}`}
                          value={servico.id}
                          color="#E0E0E0"
                          style={{ backgroundColor: '#24272B' }}
                        />
                      ))}

                    </Picker>

                  </View>

                  <Button
                    mode="contained"
                    buttonColor="#007BFF" // --stark-accent-blue
                    textColor="#FFFFFF"
                    onPress={addAgendamento}
                  >
                    Confirmar Protocolo
                  </Button>

                </View>

              </KeyboardAvoidingView>

            </Modal>

          </Portal>

          {/* MODAL EDITAR */}

          <Portal>

            <Modal
              visible={visible.edit}
              onDismiss={() => hideModal('edit')}
              contentContainerStyle={styles.modalOverlay}
            >

              <View style={styles.modal}>

                <Text style={styles.modalTitle}>
                  Editar Horário
                </Text>

                <View style={styles.pickerContainer}>

                  <Picker
                    selectedValue={currentAgendamento?.horario}
                    style={{ color: '#E0E0E0', backgroundColor: '#24272B' }}
                    dropdownIconColor="#007BFF"
                    onValueChange={(value) =>
                      setCurrentAgendamento((prev) =>
                        prev
                          ? {
                              ...prev,
                              horario: value,
                            }
                          : null
                      )
                    }
                  >

                    {horarios.map((hora) => (
                      <Picker.Item
                        key={hora}
                        label={hora}
                        value={hora}
                        color="#E0E0E0"
                        style={{ backgroundColor: '#24272B' }}
                      />
                    ))}

                  </Picker>

                </View>

                <Button
                  mode="contained"
                  buttonColor="#007BFF" // --stark-accent-blue
                  textColor="#FFFFFF"
                  onPress={updateAgendamento}
                >
                  Atualizar
                </Button>

              </View>

            </Modal>

          </Portal>

          {/* MODAL DELETE */}

          <Portal>

            <Modal
              visible={visible.delete}
              onDismiss={() => hideModal('delete')}
              contentContainerStyle={styles.modalOverlay}
            >

              <View style={styles.modal}>

                <Text style={[styles.modalTitle, { color: '#FF5252' }]}>
                  Deseja abortar o agendamento?
                </Text>

                <Button
                  mode="contained"
                  buttonColor="#FF5252"
                  textColor="#FFF"
                  onPress={deleteAgendamento}
                >
                  Confirmar Cancelamento
                </Button>

              </View>

            </Modal>

          </Portal>

        </SafeAreaView>

      </LinearGradient>

    </PaperProvider>
  );
};

export default GerenciamentoAgendamentoUser;

const styles = StyleSheet.create({

  gradient: {
    flex: 1,
  },

  container: {
    flex: 1,
    padding: 20,
  },

  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },

  addButton: {
    marginBottom: 20,
    borderRadius: 8,
    elevation: 4,
    shadowColor: '#007BFF',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },

  search: {
    marginBottom: 20,
    backgroundColor: '#24272B', // --stark-panel
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#C5A059', // --stark-gold
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1.5,
  },

  card: {
    marginBottom: 15,
    borderRadius: 12,
    backgroundColor: '#24272B', // --stark-panel
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)', // --stark-glass
    borderLeftWidth: 4,
    borderLeftColor: '#007BFF', // --stark-accent-blue
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  service: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E0E0E0', // --stark-text
  },

  user: {
    color: '#888888',
    marginTop: 3,
  },

  badge: {
    alignSelf: 'flex-start',
    marginTop: 8,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  badgeText: {
    color: '#C5A059', // --stark-gold
    fontWeight: 'bold',
    fontSize: 12,
  },

  infoArea: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)', // --stark-glass
    paddingTop: 10,
  },

  info: {
    fontSize: 14,
    marginBottom: 6,
    color: '#E0E0E0', // --stark-text
  },

  priceInfo: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#007BFF', // --stark-accent-blue para destacar valores monetários
  },

  editBtn: {
    flex: 1,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.3)', // Borda sutil dourada
  },

  deleteBtn: {
    flex: 1,
    borderRadius: 8,
  },

  modalOverlay: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },

  modal: {
    width: width * 0.9,
    backgroundColor: '#1A1A1A', // --stark-bg
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#C5A059', // --stark-gold em destaque nas modais
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#C5A059', // --stark-gold
    letterSpacing: 1,
  },

  dateButton: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: '#24272B', // --stark-panel
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#24272B', // --stark-panel
  },

});