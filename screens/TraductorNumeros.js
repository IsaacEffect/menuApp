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

export default function TraductorNumeros() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const unidades = [
    '', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'
  ];

  const especiales = [
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'
  ];

  const decenas = [
    '', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta',
    'sesenta', 'setenta', 'ochenta', 'noventa'
  ];

  const centenas = [
    '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos',
    'seiscientos', 'setecientos', 'ochocientos', 'novecientos'
  ];

  const convertirUnidades = (num) => {
    return unidades[num];
  };

  const convertirDecenas = (num) => {
    if (num < 10) {
      return convertirUnidades(num);
    } else if (num >= 10 && num < 20) {
      return especiales[num - 10];
    } else if (num >= 20 && num < 30) {
      if (num === 20) {
        return 'veinte';
      } else {
        return 'veinti' + unidades[num - 20];
      }
    } else {
      const decena = Math.floor(num / 10);
      const unidad = num % 10;
      if (unidad === 0) {
        return decenas[decena];
      } else {
        return decenas[decena] + ' y ' + unidades[unidad];
      }
    }
  };

  const convertirCentenas = (num) => {
    if (num === 100) {
      return 'cien';
    } else if (num < 100) {
      return convertirDecenas(num);
    } else {
      const centena = Math.floor(num / 100);
      const resto = num % 100;
      if (resto === 0) {
        return centena === 1 ? 'cien' : centenas[centena];
      } else {
        return centenas[centena] + ' ' + convertirDecenas(resto);
      }
    }
  };

  const numeroALetras = (num) => {
    if (num === 0) return 'cero';
    if (num === 1000) return 'mil';
    
    if (num < 1000) {
      return convertirCentenas(num);
    } else {
      const miles = Math.floor(num / 1000);
      const resto = num % 1000;
      
      let resultado = '';
      if (miles === 1) {
        resultado = 'mil';
      } else {
        resultado = convertirCentenas(miles) + ' mil';
      }
      
      if (resto > 0) {
        resultado += ' ' + convertirCentenas(resto);
      }
      
      return resultado;
    }
  };

  const traducir = () => {
    const num = parseInt(numero);

    if (isNaN(num)) {
      Alert.alert('Error', 'Por favor ingresa un número válido');
      return;
    }

    if (num < 1 || num > 1000) {
      Alert.alert('Error', 'El número debe estar entre 1 y 1000');
      return;
    }

    const letras = numeroALetras(num);
    setResultado(letras.charAt(0).toUpperCase() + letras.slice(1));
  };

  const limpiar = () => {
    setNumero('');
    setResultado('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Traductor de Números a Letras</Text>
        <Text style={styles.subtitle}>Números del 1 al 1000</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ingresa un número (1-1000):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Ej: 456"
            value={numero}
            onChangeText={setNumero}
            maxLength={4}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={traducir}>
            <Text style={styles.buttonText}>Traducir</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.clearButton]} 
            onPress={limpiar}
          >
            <Text style={styles.buttonText}>Limpiar</Text>
          </TouchableOpacity>
        </View>

        {resultado !== '' && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Resultado:</Text>
            <Text style={styles.resultValue}>{resultado}</Text>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
    marginBottom: 10,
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
  resultContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#388E3C',
    marginBottom: 10,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#FFF9C4',
    borderRadius: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#F57F17',
    textAlign: 'center',
  },
});