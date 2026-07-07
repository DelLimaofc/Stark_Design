import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
  Dimensions,
} from 'react-native';

import {
  Provider as PaperProvider,
  TextInput,
  Modal,
  Portal,
  IconButton,
  Button,
  Text,
  Menu,
  Card,
  Avatar,
} from 'react-native-paper';

import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';

import API_URL from '../../../conf/api';

const { width } = Dimensions.get('window');

interface Servico {
  id?: string;
  tiposervico: string;
  valor: string;
}

const GerenciamentoServico = () => {

  const [visible, setVisible] = useState({
    addService: false,
    editService: false,
    deleteService: false,
  });

  const [services, setServices] = useState<Servico[]>([]);
  const [currentService, setCurrentService] = useState<Servico | null>(null);

  const [newService, setNewService] = useState<Servico>({
    tiposervico: '',
    valor: '',
  });

  const [visibleMenu, setVisibleMenu] = useState(false);
  const [campo1, setCampo1] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const options = [
    'Tratamentos Faciais',
    'Tratamentos Corporais',
    'Tratamentos Capilares',
    'Podologia',
    'Bem-estar e Terapias Alternativas',
  ];

  const filteredServices = services.filter((service) => {

    const query = searchQuery.toLowerCase();

    return (
      service.tiposervico.toLowerCase().includes(query) ||
      service.valor.toLowerCase().includes(query)
    );
  });

  const fetchServices = async () => {

    try {

      const response = await axios.get(`${API_URL}/servicos`);

      setServices(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const addService = async () => {

    if (!newService.tiposervico || !newService.valor) {

      Alert.alert(
        'Campos obrigatórios',
        'Preencha todos os campos'
      );

      return;
    }

    try {

      await axios.post(
        `${API_URL}/servico/inserir`,
        newService
      );

      Alert.alert(
        'Sucesso',
        'Serviço adicionado'
      );

      setNewService({
        tiposervico: '',
        valor: '',
      });

      setCampo1('');

      hideModal('addService');

      fetchServices();

    } catch (error) {

      console.log(error);
    }
  };

  const updateService = async () => {

    if (!currentService?.id) return;

    try {

      await axios.put(
        `${API_URL}/servico/atualizar/${currentService.id}`,
        currentService
      );

      Alert.alert(
        'Sucesso',
        'Serviço atualizado'
      );

      hideModal('editService');

      fetchServices();

    } catch (error) {

      console.log(error);
    }
  };

  const deleteService = async () => {

    if (!currentService?.id) return;

    try {

      await axios.delete(
        `${API_URL}/servico/deletar/${currentService.id}`
      );

      Alert.alert(
        'Sucesso',
        'Serviço removido'
      );

      hideModal('deleteService');

      fetchServices();

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchServices();

  }, []);

  const showModal = (
    type: 'addService' | 'editService' | 'deleteService'
  ) => {

    setVisible((prev) => ({
      ...prev,
      [type]: true,
    }));
  };

  const hideModal = (
    type: 'addService' | 'editService' | 'deleteService'
  ) => {

    setVisible((prev) => ({
      ...prev,
      [type]: false,
    }));
  };

  const formatCurrency = (value: string) => {

    if (!value) return 'R$ 0,00';

    const number =
      parseFloat(value.replace(/\D/g, '')) / 100;

    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(number);
  };

  const getServiceIcon = (serviceType: string) => {

    const icons: { [key: string]: string } = {
      'Tratamentos Faciais': 'face-woman',
      'Tratamentos Corporais': 'human',
      'Tratamentos Capilares': 'content-cut',
      'Podologia': 'foot-print',
      'Bem-estar e Terapias Alternativas': 'meditation',
    };

    return icons[serviceType] || 'spa';
  };

  const getServiceColor = (serviceType: string) => {

    const colors: { [key: string]: string } = {
      'Tratamentos Faciais': '#E0A96D', 
      'Tratamentos Corporais': '#8B5A2B', 
      'Tratamentos Capilares': '#A67B5B', 
      'Podologia': '#B08968', 
      'Bem-estar e Terapias Alternativas': '#7D6E65', 
    };

    return colors[serviceType] || '#8B5A2B';
  };

  return (

    <PaperProvider>

      <LinearGradient
        colors={['#FDFBF7', '#F5E6D3', '#D2B48C']}
        style={styles.gradientBackground}
      >

        <SafeAreaView style={styles.container}>

          <Image
            source={require('../../../assets/images/logo.png')}
            style={styles.image}
          />

          <Button
            icon="plus"
            mode="contained"
            buttonColor="#8B5A2B"
            textColor="#FFFFFF"
            style={styles.addButton}
            onPress={() => showModal('addService')}
          >
            Adicionar Serviço
          </Button>

          <TextInput
            label="Pesquisar"
            mode="outlined"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
            outlineColor="#D2B48C"
            activeOutlineColor="#8B5A2B"
            theme={{ colors: { background: '#FFFFFF' } }}
            left={
              <TextInput.Icon
                icon="magnify"
                color="#8B5A2B"
              />
            }
          />

          <View style={styles.titleContainer}>

            <Text style={styles.tableTitle}>
              Lista de Serviços
            </Text>

          </View>

          <ScrollView
            contentContainerStyle={styles.cardsContainer}
            showsVerticalScrollIndicator={false}
          >

            {filteredServices.length > 0 ? (

              filteredServices.map((service, index) => (

                <Card
                  key={service.id}
                  style={[
                    styles.card,
                    index % 2 === 0
                      ? styles.cardEven
                      : styles.cardOdd,
                  ]}
                >

                  <Card.Content style={styles.cardContent}>

                    <View style={styles.cardHeader}>

                      <Avatar.Icon
                        size={60}
                        icon={getServiceIcon(service.tiposervico)}
                        color="#FFFFFF"
                        style={{
                          backgroundColor:
                            getServiceColor(service.tiposervico),
                        }}
                      />

                      <View style={styles.serviceInfo}>

                        <Text style={styles.serviceName}>
                          {service.tiposervico}
                        </Text>

                        <Text style={styles.serviceValue}>
                          {formatCurrency(service.valor)}
                        </Text>

                      </View>

                    </View>

                    <View style={styles.cardDetails}>

                      <Text style={styles.detailText}>
                        Tipo: {service.tiposervico}
                      </Text>

                      <Text style={styles.detailText}>
                        Valor: {formatCurrency(service.valor)}
                      </Text>

                      <Text style={styles.detailText}>
                        ID: {service.id}
                      </Text>

                    </View>

                  </Card.Content>

                  <Card.Actions style={styles.cardActions}>

                    <Button
                      mode="contained"
                      icon="pencil"
                      buttonColor="#8B5A2B"
                      textColor="#FFFFFF"
                      style={styles.editButton}
                      onPress={() => {
                        setCurrentService(service);
                        showModal('editService');
                      }}
                    >
                      Editar
                    </Button>

                    <Button
                      mode="outlined"
                      icon="delete"
                      textColor="#D32F2F"
                      style={styles.deleteButton}
                      onPress={() => {
                        setCurrentService(service);
                        showModal('deleteService');
                      }}
                    >
                      Excluir
                    </Button>

                  </Card.Actions>

                </Card>

              ))

            ) : (

              <View style={styles.emptyState}>

                <Text style={styles.emptyStateText}>
                  Nenhum serviço encontrado
                </Text>

              </View>

            )}

          </ScrollView>

          <View style={styles.footer}>

            <Text style={styles.counterText}>
              Total de serviços: {filteredServices.length}
            </Text>

          </View>

          {/* MODAL ADD */}

          <Portal>

            <Modal
              visible={visible.addService}
              onDismiss={() => hideModal('addService')}
              contentContainerStyle={styles.modalOverlay}
            >

              <KeyboardAvoidingView
                behavior={
                  Platform.OS === 'ios'
                    ? 'padding'
                    : 'height'
                }
              >

                <ScrollView>

                  <View style={styles.modalContainer}>

                    <View style={styles.modalHeader}>

                      <Text style={styles.modalTitle}>
                        Adicionar Serviço
                      </Text>

                    </View>

                    <View style={styles.modalContent}>

                      <Menu
                        visible={visibleMenu}
                        onDismiss={() =>
                          setVisibleMenu(false)
                        }
                        anchor={
                          <TouchableOpacity
                            style={styles.menuButton}
                            onPress={() =>
                              setVisibleMenu(true)
                            }
                          >

                            <View
                              style={
                                styles.menuButtonContent
                              }
                            >

                              <Text style={{ color: '#3E2723' }}>
                                {campo1 ||
                                  'Selecione um serviço'}
                              </Text>

                              <IconButton
                                icon="chevron-down"
                                iconColor="#8B5A2B"
                              />

                            </View>

                          </TouchableOpacity>
                        }
                      >

                        {options.map((option) => (

                          <Menu.Item
                            key={option}
                            title={option}
                            titleStyle={{ color: '#3E2723' }}
                            onPress={() => {

                              setCampo1(option);

                              setNewService((prev) => ({
                                ...prev,
                                tiposervico: option,
                              }));

                              setVisibleMenu(false);
                            }}
                          />

                        ))}

                      </Menu>

                      <TextInput
                        label="Valor"
                        mode="outlined"
                        keyboardType="numeric"
                        value={newService.valor}
                        outlineColor="#D2B48C"
                        activeOutlineColor="#8B5A2B"
                        onChangeText={(text) =>
                          setNewService((prev) => ({
                            ...prev,
                            valor: text,
                          }))
                        }
                        style={styles.input}
                      />

                      <Text style={styles.previewValue}>
                        {formatCurrency(newService.valor)}
                      </Text>

                      <Button
                        mode="contained"
                        buttonColor="#8B5A2B"
                        textColor="#FFFFFF"
                        onPress={addService}
                      >
                        Adicionar Serviço
                      </Button>

                    </View>

                  </View>

                </ScrollView>

              </KeyboardAvoidingView>

            </Modal>

          </Portal>

          {/* MODAL EDIT */}

          <Portal>

            <Modal
              visible={visible.editService}
              onDismiss={() => hideModal('editService')}
              contentContainerStyle={styles.modalOverlay}
            >

              <View style={styles.modalContainer}>

                <View style={styles.modalHeader}>

                  <Text style={styles.modalTitle}>
                    Editar Serviço
                  </Text>

                </View>

                <View style={styles.modalContent}>

                  <TextInput
                    label="Tipo de Serviço"
                    mode="outlined"
                    value={currentService?.tiposervico}
                    outlineColor="#D2B48C"
                    activeOutlineColor="#8B5A2B"
                    onChangeText={(text) =>
                      setCurrentService((prev) =>
                        prev
                          ? {
                              ...prev,
                              tiposervico: text,
                            }
                          : null
                      )
                    }
                    style={styles.input}
                  />

                  <TextInput
                    label="Valor"
                    mode="outlined"
                    keyboardType="numeric"
                    value={currentService?.valor}
                    outlineColor="#D2B48C"
                    activeOutlineColor="#8B5A2B"
                    onChangeText={(text) =>
                      setCurrentService((prev) =>
                        prev
                          ? {
                              ...prev,
                              valor: text,
                            }
                          : null
                      )
                    }
                    style={styles.input}
                  />

                  <Button
                    mode="contained"
                    buttonColor="#8B5A2B"
                    textColor="#FFFFFF"
                    onPress={updateService}
                  >
                    Atualizar
                  </Button>

                </View>

              </View>

            </Modal>

          </Portal>

          {/* MODAL DELETE */}

          <Portal>

            <Modal
              visible={visible.deleteService}
              onDismiss={() => hideModal('deleteService')}
              contentContainerStyle={styles.modalOverlay}
            >

              <View style={styles.modalContainer}>

                <View style={styles.modalHeaderDeletar}>

                  <Text style={styles.modalTitle}>
                    Confirmar Exclusão
                  </Text>

                </View>

                <View style={styles.modalContent}>

                  <Text style={styles.deleteText}>
                    Deseja excluir este serviço do sistema permanentemente?
                  </Text>

                  <Button
                    mode="contained"
                    buttonColor="#D32F2F"
                    textColor="#FFFFFF"
                    onPress={deleteService}
                  >
                    Excluir
                  </Button>

                </View>

              </View>

            </Modal>

          </Portal>

        </SafeAreaView>

      </LinearGradient>

    </PaperProvider>

  );
};

export default GerenciamentoServico;

const styles = StyleSheet.create({

  gradientBackground: {
    flex: 1,
  },

  container: {
    flex: 1,
    padding: 20,
  },

  image: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },

  addButton: {
    marginBottom: 20,
    borderRadius: 12,
  },

  searchInput: {
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },

  titleContainer: {
    backgroundColor: '#4E3629',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  tableTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  cardsContainer: {
    paddingBottom: 20,
  },

  card: {
    marginBottom: 15,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  cardEven: {
    borderLeftWidth: 4,
    borderLeftColor: '#8B5A2B',
  },

  cardOdd: {
    borderLeftWidth: 4,
    borderLeftColor: '#B08968',
  },

  cardContent: {
    padding: 20,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  serviceInfo: {
    marginLeft: 15,
    flex: 1,
  },

  serviceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
  },

  serviceValue: {
    color: '#2E7D32',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },

  cardDetails: {
    borderTopWidth: 1,
    borderTopColor: '#EFEBE9',
    paddingTop: 15,
  },

  detailText: {
    fontSize: 14,
    marginBottom: 6,
    color: '#4E3629',
  },

  cardActions: {
    padding: 16,
    paddingTop: 0,
    justifyContent: 'flex-end',
  },

  editButton: {
    flex: 1,
    marginRight: 8,
  },

  deleteButton: {
    flex: 1,
    borderColor: '#D32F2F',
    borderWidth: 1,
  },

  footer: {
    paddingTop: 15,
  },

  counterText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#4E3629',
  },

  emptyState: {
    alignItems: 'center',
    padding: 40,
  },

  emptyStateText: {
    fontSize: 18,
    color: '#7D6E65',
    fontStyle: 'italic',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalContainer: {
    width: width * 0.9,
    backgroundColor: '#FAF6F0',
    borderRadius: 20,
    overflow: 'hidden',
  },

  modalHeader: {
    backgroundColor: '#8B5A2B',
    padding: 20,
    alignItems: 'center',
  },

  modalHeaderDeletar: {
    backgroundColor: '#D32F2F',
    padding: 20,
    alignItems: 'center',
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  modalContent: {
    padding: 20,
  },

  menuButton: {
    borderWidth: 1,
    borderColor: '#D2B48C',
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },

  menuButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    minHeight: 55,
  },

  input: {
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },

  previewValue: {
    textAlign: 'center',
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 20,
    fontSize: 18,
  },

  deleteText: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
    color: '#3E2723',
    lineHeight: 22,
  },

});