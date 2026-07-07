import React from 'react';
import {
  SafeAreaView,
  Image,
  ScrollView,
  View,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView
} from 'react-native';
import {
  PaperProvider,
  TextInput,
  Modal,
  Portal,
  Button,
  Text,
  Card
} from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { styles } from './styles/GerenciamentoUserStyles';
import useUserManagement from './hooks/useUserManagement';

const GerenciamentoUser = () => {
  const {
    visible,
    users,
    filteredUsers,
    newUser,
    currentUser,
    searchQuery,
    userPhoto,
    setNewUser,
    setSearchQuery,
    showModal,
    hideModal,
    addUser,
    updateUser,
    deleteUser,
    setCurrentUser,
    pickUserImage,
    setUserPhoto
  } = useUserManagement();

  return (
    <PaperProvider>
      {/* Fundo escuro tecnológico centralizado (Padrão Stark) */}
      <SafeAreaView style={[styles.container, { backgroundColor: '#121212' }]}>
        <View style={{ alignItems: 'center', marginVertical: 15 }}>
          <Image
            source={require('../../../assets/images/Elysium.png')}
            style={[styles.image, { width: 90, height: 90, resizeMode: 'contain' }]}
          />
        </View>

        <Button
          icon="plus"
          mode="contained"
          onPress={() => showModal('addUser')}
          textColor="#FFFFFF"
          // Azul Metálico Reator Arc para ações principais
          buttonColor="#007BFF"
          style={{ marginHorizontal: 15, marginBottom: 15, borderRadius: 8 }}
          contentStyle={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}
          labelStyle={{ marginLeft: 12, fontWeight: 'bold', letterSpacing: 1 }}
        >
          ADICIONAR USUÁRIO
        </Button>

        <TextInput
          label="Pesquisar Usuário"
          mode="flat"
          value={searchQuery}
          onChangeText={text => setSearchQuery(text)}
          style={[styles.searchInput, { backgroundColor: '#24272B', marginHorizontal: 15 }]} // --stark-panel
          textColor="#E0E0E0" // --stark-text
          underlineColor="rgba(255, 255, 255, 0.05)"
          activeUnderlineColor="#007BFF"
          placeholderTextColor="#525866"
        />

        <View style={[styles.titleContainer, { marginHorizontal: 15, marginTop: 20 }]}>
          <Text style={[styles.tableTitle, { color: '#007BFF', fontWeight: 'bold', letterSpacing: 1.5, textTransform: 'uppercase' }]}>
            Lista de Usuários
          </Text>
        </View>

        {/* Cards de Usuários */}
        <ScrollView contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 20, paddingTop: 10 }}>
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <Card key={user.id} style={[styles.card, { backgroundColor: '#1A1A1A', marginBottom: 12, borderLeftWidth: 3, borderLeftColor: '#007BFF' }]}>
                <Card.Title 
                  title={user.nome} 
                  subtitle={user.email} 
                  titleStyle={{ color: '#E0E0E0', fontWeight: 'bold' }}
                  subtitleStyle={{ color: '#8E8E93' }}
                />
                <Card.Content>
                  <Text style={{ color: '#E0E0E0', marginBottom: 4 }}>Senha: {user.senha}</Text>
                  <Text style={{ color: '#8E8E93' }}>Tipo: {user.tipoUsuario === 0 ? 'Administrador' : 'Cliente'}</Text>
                </Card.Content>
                <Card.Actions>
                  <Button
                    icon="pencil"
                    textColor="#007BFF"
                    onPress={() => {
                      setCurrentUser(user);
                      showModal('editUser');
                    }}
                  >
                    Editar
                  </Button>
                  <Button
                    icon="delete"
                    textColor="#FF3B30" // Vermelho padrão Stark para perigo/exclusão
                    onPress={() => {
                      setCurrentUser(user);
                      showModal('deleteUser');
                    }}
                  >
                    Excluir
                  </Button>
                </Card.Actions>
              </Card>
            ))
          ) : (
            <Text style={{ textAlign: 'center', marginTop: 20, color: '#525866' }}>Nenhum usuário encontrado</Text>
          )}
        </ScrollView>

        <Text style={[styles.counterText, { color: '#007BFF', textAlign: 'right', marginRight: 15, marginBottom: 10, fontWeight: '600' }]}>
          Total de usuários: {filteredUsers.length}
        </Text>

        {/* Modal: Adicionar */}
        <Portal>
          <Modal visible={visible.addUser} onDismiss={() => hideModal('addUser')} contentContainerStyle={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.85)' }}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, paddingTop: 50 }}>
              <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30, flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                style={{ maxHeight: '85%' }}>
                <View style={[styles.modal, { backgroundColor: '#1A1A1A', borderRadius: 12, padding: 20, borderWidth: 1, borderColor: '#24272B' }]}>
                  <View style={styles.modalContent}>
                    <View style={styles.modalHeader}><Text style={[styles.modalTitle, { color: '#007BFF', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }]}>Adicionar Usuário</Text></View>
                    <View style={styles.gridContainer}>
                      <TextInput label="Nome" mode="flat" value={newUser.nome} onChangeText={text => setNewUser(prev => ({ ...prev, nome: text }))} style={[styles.gridItem, { backgroundColor: '#24272B', marginBottom: 10 }]} textColor="#E0E0E0" underlineColor="transparent" activeUnderlineColor="#007BFF" />
                      <TextInput label="Email" mode="flat" value={newUser.email} onChangeText={text => setNewUser(prev => ({ ...prev, email: text }))} style={[styles.gridItem, { backgroundColor: '#24272B', marginBottom: 10 }]} textColor="#E0E0E0" underlineColor="transparent" activeUnderlineColor="#007BFF" />
                      <TextInput label="Senha" mode="flat" secureTextEntry value={newUser.senha} onChangeText={text => setNewUser(prev => ({ ...prev, senha: text }))} style={[styles.gridItem, { backgroundColor: '#24272B', marginBottom: 15 }]} textColor="#E0E0E0" underlineColor="transparent" activeUnderlineColor="#007BFF" />
                      
                      <Text style={{ color: '#8E8E93', marginBottom: 6, fontSize: 13, fontWeight: '500' }}>Tipo Usuário</Text>
                      <View style={{ height: 50, width: '100%', borderWidth: 1, borderColor: '#24272B', borderRadius: 6, overflow: 'hidden', backgroundColor: '#24272B' }}>
                        <Picker 
                          selectedValue={newUser.tipoUsuario} 
                          onValueChange={itemValue => setNewUser(prev => ({ ...prev, tipoUsuario: itemValue }))} 
                          style={{ height: '100%', width: '100%', color: '#E0E0E0' }}
                          dropdownIconColor="#007BFF"
                        >
                          <Picker.Item label="Administrador" value={0} style={{ backgroundColor: '#24272B', color: '#E0E0E0' }} />
                          <Picker.Item label="Cliente" value={1} style={{ backgroundColor: '#24272B', color: '#E0E0E0' }} />
                        </Picker>
                      </View>
                    </View>

                    <Text style={{ textAlign: 'center', marginBottom: 10, color: '#8E8E93', marginTop: 20, fontSize: 12 }}>
                      Clique na imagem para mudar a foto de perfil
                    </Text>
                    <View style={styles.imageContainer}>
                      <TouchableOpacity onPress={pickUserImage} style={{ alignItems: 'center' }}>
                        {userPhoto ? (
                          <Image source={{ uri: userPhoto }} style={[styles.profileImage, { borderColor: '#007BFF', borderWidth: 2, borderRadius: 50, width: 100, height: 100 }]} />
                        ) : (
                          <View style={[styles.placeholder, { backgroundColor: '#24272B', borderRadius: 50, width: 100, height: 100, justifyContent: 'center', alignItems: 'center' }]}>
                            <Image source={require('../../../assets/images/user-placeholder.png')} style={[styles.placeholderImage, { tintColor: '#525866' }]} />
                          </View>
                        )}
                      </TouchableOpacity>
                      {userPhoto && (
                        <Button mode="text" onPress={() => setUserPhoto(null)} style={{ marginTop: 8 }} textColor="#FF3B30" icon="close">Remover Foto</Button>
                      )}
                    </View>

                    <View style={[styles.modalFooter, { marginTop: 25 }]}>
                      <Button mode="contained" onPress={addUser} style={[styles.agendamentoButton, { backgroundColor: '#007BFF', borderRadius: 6 }]} labelStyle={{ fontWeight: 'bold' }}>Adicionar</Button>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </Modal>
        </Portal>

        {/* Modal: Editar */}
        <Portal>
          <Modal visible={visible.editUser} onDismiss={() => hideModal('editUser')} contentContainerStyle={[styles.modal, { backgroundColor: '#1A1A1A', borderRadius: 12, padding: 20, marginHorizontal: 20, borderWidth: 1, borderColor: '#24272B' }]}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}><Text style={[styles.modalTitle, { color: '#007BFF', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }]}>Editar Usuário</Text></View>
              <View style={styles.gridContainer}>
                <TextInput label="Nome" mode="flat" value={currentUser?.nome || ''} onChangeText={text => setCurrentUser(prev => prev ? { ...prev, nome: text } : null)} style={[styles.gridItem, { backgroundColor: '#24272B', marginBottom: 10 }]} textColor="#E0E0E0" underlineColor="transparent" activeUnderlineColor="#007BFF" />
                <TextInput label="Email" mode="flat" value={currentUser?.email || ''} onChangeText={text => setCurrentUser(prev => prev ? { ...prev, email: text } : null)} style={[styles.gridItem, { backgroundColor: '#24272B', marginBottom: 10 }]} textColor="#E0E0E0" underlineColor="transparent" activeUnderlineColor="#007BFF" />
                <TextInput label="Senha" mode="flat" secureTextEntry value={currentUser?.senha || ''} onChangeText={text => setCurrentUser(prev => prev ? { ...prev, senha: text } : null)} style={[styles.gridItem, { backgroundColor: '#24272B', marginBottom: 15 }]} textColor="#E0E0E0" underlineColor="transparent" activeUnderlineColor="#007BFF" />
                <View style={{ height: 50, borderWidth: 1, borderColor: '#24272B', borderRadius: 6, overflow: 'hidden', marginBottom: 16, backgroundColor: '#24272B' }}>
                  <Picker 
                    selectedValue={currentUser?.tipoUsuario} 
                    onValueChange={itemValue => setCurrentUser(prev => prev ? { ...prev, tipoUsuario: itemValue } : { tipoUsuario: itemValue, nome: '', senha: '', email: '' })} 
                    style={{ height: '100%', width: '100%', color: '#E0E0E0' }}
                    dropdownIconColor="#007BFF"
                  >
                    <Picker.Item label="Administrador" value={0} style={{ backgroundColor: '#24272B', color: '#E0E0E0' }} />
                    <Picker.Item label="Cliente" value={1} style={{ backgroundColor: '#24272B', color: '#E0E0E0' }} />
                  </Picker>
                </View>
              </View>
              <View style={[styles.modalFooter, { marginTop: 15 }]}>
                <Button mode="contained" onPress={updateUser} style={[styles.agendamentoButton, { backgroundColor: '#007BFF', borderRadius: 6 }]} labelStyle={{ fontWeight: 'bold' }}>Atualizar</Button>
              </View>
            </View>
          </Modal>
        </Portal>

        {/* Modal: Deletar */}
        <Portal>
          <Modal visible={visible.deleteUser} onDismiss={() => hideModal('deleteUser')} contentContainerStyle={[styles.modal, { backgroundColor: '#1A1A1A', borderRadius: 12, padding: 25, marginHorizontal: 20, borderWidth: 1, borderColor: '#FF3B30' }]}>
            <View style={styles.modalContent}>
              <Text style={{ fontSize: 16, marginBottom: 24, color: '#E0E0E0', textAlign: 'center', lineHeight: 24 }}>
                Deseja realmente excluir o usuário <Text style={{ fontWeight: 'bold', color: '#FF3B30' }}>{currentUser?.nome}</Text>? Esta ação é irreversível.
              </Text>
              <View style={[styles.modalFooter, { flexDirection: 'row', justifyContent: 'center' }]}>
                <Button mode="outlined" onPress={() => hideModal('deleteUser')} style={{ marginRight: 15, borderRadius: 6, borderColor: '#525866' }} textColor="#8E8E93">Cancelar</Button>
                <Button mode="contained" onPress={deleteUser} buttonColor="#FF3B30" style={{ borderRadius: 6 }} labelStyle={{ fontWeight: 'bold' }}>Excluir</Button>
              </View>
            </View>
          </Modal>
        </Portal>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default GerenciamentoUser;