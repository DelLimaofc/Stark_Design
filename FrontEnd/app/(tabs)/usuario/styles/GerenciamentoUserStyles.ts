// src/screens/GerenciamentoUser/styles.ts

import { StyleSheet, Dimensions } from 'react-native';
const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#0D0D0D', // Fundo escuro absoluto Stark Tech
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
    marginBottom: 10,
    borderRadius: 50,
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: '#C5A059', // Dourado de Luxo Stark
  },
  tableHeader: {
    backgroundColor: '#1A1A1A', // Antracite Premium para o Header
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomWidth: 1.5,
    borderBottomColor: '#007BFF', // Linha guia em Azul Reator
  },
  dataTable: {
    width: '100%',
    minWidth: undefined,
    flexShrink: 1,
  },
  verticalScroll: {
    maxHeight: 250,
  },
  scrollContainer: {
    flexDirection: 'row',
    maxWidth: '100%',
  },
  modal: {
    backgroundColor: '#151719', // Painel Escuro Premium
    padding: 20,
    borderRadius: 8,
    width: '85%',
    maxHeight: '90%',
    alignSelf: 'center',
    borderWidth: 1.5,
    borderColor: '#007BFF', // Brilho de contenção Arc
    elevation: 15,
    shadowColor: '#007BFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  modalHeader: {
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 123, 255, 0.3)',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  modalContent: {
    marginBottom: 8,
    flexShrink: 1,
  },
  gridContainer: {
    flexDirection: 'column',
    marginBottom: 4,
  },
  gridItem: {
    marginBottom: 6,
  },
  modalText: {
    fontSize: 14,
    color: '#E0E0E0', // Texto claro de alta legibilidade
    marginBottom: 4,
  },
  bold: {
    fontWeight: 'bold',
    color: '#007BFF', // Destaques em Azul Reator
  },
  modalFooter: {
    backgroundColor: '#1A1A1A',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    marginTop: 12,
  },
  deleteButton: {
    backgroundColor: '#FF3B30', // Vermelho Destrutivo Stark (Alerta Máximo)
    width: '100%',
    borderRadius: 6,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 6,
  },
  columnHeader: {
    width: 180,
    borderRightWidth: 1,
    borderRightColor: '#24272B', // Divisor metálico discreto
    justifyContent: 'center',
    alignItems: 'center',
  },
  columnCell: {
    width: 180,
    borderRightWidth: 1,
    borderRightColor: '#24272B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  columnHeaderText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#24272B',
    borderRadius: 6,
    padding: 8,
    backgroundColor: '#121212',
  },
  agendamentoButton: {
    backgroundColor: '#007BFF', // Ações secundárias em Azul Reator
    borderRadius: 6,
  },
  searchInput: {
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#24272B',
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#121212', // Input integrado ao HUD escuro
    color: '#FFFFFF',
    fontSize: 13,
  },
  searchInputFocused: {
    borderColor: '#007BFF', // Brilho ativo ao focar
    backgroundColor: '#16191D',
  },
  counterText: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'left',
    color: '#8E8E93', // Cinza Espacial
    letterSpacing: 1,
  },
  titleContainer: {
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#007BFF',
    borderRadius: 4,
    padding: 10,
    marginBottom: 12,
  },
  tableTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#C5A059', // Título principal em Ouro de Luxo
    textAlign: 'center',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  zebraRowEven: {
    backgroundColor: '#121212', // Zebrado Escuro Genuíno
  },
  zebraRowOdd: {
    backgroundColor: '#1A1A1A', // Variação sutil de bloco metalizado
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    resizeMode: 'cover',
    borderWidth: 1.5,
    borderColor: '#C5A059',
  },
  placeholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#24272B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  placeholderImage: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
    tintColor: '#8E8E93',
  },
  card: {
    marginBottom: 12,
    backgroundColor: '#151719', // Card estilo console blindado
    borderRadius: 6,
    elevation: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#24272B',
  }
});