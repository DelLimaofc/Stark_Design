import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D', // Fundo principal escuro absoluto Stark Tech
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
  },
  scrollContent: {
    paddingBottom: 40,
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 35,
    alignSelf: 'center',
  },
  imageWrapper: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: '#121212',
    borderWidth: 1.5,
    borderColor: '#C5A059', // Acabamento circular em Dourado Stark Luxo
    elevation: 8,
    shadowColor: '#007BFF', // Brilho projetado em Azul Reator Arc
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  brand: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF', // Branco Puro para contraste limpo
    letterSpacing: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#007BFF', // Título em destaque com a cor do reator
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  input: {
    width: '100%',
    marginBottom: 16,
    backgroundColor: '#121212', // Entrada de dados integrada ao painel escuro
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#24272B', // Borda discreta metálica
    padding: 14,
    color: '#E0E0E0',
  },
  button: {
    backgroundColor: '#007BFF', // Botão energizado com Azul Reator Arc
    borderRadius: 6,
    padding: 14,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#007BFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  link: {
    marginTop: 25,
    textAlign: 'center',
    color: '#8E8E93', // Prata Metálico / Cinza Espacial
    fontWeight: '600',
    fontSize: 14,
    letterSpacing: 0.8,
    textTransform: 'uppercase', // Estilo console HUD
    textDecorationLine: 'none',
  },
  uploadButton: {
    marginTop: 20,
    padding: 12,
    backgroundColor: 'transparent',
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007BFF', // Borda estilizada em Azul Arc
  },
  uploadButtonText: {
    color: '#007BFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginTop: 12,
    alignSelf: 'center',
    borderWidth: 1.5,
    borderColor: '#C5A059', // Preview contornado em Ouro Stark
  },  
  photoContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60, // Formato arredondado premium para avatar de perfil
    borderWidth: 2,
    borderColor: '#C5A059', // Dourado de Luxo Stark substituindo o antigo marrom
    backgroundColor: '#121212',
    resizeMode: 'cover',
  },
});