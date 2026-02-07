import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

export default function TablaMultiplicar() {
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    const num = parseInt(numero);

    if (isNaN(num)) {
      Alert.alert('Error', 'Por favor ingresa un número válido');
      return;
    }

    const nuevaTabla = [];
    for (let i = 1; i <= 13; i++) {
      nuevaTabla.push({
        multiplicador: i,
        resultado: num * i,
      });
    }

    setTabla(nuevaTabla);
  };

  const limpiar = () => {
    setNumero('');
    setTabla([]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tabla de Multiplicar</Text>
        <Text style={styles.subtitle}>Hasta el 13</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ingresa un número:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Ej: 7"
            value={numero}
            onChangeText={setNumero}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={generarTabla}>
            <Text style={styles.buttonText}>Generar Tabla</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.clearButton]} 
            onPress={limpiar}
          >
            <Text style={styles.buttonText}>Limpiar</Text>
          </TouchableOpacity>
        </View>

        {tabla.length > 0 && (
          <View style={styles.tablaContainer}>
            <Text style={styles.tablaTitle}>
              Tabla del {numero}
            </Text>
            {tabla.map((item, index) => (
              <View 
                key={index} 
                style={[
                  styles.filaTabla,
                  index % 2 === 0 ? styles.filaPar : styles.filaImpar
                ]}
              >
                <Text style={styles.operacion}>
                  {numero} × {item.multiplicador}
                </Text>
                <Text style={styles.igual}>=</Text>
                <Text style={styles.resultadoTabla}>
                  {item.resultado}
                </Text>
              </View>
            ))}
          </View>
        )}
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
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: '#FF5722',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tablaContainer: {
    marginTop: 30,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 15,
  },
  tablaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
    marginBottom: 15,
  },
  filaTabla: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 5,
  },
  filaPar: {
    backgroundColor: '#E3F2FD',
  },
  filaImpar: {
    backgroundColor: '#fff',
  },
  operacion: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 2,
  },
  igual: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    flex: 0.5,
    textAlign: 'center',
  },
  resultadoTabla: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    flex: 1,
    textAlign: 'right',
  },
});