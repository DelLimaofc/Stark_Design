import React from 'react';
import { View, Image } from 'react-native';
import { TextInput, Button, Text, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles/RedefinirSenhaScreenStyles'; // Import the styles
import useRedefinirSenha from './hooks/useRedefinirSenha'; // Import the custom hook

export default function RedefinirSenhaScreen() {
  const {
    email,
    setEmail,
    novaSenha,
    setNovaSenha,
    confirmarSenha,
    setConfirmarSenha,
    loading,
    visibleSnackbar,
    setVisibleSnackbar,
    handleRedefinirSenha
  } = useRedefinirSenha(); // Use the custom hook

  return (
    <LinearGradient
      // Paleta: Foco em recuperação e profundidade tecnológica
      colors={['#000000', '#001A33', '#002B4D']}
      style={styles.container}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.imageWrapper}>
            <Image source={require('../../../assets/images/Elysium.png')} style={styles.image} />
          </View>
          <Text style={[styles.brand, { color: '#FFFFFF' }]}>Elysium Beauty</Text>
        </View>

        <Text style={[styles.title, { color: '#00C2FF' }]}>Redefinir Senha</Text>

        <TextInput
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          autoCapitalize="none"
          keyboardType="email-address"
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="email" color="#00C2FF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#00C2FF"
        />

        <TextInput
          label="Nova Senha"
          value={novaSenha}
          onChangeText={setNovaSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock" color="#00C2FF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#007BFF"
        />

        <TextInput
          label="Confirmar Senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock-check" color="#00C2FF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#007BFF"
        />

        <Button
          mode="contained"
          onPress={handleRedefinirSenha}
          // Botão em destaque Azul Oceano para finalizar a redefinição
          style={[styles.button, { backgroundColor: '#007BFF', borderRadius: 8 }]}
          labelStyle={{ fontWeight: 'bold', fontSize: 16 }}
          loading={loading}
          disabled={loading}
        >
          Redefinir Senha
        </Button>

        <Snackbar
          visible={visibleSnackbar}
          onDismiss={() => setVisibleSnackbar(false)}
          duration={Snackbar.DURATION_SHORT}
          style={{ backgroundColor: '#007BFF' }}
        >
          <Text style={{ color: '#FFFFFF' }}>Senha redefinida com sucesso!</Text>
        </Snackbar>
      </View>
    </LinearGradient>
  );
}