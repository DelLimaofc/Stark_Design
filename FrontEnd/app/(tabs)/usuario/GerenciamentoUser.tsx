import React from 'react';
import {
  SafeAreaView,
  Image,
  ScrollView,
  View,
  Alert,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView
} from 'react-native';
import {
  PaperProvider,
  TextInput,
  Modal,
  Portal,
  IconButton,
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
      {/* Fundo escuro tecnológico para área administrativa */}
      <SafeAreaView style={[styles.container, { backgroundColor: '#0D0D0D' }]}>
        <Image
          source={require('../../../assets/images/Elysium.png')}
          style={styles.image}
        />

        <Button
          icon="plus"
          mode="contained"
          onPress={() => showModal('addUser')}
          textColor="white"
          // Azul Metálico Stark para ações principais
          buttonColor="#007BFF"
          contentStyle={{ flexDirection: 'row', alignItems: 'center' }}
          labelStyle={{ marginLeft: 12, fontWeight: 'bold' }}
        >
          Adicionar Usuário
        </Button>

        <TextInput
          label="Pesquisar Usuário"
          mode="outlined"
          value={searchQuery}
          onChangeText={text => setSearchQuery(text)}
          style={[styles.searchInput, { backgroundColor: '#1A1A1A' }]}
          textColor="#FFFFFF"
          outlineColor="#333"
          activeOutlineColor="#007BFF"
          placeholderTextColor="#8E8E93"
        />

        <View style={styles.titleContainer}>
          <Text style={[styles.tableTitle, { color: '#007BFF' }]}>Lista de Usuários</Text>
        </View>

        {/* Cards de Usuários */}
        <ScrollView contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 20 }}>
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <Card key={user.id} style={[styles.card, { backgroundColor: '#1A1A1A', marginBottom: 10 }]}>
                <Card.Title 
                  title={user.nome} 
                  subtitle={user.email} 
                  titleStyle={{ color: '#FFFFFF' }}
                  subtitleStyle={{ color: '#00C2FF' }}
                />
                <Card.Content>
                  <Text style={{ color: '#E0E0E0' }}>Senha: {user.senha}</Text>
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
                    textColor="#FF3B30" // Vermelho padrão para perigo/exclusão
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
            <Text style={{ textAlign: 'center', marginTop: 20, color: '#8E8E93' }}>Nenhum usuário encontrado</Text>
          )}
        </ScrollView>

        <Text style={[styles.counterText, { color: '#00C2FF' }]}>Total de usuários: {filteredUsers.length}</Text>

        {/* Modal: Adicionar */}
        <Portal>
          <Modal visible={visible.addUser} onDismiss={() => hideModal('addUser')} contentContainerStyle={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.8)' }}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, paddingTop: 50 }}>
              <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30, flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
                style={{ maxHeight: '85%' }}>
                <View style={[styles.modal, { backgroundColor: '#1A1A1A', borderRadius: 15 }]}>
                  <View style={styles.modalContent}>
                    <View style={styles.modalHeader}><Text style={[styles.modalTitle, { color: '#007BFF' }]}>Adicionar Usuário</Text></View>
                    <View style={styles.gridContainer}>
                      <TextInput label="Nome" mode="outlined" value={newUser.nome} onChangeText={text => setNewUser(prev => ({ ...prev, nome: text }))} style={[styles.gridItem, { backgroundColor: '#0D0D0D' }]} textColor="#FFF" activeOutlineColor="#007BFF" />
                      <TextInput label="Email" mode="outlined" value={newUser.email} onChangeText={text => setNewUser(prev => ({ ...prev, email: text }))} style={[styles.gridItem, { backgroundColor: '#0D0D0D' }]} textColor="#FFF" activeOutlineColor="#007BFF" />
                      <TextInput label="Senha" mode="outlined" secureTextEntry value={newUser.senha} onChangeText={text => setNewUser(prev => ({ ...prev, senha: text }))} style={[styles.gridItem, { backgroundColor: '#0D0D0D' }]} textColor="#FFF" activeOutlineColor="#007BFF" />
                      <Text style={{ color: '#8E8E93', marginBottom: 5 }}>Tipo Usuário</Text>
                      <View style={{ height: 53, width: '100%', borderWidth: 1, borderColor: '#333', borderRadius: 5, overflow: 'hidden', backgroundColor: '#0D0D0D' }}>
                        <Picker 
                          selectedValue={newUser.tipoUsuario} 
                          onValueChange={itemValue => setNewUser(prev => ({ ...prev, tipoUsuario: itemValue }))} 
                          style={{ height: '100%', width: '100%', color: '#FFF' }}
                          dropdownIconColor="#007BFF"
                        >
                          <Picker.Item label="Administrador" value={0} />
                          <Picker.Item label="Cliente" value={1} />
                        </Picker>
                      </View>
                    </View>

                    <Text style={{ textAlign: 'center', marginBottom: 8, color: '#00C2FF', marginTop: 15 }}>
                      Clique na imagem para mudar a foto de perfil
                    </Text>
                    <View style={styles.imageContainer}>
                      <TouchableOpacity onPress={pickUserImage}>
                        {userPhoto ? (
                          <Image source={{ uri: userPhoto }} style={[styles.profileImage, { borderColor: '#007BFF', borderWidth: 2 }]} />
                        ) : (
                          <View style={[styles.placeholder, { backgroundColor: '#333' }]}>
                            <Image source={require('../../../assets/images/user-placeholder.png')} style={styles.placeholderImage} />
                          </View>
                        )}
                      </TouchableOpacity>
                      {userPhoto && (
                        <Button mode="outlined" onPress={() => setUserPhoto(null)} style={{ marginTop: 10 }} textColor="#FF3B30" icon="close" color="#FF3B30">Remover Foto</Button>
                      )}
                    </View>

                    <View style={styles.modalFooter}>
                      <Button mode="contained" onPress={addUser} style={[styles.agendamentoButton, { backgroundColor: '#007BFF' }]}>Adicionar</Button>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </Modal>
        </Portal>

        {/* Modal: Editar */}
        <Portal>
          <Modal visible={visible.editUser} onDismiss={() => hideModal('editUser')} contentContainerStyle={[styles.modal, { backgroundColor: '#1A1A1A' }]}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}><Text style={[styles.modalTitle, { color: '#00C2FF' }]}>Editar Usuário</Text></View>
              <View style={styles.gridContainer}>
                <TextInput label="Nome" mode="outlined" value={currentUser?.nome || ''} onChangeText={text => setCurrentUser(prev => prev ? { ...prev, nome: text } : null)} style={[styles.gridItem, { backgroundColor: '#0D0D0D' }]} textColor="#FFF" activeOutlineColor="#00C2FF" />
                <TextInput label="Email" mode="outlined" value={currentUser?.email || ''} onChangeText={text => setCurrentUser(prev => prev ? { ...prev, email: text } : null)} style={[styles.gridItem, { backgroundColor: '#0D0D0D' }]} textColor="#FFF" activeOutlineColor="#00C2FF" />
                <TextInput label="Senha" mode="outlined" secureTextEntry value={currentUser?.senha || ''} onChangeText={text => setCurrentUser(prev => prev ? { ...prev, senha: text } : null)} style={[styles.gridItem, { backgroundColor: '#0D0D0D' }]} textColor="#FFF" activeOutlineColor="#00C2FF" />
                <View style={{ height: 53, borderWidth: 1, borderColor: '#333', borderRadius: 5, overflow: 'hidden', marginBottom: 16, backgroundColor: '#0D0D0D' }}>
                  <Picker 
                    selectedValue={currentUser?.tipoUsuario} 
                    onValueChange={itemValue => setCurrentUser(prev => prev ? { ...prev, tipoUsuario: itemValue } : { tipoUsuario: itemValue, nome: '', senha: '', email: '' })} 
                    style={{ height: '100%', width: '100%', color: '#FFF' }}
                    dropdownIconColor="#00C2FF"
                  >
                    <Picker.Item label="Administrador" value={0} />
                    <Picker.Item label="Cliente" value={1} />
                  </Picker>
                </View>
              </View>
              <View style={styles.modalFooter}>
                <Button mode="contained" onPress={updateUser} style={[styles.agendamentoButton, { backgroundColor: '#00C2FF' }]}>Atualizar</Button>
              </View>
            </View>
          </Modal>
        </Portal>

        {/* Modal: Deletar */}
        <Portal>
          <Modal visible={visible.deleteUser} onDismiss={() => hideModal('deleteUser')} contentContainerStyle={[styles.modal, { backgroundColor: '#1A1A1A' }]}>
            <View style={styles.modalContent}>
              <Text style={{ fontSize: 18, marginBottom: 16, color: '#FFFFFF' }}>
                Deseja realmente excluir o usuário <Text style={{ fontWeight: 'bold', color: '#FF3B30' }}>{currentUser?.nome}</Text>?
              </Text>
              <View style={styles.modalFooter}>
                <Button mode="outlined" onPress={() => hideModal('deleteUser')} style={{ marginRight: 10 }} textColor="#8E8E93" color="#333">Cancelar</Button>
                <Button mode="contained" onPress={deleteUser} buttonColor="#FF3B30">Excluir</Button>
              </View>
            </View>
          </Modal>
        </Portal>
      </SafeAreaView>
    </PaperProvider>
  );
};

export default GerenciamentoUser;