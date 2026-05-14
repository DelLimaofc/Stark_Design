import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, SafeAreaView } from 'react-native';
import { Button as PaperButton, Menu, Provider, TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

const Relatorio = () => {
  const [campo1, setCampo1] = useState('');
  const [campo2, setCampo2] = useState('');
  const [campo3, setCampo3] = useState('');
  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [valor3, setValor3] = useState('');
  const [agendamentos, setAgendamentos] = useState([]);
  const [visible1, setVisible1] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const [visible3, setVisible3] = useState(false);

  const options = [
    'Data do Agendamento',
    'Horário do Atendimento',
    'Tipo do Serviço',
    'Valor do Serviço',
    'Nome do Cliente',
    'Email do Cliente',
    'Telefone do Cliente',
  ];

  const handleFiltrar = async () => {
    console.log(campo1, campo2, campo3, valor1, valor2, valor3);

    try {
      const response = await fetch('/Relatorio/GetAgendamentos', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          campo1,
          campo2,
          campo3,
          valor1,
          valor2,
          valor3,
        }),
      });
      const data = await response.json();
      setAgendamentos(data);
    } catch (error) {
      console.error('Erro ao buscar agendamentos:', error);
    }
  };

  return (
    <Provider>
      <LinearGradient colors={['#24272B', '#1A1A1A', '#0D0D0D']} style={styles.container}>
        <SafeAreaView style={{ flex: 1 }}>
          
          {/* Imagem e nome ao lado - Estilo Stark Industries */}
          <View style={styles.header}>
            <Image 
              source={require('../../../assets/images/Elysium.png')} 
              style={styles.image} 
            />
            <Text style={styles.name}>Elysium Beauty</Text>
          </View>
          
          <Text style={styles.title}>DATA ANALYSIS REPORT</Text>

          {/* Filtro para Coluna 1 */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Data Field 01:</Text>
            <Menu
              visible={visible1}
              onDismiss={() => setVisible1(false)}
              anchor={
                <PaperButton 
                  mode="outlined" 
                  onPress={() => setVisible1(true)} 
                  style={styles.menuButton}
                  textColor="#C5A059"
                >
                  {campo1 || 'Select Column'}
                </PaperButton>
              }
            >
              {options.map((option, index) => (
                <Menu.Item
                  key={index}
                  onPress={() => {
                    setCampo1(option);
                    setVisible1(false);
                  }}
                  title={option}
                />
              ))}
            </Menu>
            <TextInput
              style={styles.input}
              placeholder="Filter value..."
              placeholderTextColor="#666"
              value={valor1}
              onChangeText={setValor1}
              textColor="#E0E0E0"
              mode="flat"
              activeUnderlineColor="#007BFF"
            />
          </View>

          {/* Filtro para Coluna 2 */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Data Field 02:</Text>
            <Menu
              visible={visible2}
              onDismiss={() => setVisible2(false)}
              anchor={
                <PaperButton 
                  mode="outlined" 
                  onPress={() => setVisible2(true)} 
                  style={styles.menuButton}
                  textColor="#C5A059"
                >
                  {campo2 || 'Select Column'}
                </PaperButton>
              }
            >
              {options.map((option, index) => (
                <Menu.Item
                  key={index}
                  onPress={() => {
                    setCampo2(option);
                    setVisible2(false);
                  }}
                  title={option}
                />
              ))}
            </Menu>
            <TextInput
              style={styles.input}
              placeholder="Filter value..."
              placeholderTextColor="#666"
              value={valor2}
              onChangeText={setValor2}
              textColor="#E0E0E0"
              mode="flat"
              activeUnderlineColor="#007BFF"
            />
          </View>

          {/* Botão de pesquisa - Estilo Reator Arc */}
          <PaperButton 
            mode="contained" 
            onPress={handleFiltrar} 
            style={styles.searchButton}
            buttonColor="#007BFF"
            textColor="white"
          >
            EXECUTE SCAN
          </PaperButton>

          {/* Exibição dos agendamentos */}
          <FlatList
            data={agendamentos}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.agendamentoItem}>
                {/* Dados renderizados aqui */}
              </View>
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>No data logs found in the system.</Text>}
          />
        </SafeAreaView>
      </LinearGradient>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 123, 255, 0.2)',
    paddingBottom: 10,
  },
  image: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginRight: 15,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E0E0E0',
    letterSpacing: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 3,
  },
  filterGroup: {
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 10,
    borderRadius: 4,
    borderLeftWidth: 2,
    borderLeftColor: '#C5A059',
  },
  filterLabel: {
    fontSize: 12,
    color: '#E0E0E0',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  input: {
    height: 45,
    backgroundColor: 'transparent',
    fontSize: 14,
  },
  menuButton: {
    borderColor: 'rgba(197, 160, 89, 0.5)',
    borderRadius: 4,
    marginBottom: 5,
  },
  searchButton: {
    marginVertical: 15,
    borderRadius: 4,
    height: 50,
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#007BFF',
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  agendamentoItem: {
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 4,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 123, 255, 0.1)',
    marginBottom: 10,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});

export default Relatorio;