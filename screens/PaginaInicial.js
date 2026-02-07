import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';

export default function PaginaInicial() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../assets/foto.jpeg')}
          style={styles.foto}
        />
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Nombre:</Text>
          <Text style={styles.value}>Angel Isaac</Text>
          
          <Text style={styles.label}>Apellido:</Text>
          <Text style={styles.value}>Mejia Martinez</Text>

          <Text style={styles.label}>Matricula:</Text>
          <Text style={styles.value}>2024-1176</Text>
          
          <Text style={styles.label}>Correo Electrónico:</Text>
          <Text style={styles.value}>20241176@itla.edu.do</Text>
        </View>
      </View>
      
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>
          ¡Bienvenido a mi Aplicación!
        </Text>
        <Text style={styles.descriptionText}>
          Esta aplicación incluye diversas funcionalidades:
        </Text>
        <Text style={styles.bulletPoint}>• Sumadora de números</Text>
        <Text style={styles.bulletPoint}>• Traductor de números a letras</Text>
        <Text style={styles.bulletPoint}>• Generador de tablas de multiplicar</Text>
        <Text style={styles.bulletPoint}>• Mi experiencia personal</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#2196F3',
  },
  infoContainer: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    color: '#333',
    marginTop: 5,
    marginBottom: 5,
  },
  welcomeContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    paddingLeft: 10,
  },
});