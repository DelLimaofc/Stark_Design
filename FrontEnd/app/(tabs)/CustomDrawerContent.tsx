import React, { useEffect, useState } from 'react';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Modal,
  TextInput,
  TouchableOpacity,
  Button,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDrawerStatus } from '@react-navigation/drawer';
import { IconButton } from 'react-native-paper';

interface UserData {
  email: string;
  userType: string;
  photo?: string;
}

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [nome, setNome] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [nomeEditado, setNomeEditado] = useState('');
  const [loading, setLoading] = useState(false); // 🔄 estado do loader

  const isDrawerOpen = useDrawerStatus();
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    if (isDrawerOpen === 'open') {
      (async () => {
        try {
          const [email, userType, photo, id, nomeCompleto] = await Promise.all([
            AsyncStorage.getItem('userEmail'),
            AsyncStorage.getItem('userType'),
            AsyncStorage.getItem('userPhoto'),
            AsyncStorage.getItem('userId'),
            AsyncStorage.getItem('nome'),
          ]);

          if (email && userType) {
            setUser({ email, userType, photo: photo || undefined });
          } else {
            setUser(null);
          }

          setUserId(id);
          const nomeValido = nomeCompleto?.trim();
          setNome(nomeValido && nomeValido !== '' ? nomeValido : null);
        } catch (e) {
          console.error('Erro ao carregar dados do usuário:', e);
        }
      })();
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!user) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [user]);

  const handleSalvarEdicao = async () => {
    try {
      await AsyncStorage.setItem('nome', nomeEditado);
      setNome(nomeEditado);
      setModalVisible(false);
    } catch (e) {
      console.error('Erro ao salvar nome:', e);
    }
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1, backgroundColor: '#1A1A1A' }}>
      <View style={styles.header}>
        {user && (
          <IconButton
            icon="pencil"
            iconColor="#007BFF" // Azul Reator Arc
            size={20}
            onPress={() => setModalVisible(true)}
            style={styles.topLeftIcon}
            accessibilityLabel="Editar nome"
          />
        )}

        {user ? (
          <>
            <View style={{ position: 'relative' }}>
              {loading && (
                <ActivityIndicator
                  size="small"
                  color="#007BFF"
                  style={styles.loader}
                />
              )}
              <Image
                source={
                  user.photo
                    ? { uri: user.photo }
                    : require('../../assets/images/user-placeholder.png')
                }
                style={[styles.avatar, loading && { opacity: 0.3 }]}
                resizeMode="cover"
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
              />
            </View>
            <Text style={styles.name}>{nome ? nome : 'Usuário Elysium'}</Text>
            <Text style={styles.info}>ID: {userId ?? '---'}</Text>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{user.userType === '0' ? 'ADMINISTRADOR' : 'CLIENTE VIP'}</Text>
            </View>
            <Text style={styles.emailText}>{user.email}</Text>
          </>
        ) : (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.loggedOutText}>ACESSO RESTRITO</Text>
          </Animated.View>
        )}
      </View>

      <View style={{ flex: 1, paddingTop: 10 }}>
        <DrawerItemList {...props} />
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>ATUALIZAR IDENTIDADE</Text>
            <TextInput
              value={nomeEditado}
              onChangeText={setNomeEditado}
              placeholder="Digite o novo nome"
              placeholderTextColor="#666"
              style={styles.input}
            />
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 15 }}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSalvarEdicao}>
                <Text style={styles.buttonText}>SALVAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>CANCELAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </DrawerContentScrollView>
  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
  header: {
    padding: 30,
    backgroundColor: '#121212', // Antracite Profundo
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#007BFF', // Linha de luz Arc
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    marginBottom: 15,
    backgroundColor: '#2A2E32',
    borderWidth: 2,
    borderColor: '#C5A059', // Borda Ouro
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C5A059', // Ouro Champagne
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  info: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 4,
  },
  emailText: {
    fontSize: 12,
    color: '#E0E0E0',
    marginTop: 8,
  },
  badge: {
    backgroundColor: 'rgba(0, 123, 255, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  badgeText: {
    color: '#007BFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  loggedOutText: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#1A1A1A',
    padding: 25,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#007BFF',
    elevation: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007BFF',
    letterSpacing: 1,
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#0D0D0D',
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.4)',
    borderRadius: 4,
    padding: 12,
    color: '#FFF',
  },
  topLeftIcon: {
    position: 'absolute',
    top: 5,
    left: 5,
    zIndex: 1,
  },
  loader: {
    position: 'absolute',
    top: '35%',
    left: '35%',
    zIndex: 10,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007BFF',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#666',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  }
});