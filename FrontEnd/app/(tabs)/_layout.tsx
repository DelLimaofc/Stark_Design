import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { LinearGradient } from 'expo-linear-gradient';
import { RouteProp } from '@react-navigation/native';

// Telas do Ecossistema
import LoginScreen from '../(tabs)/usuario/Login';
import RegistroUser from '../(tabs)/usuario/RegistroUser';
import GerenciamentoServico from '../(tabs)/servico/GerenciamentoServico';
import HomeScreen from './index';
import AboutScreen from './Index/AboutScreen';
import ServiceScreen from './Index/ServiceScreen';
import PortfolioScreen from './Index/PortfolioScreen';
import TestimonialScreen from './Index/TestimonialScreen';
import BlogScreen from './Index/BlogScreen';
import ContactScreen from './Index/ContactScreen';
import CadastroAtendimento from './agendamento/CadastroAtendimento';
import GerenciamentoUser from '../(tabs)/usuario/GerenciamentoUser';
import GerenciamentoAgendamentoUser from '../(tabs)/agendamento/GerenciamentoAgendamentoUser';
import GerenciamentoAgendamento from '../(tabs)/agendamento/GerenciamentoAgendamento';
import Relatorio from '../(tabs)/agendamento/Relatorio';
import AlterarSenhaScreen from '../(tabs)/usuario/AlterarSenha';
import RedefinirSenhaScreen from '../(tabs)/usuario/RedefinirSenha';
import CustomDrawerContent from './CustomDrawerContent';

type ColorScheme = 'light' | 'dark';

const DrawerNavigator = createDrawerNavigator();
const TabNavigator = createBottomTabNavigator();

function Tabs() {
  return (
    <TabNavigator.Navigator
      initialRouteName="Home"
      screenOptions={({ route }: { route: RouteProp<any, any> }) => ({
        tabBarIcon: ({ color, size }: { color: string; size: number }) => {
          switch (route.name) {
            case 'Home':
              return <MaterialIcons name="home" size={size} color={color} />;
            case 'Sobre nos':
              return <MaterialIcons name="info" size={size} color={color} />;
            case 'Nossos serviços':
              return <FontAwesome5 name="tools" size={size - 2} color={color} />;
            case 'Portfolio':
              return <MaterialIcons name="work" size={size} color={color} />;
            case 'Depoimentos':
              return <FontAwesome5 name="comments" size={size - 2} color={color} />;
            case 'Noticias sobre nossos serviços':
              return <MaterialIcons name="article" size={size} color={color} />;
            case 'Contate -me':
              return <MaterialIcons name="contact-page" size={size} color={color} />;
            default:
              return <MaterialIcons name="home" size={size} color={color} />;
          }
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: 'bold',
          letterSpacing: 1,
        },
        headerTitleAlign: 'center',
        headerBackground: () => (
          <LinearGradient
            colors={['#1A1A1A', '#007BFF']} // Antracite para Azul Reator Arc
            style={styles.headerGradient}
            start={[0, 0]}
            end={[1, 0]}
          />
        ),
        tabBarActiveTintColor: '#007BFF', // Glow ativo do Reator
        tabBarInactiveTintColor: '#8E8E93',
        tabBarLabel: ({ focused, color }) => (
          <Text style={{ color, textAlign: 'center', fontSize: 9, fontWeight: focused ? 'bold' : 'normal', letterSpacing: 0.3 }}>
            {route.name === 'Noticias sobre nossos serviços' ? 'Notícias' : route.name}
          </Text>
        ),
        tabBarStyle: {
          backgroundColor: '#121212', // Fundo escuro tecnológico absoluto
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 10,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.4,
          shadowRadius: 10,
          paddingBottom: 8,
          height: 65,
          borderTopWidth: 1.5,
          borderTopColor: 'rgba(0, 123, 255, 0.3)', // Detalhe em azul energizado
        },
      })}
    >
      <TabNavigator.Screen name="Home" component={HomeScreen} options={{ title: 'Página Inicial' }} />
      <TabNavigator.Screen name="Sobre nos" component={AboutScreen} options={{ title: 'Sobre Nós' }} />
      <TabNavigator.Screen name="Nossos serviços" component={ServiceScreen} options={{ title: 'Serviços' }} />
      <TabNavigator.Screen name="Portfolio" component={PortfolioScreen} options={{ title: 'Portfólio' }} />
      <TabNavigator.Screen name="Depoimentos" component={TestimonialScreen} options={{ title: 'Depoimentos' }} />
      <TabNavigator.Screen name="Noticias sobre nossos serviços" component={BlogScreen} options={{ title: 'Notícias' }} />
      <TabNavigator.Screen name="Contate -me" component={ContactScreen} options={{ title: 'Contato' }} />
    </TabNavigator.Navigator>
  );
}

