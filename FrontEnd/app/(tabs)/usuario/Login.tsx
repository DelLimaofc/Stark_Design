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
      // Paleta: Preto Absoluto, Azul Marinho Profundo e Azul Cobalto Metálico
      colors={['#0D0D0D', '#001F3F', '#003366']} 
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.imageWrapper}>
            {/* Logo envolta em uma aura metálica via estilos */}
            <Image source={require('../../../assets/images/logo.png')} style={styles.image} />
          </View>
          <Text style={[styles.brand, { color: '#FFFFFF' }]}>Stark Desing</Text>
        </View>

        <Text style={[styles.title, { color: '#007BFF' }]}>Login</Text>

        <TextInput
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          autoCapitalize="none"
          keyboardType="email-address"
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="email" color="#007BFF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#007BFF"
        />

        <TextInput
          label="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock" color="#007BFF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#007BFF"
        />

        <Button
          mode="contained"
          onPress={handleLoginPress}
          // Botão em Azul Reator Arc
          style={[styles.button, { backgroundColor: '#007BFF' }]}
          contentStyle={{ paddingVertical: 8 }}
          labelStyle={{ fontWeight: 'bold', letterSpacing: 1 }}
          loading={loading}
          disabled={loading}
        >
          Entrar
        </Button>

        <Text
          style={[styles.link, { color: '#8E8E93' }]}
          onPress={() => navigation.navigate('RegistroUser')}
        >
          Criar uma conta
        </Text>

        <Snackbar
          visible={visibleSnackbar}
          onDismiss={() => setVisibleSnackbar(false)}
          duration={Snackbar.DURATION_SHORT}
          style={{ backgroundColor: '#007BFF' }}
        >
          Login bem-sucedido!
        </Snackbar>
      </ScrollView>
    </LinearGradient>
  );
}