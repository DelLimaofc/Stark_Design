import React, { useState, useEffect } from 'react';
import { View, Image, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Text, Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles/LoginScreenStyles';
import { useAuth } from './hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { validateLoginFields } from './util/utils';

type RootStackParamList = {
  Home: undefined;
  RegistroUser: undefined;
};

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { loading, visibleSnackbar, setVisibleSnackbar, handleLogin } = useAuth();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const userType = await AsyncStorage.getItem('userType');
        if (userType) {
          navigation.replace('Home');
        }
      } catch (error) {
        console.error('Erro ao verificar usuário:', error);
      }
    };
    checkUser();
  }, []);

  const handleLoginPress = () => {
    const validationMessage = validateLoginFields(email, senha);
    if (validationMessage !== true) {
      Alert.alert('Erro', validationMessage as string);
      return;
    }

    handleLogin(email, senha, navigation);
  };

  return (
    <LinearGradient
      // Paleta: Tons escuros premium e tecnológicos (Padrão Stark)
      colors={['#1A1A1A', '#151719', '#121212']} 
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={[styles.imageWrapper, { borderColor: '#C5A059', borderWidth: 1.5, borderRadius: 45, overflow: 'hidden' }]}>
            {/* Logo com a sutil borda dourada Stark */}
            <Image source={require('../../../assets/images/logo.png')} style={styles.image} />
          </View>
          <Text style={[styles.brand, { color: '#E0E0E0', letterSpacing: 1.5, fontWeight: 'bold' }]}>Stark Design</Text>
        </View>

        <Text style={[styles.title, { color: '#007BFF', letterSpacing: 2, fontWeight: 'bold', textTransform: 'uppercase' }]}>Login</Text>

        <TextInput
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          style={[styles.input, { backgroundColor: '#24272B' }]} // --stark-panel
          autoCapitalize="none"
          keyboardType="email-address"
          mode="flat"
          textColor="#E0E0E0" // --stark-text
          placeholderTextColor="#525866"
          left={<TextInput.Icon icon="email" color="#007BFF" />} // --stark-accent-blue (Arc Reactor)
          underlineColor="rgba(255, 255, 255, 0.05)"
          activeUnderlineColor="#007BFF"
        />

        <TextInput
          label="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: '#24272B' }]} // --stark-panel
          mode="flat"
          textColor="#E0E0E0"
          placeholderTextColor="#525866"
          left={<TextInput.Icon icon="lock" color="#007BFF" />}
          underlineColor="rgba(255, 255, 255, 0.05)"
          activeUnderlineColor="#007BFF"
        />

        <Button
          mode="contained"
          onPress={handleLoginPress}
          // Botão sólido com brilho sutil do Reator Arc e cantos suavizados hitech
          style={[
            styles.button, 
            { 
              backgroundColor: '#007BFF',
              borderRadius: 8,
              shadowColor: '#007BFF',
              shadowOpacity: 0.4,
              shadowRadius: 10,
              elevation: 6,
              marginTop: 15
            }
          ]}
          contentStyle={{ paddingVertical: 10 }}
          labelStyle={{ fontWeight: 'bold', letterSpacing: 1.5, color: '#FFFFFF' }}
          loading={loading}
          disabled={loading}
        >
          ENTRAR
        </Button>

        <Text
          style={[styles.link, { color: '#8E8E93', textAlign: 'center', marginTop: 20, letterSpacing: 0.5 }]}
          onPress={() => navigation.navigate('RegistroUser')}
        >
          Criar uma conta
        </Text>

        <Snackbar
          visible={visibleSnackbar}
          onDismiss={() => setVisibleSnackbar(false)}
          duration={Snackbar.DURATION_SHORT}
          style={{ backgroundColor: '#24272B', borderWidth: 1, borderColor: '#007BFF' }}
          theme={{ colors: { onSurface: '#E0E0E0' } }}
        >
          Login bem-sucedido!
        </Snackbar>
      </ScrollView>
    </LinearGradient>
  );
}