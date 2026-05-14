import React, { useState } from 'react';
import { View, Image, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Text, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles/RegistroUserStyles';
import { useRegistroUser } from '././hooks/useRegistroUser';
import * as ImagePicker from 'expo-image-picker';

export default function RegistroUser() {
  const {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    loading,
    visibleSnackbar,
    setVisibleSnackbar,
    handleRegister,
    irParaLogin,
  } = useRegistroUser();

  const [photo, setPhoto] = useState<string | null>(null);

  const pickImage = async () => {
    Alert.alert(
      "Foto de Perfil",
      "Escolha uma opção",
      [
        {
          text: "Tirar Foto",
          onPress: async () => {
            const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
            if (!cameraPermission.granted) {
              alert("Permissão da câmera é necessária!");
              return;
            }

            const result = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              quality: 1,
            });

            if (!result.canceled) {
              const uri = result.assets[0].uri;
              setPhoto(uri);
            }
          },
        },
        {
          text: "Escolher da Galeria",
          onPress: async () => {
            const galleryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (!galleryPermission.granted) {
              alert("Permissão de acesso à galeria é necessária!");
              return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              quality: 1,
            });

            if (!result.canceled) {
              const uri = result.assets[0].uri;
              setPhoto(uri);
            }
          },
        },
        { text: "Cancelar", style: "cancel" }
      ],
      { cancelable: true }
    );
  };

  return (
    <LinearGradient
      // Paleta: Inovação e Boas-vindas (Tech Blue & Deep Dark)
      colors={['#0D0D0D', '#002B4D', '#005299']}
      style={styles.container}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.imageWrapper}>
              <Image source={require('../../../assets/images/logo.png')} style={styles.image} />
            </View>
            <Text style={[styles.brand, { color: '#FFFFFF' }]}>Stark Desing</Text>
          </View>

          <Text style={[styles.title, { color: '#00C2FF' }]}>Criar Conta</Text>

          <TextInput
            label="Nome"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
            mode="outlined"
            textColor="#FFFFFF"
            left={<TextInput.Icon icon="account" color="#00C2FF" />}
            outlineColor="#1A1A1A"
            activeOutlineColor="#00C2FF"
            theme={{ roundness: 10 }}
          />

          <TextInput
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
            mode="outlined"
            textColor="#FFFFFF"
            left={<TextInput.Icon icon="email" color="#00C2FF" />}
            outlineColor="#1A1A1A"
            activeOutlineColor="#00C2FF"
            theme={{ roundness: 10 }}
          />

          <TextInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
            mode="outlined"
            textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock" color="#00C2FF" />}
            outlineColor="#1A1A1A"
            activeOutlineColor="#007BFF"
            theme={{ roundness: 10 }}
          />

          <Text style={{ textAlign: 'center', marginBottom: 8, color: '#00C2FF', fontWeight: '500' }}>
            Clique na imagem para mudar a foto de perfil
          </Text>

          <View style={styles.photoContainer}>
            <TouchableOpacity onPress={pickImage}>
              <Image
                source={photo ? { uri: photo } : require('../../../assets/images/user-placeholder.png')}
                style={[styles.photo, { borderColor: '#007BFF', borderWidth: 2 }]}
              />
            </TouchableOpacity>

            {photo && (
              <Button
                mode="outlined"
                onPress={() => setPhoto(null)}
                style={{ marginTop: 10 }}
                textColor="#FF3B30"
                icon="close"
                color="#FF3B30"
              >
                Remover Foto
              </Button>
            )}
          </View>

          <Button
            mode="contained"
            onPress={() => handleRegister(photo)}
            // Azul Metálico para ação de confirmação de cadastro
            style={[styles.button, { backgroundColor: '#007BFF', marginTop: 15 }]}
            contentStyle={{ paddingVertical: 8 }}
            labelStyle={{ fontWeight: 'bold', letterSpacing: 1 }}
            loading={loading}
            disabled={loading}
          >
            Cadastrar
          </Button>

          <Snackbar
            visible={visibleSnackbar}
            onDismiss={() => setVisibleSnackbar(false)}
            duration={Snackbar.DURATION_SHORT}
            style={{ backgroundColor: '#00C2FF' }}
          >
            Conta criada com sucesso!
          </Snackbar>

          <Text style={[styles.link, { color: '#FFFFFF', opacity: 0.8 }]} onPress={irParaLogin}>
            Já tem uma conta? <Text style={{ color: '#00C2FF', fontWeight: 'bold' }}>Faça login</Text>
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}