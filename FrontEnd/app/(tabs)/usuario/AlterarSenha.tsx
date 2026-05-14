import React from 'react';
import { View, Image, Alert } from 'react-native';
import { TextInput, Button, Text, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles/AlterarSenhaScreenStyles'; // Importando os estilos isolados
import { useAlterarSenha } from './hooks/useAlterarSenha'; // Importando o hook customizado

export default function AlterarSenhaScreen() {
  const {
    email,
    setEmail,
    senhaAtual,
    setSenhaAtual,
    novaSenha,
    setNovaSenha,
    confirmarSenha,
    setConfirmarSenha,
    loading,
    handleAlterarSenha,
    visibleSnackbar,
    setVisibleSnackbar
  } = useAlterarSenha();

  return (
    <LinearGradient
      // Paleta: Tons escuros e tecnológicos (Segurança e Estilo Stark)
      colors={['#0D0D0D', '#001A33', '#003366']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.imageWrapper}>
            <Image source={require('../../../assets/images/Elysium.png')} style={styles.image} />
          </View>
          <Text style={[styles.brand, { color: '#FFFFFF' }]}>Stark Design</Text>
        </View>

        <Text style={[styles.title, { color: '#007BFF' }]}>Alterar Senha</Text>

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
          label="Senha Atual"
          value={senhaAtual}
          onChangeText={setSenhaAtual}
          secureTextEntry
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock" color="#007BFF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#007BFF"
        />

        <TextInput
          label="Nova Senha"
          value={novaSenha}
          onChangeText={setNovaSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock" color="#007BFF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#00C2FF"
        />

        <TextInput
          label="Confirmar Senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}
          mode="outlined"
          textColor="#FFFFFF"
          left={<TextInput.Icon icon="lock-check" color="#007BFF" />}
          outlineColor="#1A1A1A"
          activeOutlineColor="#00C2FF"
        />

        <Button
          mode="contained"
          onPress={handleAlterarSenha}
          // Botão em tom metálico para ação de segurança
          style={[styles.button, { backgroundColor: '#007BFF', marginTop: 20 }]}
          contentStyle={{ paddingVertical: 10 }}
          labelStyle={{ fontWeight: 'bold', letterSpacing: 1 }}
          loading={loading}
          disabled={loading}
        >
          Alterar Senha
        </Button>

        <Snackbar
          visible={visibleSnackbar}
          onDismiss={() => setVisibleSnackbar(false)}
          duration={Snackbar.DURATION_SHORT}
          style={{ backgroundColor: '#00C2FF' }}
        >
          Senha alterada com sucesso!
        </Snackbar>
      </View>
    </LinearGradient>
  );
}