import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';

export default function ExperienciaPersonal() {

  const videoUrl = `https://www.youtube.com/embed/pnceMk3V92E`;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Mi Experiencia Personal</Text>
        <Text style={styles.subtitle}>
          Desarrollo de la Aplicación con Menú
        </Text>

        <View style={styles.videoContainer}>
          {Platform.OS === 'web' ? (
            <iframe
              width="100%"
              height="315"
              src={videoUrl}
              title="Video de Experiencia"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ borderRadius: 10 }}
            />
          ) : (
            <WebView
              style={styles.video}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              source={{ uri: videoUrl }}
            />
          )}
        </View>

        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>
            Sobre este video:
          </Text>
          <Text style={styles.descriptionText}>
            En este video presento mi experiencia durante el desarrollo de esta aplicación.
          </Text>
          <Text style={styles.descriptionText}>
            Duración: Menos de 5 minutos
          </Text>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Contenido del video:</Text>
            <Text style={styles.bulletPoint}>
              • Explicación del proceso de desarrollo
            </Text>
            <Text style={styles.bulletPoint}>
              • Retos enfrentados durante la creación
            </Text>
            <Text style={styles.bulletPoint}>
              • Aprendizajes obtenidos
            </Text>
            <Text style={styles.bulletPoint}>
              • Funcionalidades implementadas
            </Text>
          </View>
        </View>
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
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
  },
  videoContainer: {
    width: '100%',
    height: 250,
    backgroundColor: '#000',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  video: {
    flex: 1,
  },
  descriptionContainer: {
    marginTop: 10,
  },
  descriptionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
    lineHeight: 24,
  },
  infoBox: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 10,
  },
  bulletPoint: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
    paddingLeft: 5,
  },
  instructionsCard: {
    backgroundColor: '#FFF9C4',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 15,
  },
  instructionText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
    lineHeight: 22,
  },
});