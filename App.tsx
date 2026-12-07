import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';

export default function App() {
  const [bakiye, setBakiye] = useState(1000);
  const [tutar, setTutar] = useState('');

  const harcamaEkle = () => {
    if (tutar) {
      setBakiye(bakiye - Number(tutar));
      setTutar('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Finans Projem</Text>
      <Text style={styles.text}>Kalan Bütçe: {bakiye} TL</Text>

      <TextInput
        style={styles.input}
        placeholder="Tutar girin"
        keyboardType="numeric"
        value={tutar}
        onChangeText={setTutar}
      />

      <Button title="Harcama Ekle" onPress={harcamaEkle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 15,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});