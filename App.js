import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'react-native';

// Importar las pantallas
import PaginaInicial from './screens/PaginaInicial';
import Sumadora from './screens/Sumadora';
import TraductorNumeros from './screens/TraductorNumeros';
import TablaMultiplicar from './screens/TablaMultiplicar';
import ExperienciaPersonal from './screens/ExperienciaPersonal';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Página Inicial"
          screenOptions={{
            drawerStyle: {
              backgroundColor: '#f5f5f5',
            },
            drawerActiveTintColor: '#2196F3',
            drawerInactiveTintColor: '#666',
            headerStyle: {
              backgroundColor: '#2196F3',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Drawer.Screen 
            name="Página Inicial" 
            component={PaginaInicial}
            options={{
              drawerLabel: 'Página Inicial',
            }}
          />
          <Drawer.Screen 
            name="Sumadora" 
            component={Sumadora}
            options={{
              drawerLabel: 'Sumadora',
            }}
          />
          <Drawer.Screen 
            name="Traductor de Números" 
            component={TraductorNumeros}
            options={{
              drawerLabel: 'Traductor de Números',
            }}
          />
          <Drawer.Screen 
            name="Tabla de Multiplicar" 
            component={TablaMultiplicar}
            options={{
              drawerLabel: 'Tabla de Multiplicar',
            }}
          />
          <Drawer.Screen 
            name="Experiencia Personal" 
            component={ExperienciaPersonal}
            options={{
              drawerLabel: 'Experiencia Personal',
            }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </>
  );
}