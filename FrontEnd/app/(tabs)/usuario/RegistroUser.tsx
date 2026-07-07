import React, { useState } from 'react';
import { View, Image, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Text, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles/RegistroUserStyles';
import { useRegistroUser } from './hooks/useRegistroUser';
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
      // Paleta: Fundo escuro premium e tecnológico (Padrão Stark)
      colors={['#1A1A1A', '#151719', '#121212']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={[styles.imageWrapper, { borderColor: '#C5A059', borderWidth: 1.5, borderRadius: 45, overflow: 'hidden' }]}>
              <Image source={require('../../../assets/images/logo.png')} style={styles.image} />
            </View>
            <Text style={[styles.brand, { color: '#E0E0E0', letterSpacing: 1.5, fontWeight: 'bold' }]}>Stark Design</Text>
          </View>

          <Text style={[styles.title, { color: '#007BFF', letterSpacing: 2, fontWeight: 'bold', textTransform: 'uppercase' }]}>Criar Conta</Text>

          <TextInput
            label="Nome"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            style={[styles.input, { backgroundColor: '#24272B', marginBottom: 10 }]} // --stark-panel
            mode="flat"
            textColor="#E0E0E0" // --stark-text
            placeholderTextColor="#525866"
            left={<TextInput.Icon icon="account" color="#007BFF" />} // --stark-accent-blue
            underlineColor="rgba(255, 255, 255, 0.05)"
            activeUnderlineColor="#007BFF"
          />

          <TextInput
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[styles.input, { backgroundColor: '#24272B', marginBottom: 10 }]} // --stark-panel
            mode="flat"
            textColor="#E0E0E0"
            placeholderTextColor="#525866"
            left={<TextInput.Icon icon="email" color="#007BFF" />}
            underlineColor="rgba(255, 255, 255, 0.05)"
            activeUnderlineColor="#007BFF"
          />

          <TextInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={[styles.input, { backgroundColor: '#24272B', marginBottom: 15 }]} // --stark-panel
            mode="flat"
            textColor="#E0E0E0"
            placeholderTextColor="#525866"
            left={<TextInput.Icon icon="lock" color="#007BFF" />}
            underlineColor="rgba(255, 255, 255, 0.05)"
            activeUnderlineColor="#007BFF"
          />

          <Text style={{ textAlign: 'center', marginBottom: 12, color: '#8E8E93', fontSize: 13, fontWeight: '500' }}>
            Clique na imagem para mudar a foto de perfil
          </Text>

          <View style={[styles.photoContainer, { alignItems: 'center', marginBottom: 20 }]}>
            <TouchableOpacity onPress={pickImage}>
              <Image
                source={photo ? { uri: photo } : require('../../../assets/images/user-placeholder.png')}
                style={[
                  styles.photo, 
                  { 
                    borderColor: '#007BFF', 
                    borderWidth: 2, 
                    borderRadius: 50, 
                    width: 100, 
                    height: 100,
                    tintColor: photo ? undefined : '#525866'
                  }
                ]}
              />
            </TouchableOpacity>

            {photo && (
              <Button
                mode="text"
                onPress={() => setPhoto(null)}
                style={{ marginTop: 8 }}
                textColor="#FF3B30"
                icon="close"
              >
                Remover Foto
              </Button>
            )}
          </View>

          <Button
            mode="contained"
            onPress={() => handleRegister(photo)}
            // Botão sólido com Reator Glow e cantos suavizados hitech
            style={[
              styles.button, 
              { 
                backgroundColor: '#007BFF', 
                borderRadius: 8,
                shadowColor: '#007BFF',
                shadowOpacity: 0.4,
                shadowRadius: 10,
                elevation: 6,
                marginTop: 5 
              }
            ]}
            contentStyle={{ paddingVertical: 10 }}
            labelStyle={{ fontWeight: 'bold', letterSpacing: 1.5, color: '#FFFFFF' }}
            loading={loading}
            disabled={loading}
          >
            CADASTRAR
          </Button>

          <Snackbar
            visible={visibleSnackbar}
            onDismiss={() => setVisibleSnackbar(false)}
            duration={Snackbar.DURATION_SHORT}
            style={{ backgroundColor: '#24272B', borderWidth: 1, borderColor: '#007BFF' }}
            theme={{ colors: { onSurface: '#E0E0E0' } }}
          >
            Conta criada com sucesso!
          </Snackbar>

          <TouchableOpacity onPress={irParaLogin} style={{ marginTop: 25 }}>
            <Text style={[styles.link, { color: '#8E8E93', textAlign: 'center', letterSpacing: 0.5 }]}>
              Já tem uma conta? <Text style={{ color: '#007BFF', fontWeight: 'bold' }}>Faça login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}