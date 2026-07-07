import React from 'react';
import {
  View, Text, Image, StyleSheet, TouchableOpacity,
  FlatList, ListRenderItem, Linking
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const images = {
  b1: require('../../../assets/images/mark1.png'),
  b2: require('../../../assets/images/ajustedechassis2.png'),
  b3: require('../../../assets/images/protocolovingador3.png'),
  b4: require('../../../assets/images/descontaminacaonano4.png'),
  b5: require('../../../assets/images/revestimentodetitanio5.png'),
};

interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  image: any;
  link: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Corte preciso e geométrico para otimizar sua aerodinâmica facial.',
    date: '20 de março de 2024',
    author: 'Brasil Agora',
    image: images.b1,
    link: 'https://brasilagoraonline.com.br/noticias/2024/01/cuidados-com-a-pele-no-verao-especialista-destaca-a-importancia-da-protecao-dermatologica/',
  },
  {
    id: '2',
    title: 'Escultura de barba com hidratação térmica e redução de atrito.',
    date: '24 de maio de 2022',
    author: 'Marie Claire',
    image: images.b2,
    link: 'https://revistamarieclaire.globo.com/Beleza/noticia/2022/05/ativos-organicos-e-naturais-potencializam-acao-de-produtos-na-rotina-de-skincare.html',
  },
  {
    id: '3',
    title: 'Upgrade completo para uma presença de liderança em qualquer missão. ',
    date: '29 de fevereiro de 2024',
    author: 'iapcosmeticos',
    image: images.b3,
    link: 'https://blog.iapcosmeticos.com.br/pele-no-inverno/',
  },
  {
    id: '4',
    title: 'Limpeza profunda dos poros com esfoliação iônica e ozônio.',
    date: '30 de abril de 2024',
    author: 'Dermaclub',
    image: images.b4,
    link: 'https://www.dermaclub.com.br/blog/rosto/pele-madura.html',
  },
  {
    id: '5',
    title: 'Camuflagem de fios e falhas com pigmentação de alta fixação.',
    date: '04 de janeiro de 2024',
    author: 'Vogue',
    image: images.b5,
    link: 'https://vogue.globo.com/beleza/noticia/2024/01/5-dicas-para-ter-uma-pele-saudavel-em-2024-indicadas-por-uma-dermatologista.ghtml',
  },
];

const BlogScreen: React.FC = () => {
  const renderItem: ListRenderItem<BlogPost> = ({ item }) => (
    <View style={styles.blogItem}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.intro}>
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.author}>{item.author}</Text>
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <TouchableOpacity onPress={() => Linking.openURL(item.link)} style={styles.button}>
          <Text style={styles.buttonText}>ACCESS LOGS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={['#24272B', '#1A1A1A', '#0D0D0D']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Text style={styles.heading}>SKINCARE INTELLIGENCE</Text>

      <FlatList
        data={blogPosts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatList}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007BFF', // Azul Reator Arc
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  flatList: {
    paddingHorizontal: 15,
  },
  blogItem: {
    backgroundColor: '#2A2E32', // Grafite escovado
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    width: 330,
    height: 410,
    borderWidth: 1,
    borderColor: 'rgba(0, 123, 255, 0.3)', // Borda azul sutil
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 4,
    marginBottom: 12,
    opacity: 0.9,
  },
  content: {
    paddingHorizontal: 5,
  },
  intro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  date: {
    fontSize: 11,
    color: '#C5A059', // Destaque em Ouro
    fontWeight: '600',
  },
  author: {
    fontSize: 11,
    color: '#8E8E93',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#E0E0E0', // Silver Chrome
    marginBottom: 15,
    height: 50,
  },
  button: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007BFF',
    paddingVertical: 12,
    borderRadius: 2,
    alignItems: 'center',
    marginTop: 5,
  },
  buttonText: {
    color: '#007BFF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default BlogScreen;