export default function DrawerLayout() {
  const [userType, setUserType] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  const loadUserData = async () => {
    try {
      const userTypeStored = await AsyncStorage.getItem('userType');
      setUserType(userTypeStored);
    } catch (error) {
      console.error('Erro ao obter dados do AsyncStorage:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  if (loading) {
    return null;
  }

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      setUserType(null);
    } catch (error) {
      console.error('Erro ao remover dados do usuário:', error);
    }
  };

  return (
    <DrawerNavigator.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({ navigation }) => ({
        drawerStyle: {
          backgroundColor: '#1A1A1A', // Painel Lateral Escuro Stark
          width: 270,
          borderRightWidth: 1.5,
          borderRightColor: '#007BFF',
        },
        drawerActiveTintColor: '#007BFF',
        drawerInactiveTintColor: '#E0E0E0',
        drawerActiveBackgroundColor: 'rgba(0, 123, 255, 0.1)',
        drawerLabelStyle: {
          fontWeight: '500',
          letterSpacing: 0.5
        },
        headerLeft: () => (
          <Pressable
            onPress={async () => {
              await loadUserData();
              navigation.toggleDrawer();
            }}
            style={{ marginLeft: 15 }}
          >
            <MaterialIcons name="menu" size={28} color="#FFFFFF" />
          </Pressable>
        ),
      })}
    >
      <DrawerNavigator.Screen
        name="Home"
        component={Tabs}
        options={{
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={require('../../assets/images/logo.png')}
                style={{
                  width: 32,
                  height: 32,
                  marginRight: 10,
                  borderRadius: 16,
                  borderWidth: 1.5,
                  borderColor: '#C5A059', // Sutil acabamento em Dourado Stark Luxo
                }}
                resizeMode="contain"
              />
              <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1.5 }}>
                STARK DESIGN
              </Text>
            </View>
          ),
          headerTitleAlign: 'center',
          headerTintColor: '#FFFFFF',
          headerBackground: () => (
            <LinearGradient
              colors={['#1A1A1A', '#007BFF']}
              style={{ flex: 1 }}
              start={[0, 0]}
              end={[1, 0]}
            />
          ),
          drawerIcon: ({ color }) => (
            <MaterialIcons name="home" size={24} color={color} />
          ),
        }}
      />

      {userType !== '0' && userType !== '1' && (
        <>
          <DrawerNavigator.Screen
            name="Login"
            component={LoginScreen}
            options={{
              title: 'Acesso Restrito',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="login" size={24} color={color} />
              ),
            }}
          />

          <DrawerNavigator.Screen
            name="RegistroUser"
            component={RegistroUser}
            options={{
              title: 'Criar Conta Tech',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="person-add" size={24} color={color} />
              ),
            }}
          />
        </>
      )}

      {userType === '0' && (
        <>
          <DrawerNavigator.Screen
            name="GerenciamentoUser"
            component={GerenciamentoUser}
            options={{
              title: 'Painel Administrativo',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <FontAwesome5 name="users-cog" size={20} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="GerenciamentoAgendamento"
            component={GerenciamentoAgendamento}
            options={{
              title: 'Controle de Agenda',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialCommunityIcons name="calendar-edit" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="GerenciamentoServico"
            component={GerenciamentoServico}
            options={{
              title: 'Catálogo de Serviços',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <FontAwesome5 name="concierge-bell" size={20} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="Relatorio"
            component={Relatorio}
            options={{
              title: 'Análise de Dados',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="analytics" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="AlterarSenha"
            component={AlterarSenhaScreen}
            options={{
              title: 'Segurança da Conta',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="password" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="RedefinirSenha"
            component={RedefinirSenhaScreen}
            options={{
              title: 'Recuperar Acesso',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="lock-reset" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="Sair"
            options={{
              title: 'Desconectar Protocolo',
              drawerIcon: () => (
                <MaterialIcons name="logout" size={24} color="#FF3B30" />
              ),
              drawerLabelStyle: { color: '#FF3B30', fontWeight: 'bold' }
            }}
            component={() => null}
            listeners={({ navigation }) => ({
              focus: () => {
                handleLogout();
                navigation.closeDrawer();
              },
            })}
          />
        </>
      )}

      {userType === '1' && (
        <>
          <DrawerNavigator.Screen
            name="GerenciamentoAgendamentoUser"
            component={GerenciamentoAgendamentoUser}
            options={{
              title: 'Meus Agendamentos',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialCommunityIcons name="calendar-check" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="CadastroAtendimento"
            component={CadastroAtendimento}
            options={{
              title: 'Novo Agendamento',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <FontAwesome5 name="calendar-plus" size={20} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="AlterarSenha"
            component={AlterarSenhaScreen}
            options={{
              title: 'Segurança',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="password" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="RedefinirSenha"
            component={RedefinirSenhaScreen}
            options={{
              title: 'Redefinir Senha',
              headerBackground: () => (
                <LinearGradient
                  colors={['#1A1A1A', '#007BFF']}
                  style={{ flex: 1 }}
                  start={[0, 0]}
                  end={[1, 0]}
                />
              ),
              headerTintColor: '#FFFFFF',
              drawerIcon: ({ color }) => (
                <MaterialIcons name="lock-reset" size={24} color={color} />
              ),
            }}
          />
          <DrawerNavigator.Screen
            name="Sair"
            options={{
              title: 'Sair do Sistema',
              drawerIcon: () => (
                <MaterialIcons name="logout" size={24} color="#FF3B30" />
              ),
              drawerLabelStyle: { color: '#FF3B30', fontWeight: 'bold' }
            }}
            component={() => null}
            listeners={({ navigation }) => ({
              focus: () => {
                handleLogout();
                navigation.closeDrawer();
              },
            })}
          />
        </>
      )}
    </DrawerNavigator.Navigator>
  );
}

const styles = StyleSheet.create({
  headerGradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});