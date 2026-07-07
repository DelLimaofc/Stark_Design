import { useState } from 'react';
import { Alert, Platform } from 'react-native'; // Importação do Platform adicionada
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { isEmailValid } from '../util/utils';
import API_URL from '../../../../conf/api'; 

type RootStackParamList = {
  Login: undefined;
  CadastroAtendimento: undefined;
};

export const useRegistroUser = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [visibleSnackbar, setVisibleSnackbar] = useState(false);

  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleRegister = async (userPhoto: string | null) => {
    // 1. Validação de campos vazios
    if (!name || !email || !password || !userPhoto) {
      Alert.alert('Erro', 'Preencha todos os campos e selecione uma foto.');
      return;
    }

    // 2. Validação de formato de e-mail
    if (!isEmailValid(email)) {
      Alert.alert('Erro', 'Por favor, insira um e-mail válido.');
      return;
    }

    setLoading(true);

    try {
      // 3. Preparação do FormData
      const formData = new FormData();
      
      // Extração do nome do arquivo e extensão
      const filename = userPhoto.split('/').pop() || 'upload.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : `image/jpg`;

      formData.append('nome', name);
      formData.append('email', email);
      formData.append('senha', password);
      formData.append('tipoUsuario', '1'); // O backend deve usar parseInt() aqui

      // Tratamento da URI para Android/iOS e cast para 'any' para o TS aceitar
      formData.append('foto', {
        uri: Platform.OS === 'android' ? userPhoto : userPhoto.replace('file://', ''),
        name: filename,
        type: type,
      } as any);

      // 4. Envio para o Backend
      const response = await axios.post(`${API_URL}/usuario/inserir`, formData, {
        headers: { 
          'Content-Type': 'multipart/form-data' 
        },
      });

      if (response.status === 201 || response.status === 200) {
        setVisibleSnackbar(true);
        setTimeout(() => {
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        }, 1500);
      } else {
        Alert.alert('Erro', 'Não foi possível completar o cadastro.');
      }

    } catch (error: any) {
      // Log detalhado para identificar o erro 500 no terminal
      console.log('Erro na requisição:', error.response?.data || error.message);
      
      const errorMessage = error.response?.data?.details || error.response?.data?.error || 'Erro ao conectar ao servidor.';
      Alert.alert('Erro no Cadastro', errorMessage);
      
    } finally {
      setLoading(false);
    }
  };

  const irParaLogin = () => {
    navigation.navigate('Login');
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    photo,
    setPhoto,
    loading,
    visibleSnackbar,
    setVisibleSnackbar,
    handleRegister,
    irParaLogin,
  };
};