import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, FlatList, SafeAreaView } from 'react-native';
import { Provider, Button as PaperButton, Menu, TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

// Options for report column selection
const options = [
  'Booking Date',
  'Service Appointment Time',
  'Service Type',
  'Service Price',
  'Client Name',
  'Client Email',
  'Client Phone',
];

const Relatorio = () => {
  // Menu control states
  const [visible1, setVisible1] = useState(false);
  const [visible2, setVisible2] = useState(false);

  // States for selected filter values
  const [campo1, setCampo1] = useState('');
  const [valor1, setValor1] = useState('');
  
  const [campo2, setCampo2] = useState('');
  const [valor2, setValor2] = useState('');

  // State to store logs fetched from backend
  const [agendamentos, setAgendamentos] = useState([]);

  // Function to execute filtered data scan
  const handleFiltrar = () => {
    console.log('Scanning fields...', { campo1, valor1, campo2, valor2 });
    // axios logic to fetch report data should go here
  };

  return (
    <Provider>
      <LinearGradient colors={['#1A1A1A', '#151719', '#121212']} style={styles.container}>
        <SafeAreaView style={{ flex: 1 }}>
          
          {/* Header with image and name - Stark Industries style */}
          <View style={styles.header}>
            <Image 
              source={require('../../../assets/images/logo.png')} 
              style={styles.image} 
            />
            <Text style={styles.name}>Stark Design</Text>
          </View>
          
          <Text style={styles.title}>DATA ANALYSIS REPORT</Text>

          {/* Filter Group 1 */}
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
                  textColor="#C5A059" // --stark-gold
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
              placeholderTextColor="#525866"
              value={valor1}
              onChangeText={setValor1}
              textColor="#E0E0E0" // --stark-text
              mode="flat"
              activeUnderlineColor="#007BFF" // --stark-accent-blue
              theme={{ colors: { background: '#24272B' } }}
            />
          </View>

          {/* Filter Group 2 */}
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
                  textColor="#C5A059" // --stark-gold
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
              placeholderTextColor="#525866"
              value={valor2}
              onChangeText={setValor2}
              textColor="#E0E0E0" // --stark-text
              mode="flat"
              activeUnderlineColor="#007BFF" // --stark-accent-blue
              theme={{ colors: { background: '#24272B' } }}
            />
          </View>

          {/* Search button - Arc Reactor style */}
          <PaperButton 
            mode="contained" 
            onPress={handleFiltrar} 
            style={styles.searchButton}
            buttonColor="#007BFF" // --stark-accent-blue
            textColor="#FFFFFF"
          >
            EXECUTE SCAN
          </PaperButton>

          {/* FlatList display section */}
          <FlatList
            data={agendamentos}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.agendamentoItem}>
                {/* Data rendered here */}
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
    borderBottomColor: 'rgba(255, 255, 255, 0.05)', // --stark-glass
    paddingBottom: 10,
  },
  image: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginRight: 15,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#C5A059', // --stark-gold
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E0E0E0', // --stark-text
    letterSpacing: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007BFF', // --stark-accent-blue
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 3,
  },
  filterGroup: {
    marginBottom: 15,
    backgroundColor: '#24272B', // --stark-panel
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#C5A059', // --stark-gold
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)', // --stark-glass
  },
  filterLabel: {
    fontSize: 12,
    color: '#E0E0E0', // --stark-text
    marginBottom: 5,
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  input: {
    height: 45,
    backgroundColor: '#1A1A1A', // --stark-bg interno para contraste com o panel
    fontSize: 14,
    borderRadius: 4,
  },
  menuButton: {
    borderColor: 'rgba(197, 160, 89, 0.4)', // --stark-gold suavizado
    borderRadius: 6,
    marginBottom: 5,
    backgroundColor: '#1A1A1A',
  },
  searchButton: {
    marginVertical: 15,
    borderRadius: 8,
    height: 50,
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#007BFF', // --stark-accent-blue glow
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  agendamentoItem: {
    padding: 15,
    backgroundColor: '#24272B', // --stark-panel
    borderRadius: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: 10,
  },
  emptyText: {
    color: '#E0E0E0', // --stark-text
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
    opacity: 0.5,
  },
});

export default Relatorio;