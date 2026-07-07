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
  const [loading, setLoading] = useState(false);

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
    if (!nomeEditado.trim()) return;
    try {
      await AsyncStorage.setItem('nome', nomeEditado.trim());
      setNome(nomeEditado.trim());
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
            icon="pencil text"
            iconColor="#007BFF" // Azul Reator Arc
            size={18}
            onPress={() => {
              setNomeEditado(nome || '');
              setModalVisible(true)}
            }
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
            <Text style={styles.name}>{nome ? nome : 'Operador Stark'}</Text>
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

      <View style={{ flex: 1, paddingTop: 12 }}>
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
              placeholderTextColor="#525866"
              style={styles.input}
              autoCapitalize="words"
            />
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSalvarEdicao}>
                <Text style={styles.buttonText}>SALVAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={[styles.buttonText, { color: '#8E8E93' }]}>CANCELAR</Text>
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
    paddingTop: 40,
    paddingBottom: 25,
    backgroundColor: '#121212', // Antracite Profundo
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderBottomColor: '#007BFF', // Linha de luz Arc
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    marginBottom: 12,
    backgroundColor: '#24272B',
    borderWidth: 2,
    borderColor: '#C5A059', // Borda Ouro Stark
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E0E0E0', 
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    paddingHorizontal: 15,
  },
  info: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  emailText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 8,
  },
  badge: {
    backgroundColor: 'rgba(0, 123, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(0, 123, 255, 0.4)',
  },
  badgeText: {
    color: '#007BFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  loggedOutText: {
    fontSize: 13,
    color: '#FF3B30',
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    paddingVertical: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#151719', // --stark-panel profundo
    padding: 25,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#007BFF',
    elevation: 12,
  },
  modalTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007BFF',
    letterSpacing: 1.5,
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#24272B',
    borderRadius: 6,
    padding: 12,
    color: '#E0E0E0',
    fontSize: 14,
  },
  topLeftIcon: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 1,
    margin: 0,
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
    borderRadius: 6,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#24272B',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  }
});