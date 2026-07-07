import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type FilterType = 'all' | 'web' | 'design' | 'photography';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
  };

const portfolioItems = [
  { 
    id: '1', 
    imgSrc: require('../../../assets/images/mark1.png'), 
    category: 'web', 
    title: 'Mark I', 
    description: 'Corte preciso e geométrico para otimizar sua aerodinâmica facial.' 
  },
  { 
    id: '2', 
    imgSrc: require('../../../assets/images/ajustedechassis2.png'), 
    category: 'web', 
    title: 'Ajuste de Chassis', 
    description: 'Escultura de barba com hidratação térmica e redução de atrito.' 
  },
  { 
    id: '3', 
    imgSrc: require('../../../assets/images/protocolovingador3.png'), 
    category: 'design', 
    title: 'Protocolo Vingador', 
    description: 'Upgrade completo para uma presença de liderança em qualquer missão.' 
  },
  { 
    id: '4', 
    imgSrc: require('../../../assets/images/descontaminacaonano4.png'), 
    category: 'design', 
    title: 'Descontaminação Nano', 
    description: 'Limpeza profunda dos poros com esfoliação iônica e ozônio.' 
  },
  { 
    id: '5', 
    imgSrc: require('../../../assets/images/prevestimentodetitanio5.png'), 
    category: 'photography', 
    title: 'Revestimento de Titânio', 
    description: 'Camuflagem de fios e falhas com pigmentação de alta fixação.' 
  },
  { 
    id: '6', 
    imgSrc: require('../../../assets/images/iniciativaironman6.png'), 
    category: 'photography', 
    title: 'Iniciativa Iron Man', 
    description: 'Preparação premium com massagem relaxante e calibração total do estilo.' 
  },
];

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const openImageModal = (imageSrc: string) => {
    setSelectedImage(imageSrc);
    setIsModalVisible(true);
  };

  const closeImageModal = () => {
    setIsModalVisible(false);
    setSelectedImage(null);
  };

  return (
    <LinearGradient
      colors={['#24272B', '#1A1A1A', '#0D0D0D']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Botões de Filtro com Scroll Horizontal */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'all' && styles.activeFilter]}
          onPress={() => handleFilterChange('all')}
        >
          <Text style={[styles.filterText, activeFilter === 'all' && styles.activeFilterText]}>TODOS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'web' && styles.activeFilter]}
          onPress={() => handleFilterChange('web')}
        >
          <Text style={[styles.filterText, activeFilter === 'web' && styles.activeFilterText]}>MAIS VENDIDOS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'design' && styles.activeFilter]}
          onPress={() => handleFilterChange('design')}
        >
          <Text style={[styles.filterText, activeFilter === 'design' && styles.activeFilterText]}>MAIS ACESSADOS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === 'photography' && styles.activeFilter]}
          onPress={() => handleFilterChange('photography')}
        >
          <Text style={[styles.filterText, activeFilter === 'photography' && styles.activeFilterText]}>COMENTADOS</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Grid de Cards */}
      <FlatList
        data={filteredItems}
        renderItem={({ item }) => (
          <View style={styles.portfolioItem}>
            <Image source={item.imgSrc} style={styles.image} />
            <View style={styles.content}>
              <View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
              <TouchableOpacity style={styles.viewButton} onPress={() => openImageModal(item.imgSrc)}>
                <Text style={styles.viewButtonText}>SCAN</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={styles.columnWrapper}
      />

      {/* Modal de Imagem Ampliada */}
      <Modal visible={isModalVisible} transparent animationType="fade" onRequestClose={closeImageModal}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.modalCloseButton} onPress={closeImageModal}>
            <Text style={styles.modalCloseText}>CLOSE</Text>
          </TouchableOpacity>
          {selectedImage && (
            <Image
              source={typeof selectedImage === 'string' ? { uri: selectedImage } : selectedImage}
              style={styles.modalImage}
            />
          )}
        </View>
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  filters: {
    flexDirection: 'row',
    marginBottom: 16,
    maxHeight: 40,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.3)',
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeFilter: {
    backgroundColor: 'transparent',
    borderColor: '#007BFF',
    borderWidth: 2,
  },
  filterText: {
    fontSize: 10,
    color: '#888',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  activeFilterText: {
    color: '#007BFF',
  },
  portfolioItem: {
    flex: 1,
    margin: 4,
    backgroundColor: '#2A2E32',
    borderRadius: 4,
    overflow: 'hidden',
    maxWidth: '31.5%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  columnWrapper: {
    justifyContent: 'flex-start',
  },
  image: {
    width: '100%',
    height: 90,
  },
  content: {
    padding: 6,
    justifyContent: 'space-between',
    height: 140,
  },
  title: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#C5A059',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  description: {
    fontSize: 10,
    color: '#E0E0E0',
    lineHeight: 12,
  },
  viewButton: {
    marginTop: 8,
    backgroundColor: 'transparent',
    paddingVertical: 5,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#007BFF',
  },
  viewButtonText: {
    color: '#007BFF',
    textAlign: 'center',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  }, 
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#C5A059',
    borderRadius: 2,
  },
  modalCloseText: {
    color: '#C5A059',
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalImage: {
    width: '95%',
    height: '75%',
    resizeMode: 'contain',
    borderColor: '#007BFF',
    borderWidth: 1,
  },
});

export default Portfolio;
