import React from 'react';
import { View, Image } from 'react-native';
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
      // Paleta: Fundo sofisticado e tecnológico (Padrão Stark Centralizado)
      colors={['#1A1A1A', '#151719', '#121212']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={[styles.imageWrapper, { borderColor: '#C5A059', borderWidth: 1.5, borderRadius: 45, overflow: 'hidden' }]}>
            <Image source={require('../../../assets/images/Elysium.png')} style={styles.image} />
          </View>
          <Text style={[styles.brand, { color: '#E0E0E0', letterSpacing: 1.5, fontWeight: 'bold' }]}>Elysium Beauty</Text>
        </View>

        <Text style={[styles.title, { color: '#007BFF', letterSpacing: 2, fontWeight: 'bold', textTransform: 'uppercase' }]}>Alterar Senha</Text>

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
          left={<TextInput.Icon icon="email" color="#007BFF" />} // --stark-accent-blue
          underlineColor="rgba(255, 255, 255, 0.05)" // --stark-glass
          activeUnderlineColor="#007BFF"
        />

        <TextInput
          label="Senha Atual"
          value={senhaAtual}
          onChangeText={setSenhaAtual}
          secureTextEntry
          style={[styles.input, { backgroundColor: '#24272B' }]} // --stark-panel
          mode="flat"
          textColor="#E0E0E0"
          placeholderTextColor="#525866"
          left={<TextInput.Icon icon="lock" color="#007BFF" />}
          underlineColor="rgba(255, 255, 255, 0.05)"
          activeUnderlineColor="#007BFF"
        />

        <TextInput
          label="Nova Senha"
          value={novaSenha}
          onChangeText={setNovaSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: '#24272B' }]} // --stark-panel
          mode="flat"
          textColor="#E0E0E0"
          placeholderTextColor="#525866"
          left={<TextInput.Icon icon="lock" color="#007BFF" />}
          underlineColor="rgba(255, 255, 255, 0.05)"
          activeUnderlineColor="#007BFF"
        />

        <TextInput
          label="Confirmar Senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          secureTextEntry
          style={[styles.input, { backgroundColor: '#24272B' }]} // --stark-panel
          mode="flat"
          textColor="#E0E0E0"
          placeholderTextColor="#525866"
          left={<TextInput.Icon icon="lock-check" color="#007BFF" />}
          underlineColor="rgba(255, 255, 255, 0.05)"
          activeUnderlineColor="#007BFF"
        />

        <Button
          mode="contained"
          onPress={handleAlterarSenha}
          // Botão sólido com Reator Glow e cantos suavizados de alta tecnologia
          style={[
            styles.button, 
            { 
              backgroundColor: '#007BFF', 
              marginTop: 20, 
              borderRadius: 8,
              shadowColor: '#007BFF',
              shadowOpacity: 0.4,
              shadowRadius: 10,
              elevation: 6
            }
          ]}
          contentStyle={{ paddingVertical: 10 }}
          labelStyle={{ fontWeight: 'bold', letterSpacing: 1.5, color: '#FFFFFF' }}
          loading={loading}
          disabled={loading}
        >
          CONFIRMAR ALTERAÇÃO
        </Button>

        <Snackbar
          visible={visibleSnackbar}
          onDismiss={() => setVisibleSnackbar(false)}
          duration={Snackbar.DURATION_SHORT}
          style={{ backgroundColor: '#24272B', borderWidth: 1, borderColor: '#007BFF' }}
          theme={{ colors: { onSurface: '#E0E0E0' } }}  
        >
          Senha alterada com sucesso!
        </Snackbar>
      </View>
    </LinearGradient>
  );
}