import { Stack } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const TextInputExample = () => {
  const [text, onChangeText] = React.useState('Useless Text');
  const [number, onChangeNumber] = React.useState('');

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Stack.Screen options={{ title: 'Form Input' }} />
        <Text style={styles.inputTitle}>Nama</Text>
        <TextInput
          style={styles.input}
          placeholder='Isikan Nama Anda'
        />
        <Text style={styles.inputTitle}>NIM</Text>
        <TextInput
          style={styles.input}
          placeholder="Isikan NIM Anda"
        />
        <Text style={styles.inputTitle}>Kelas</Text>
        <TextInput
          style={styles.input}
          placeholder="Isikan Kelas Anda"
        />
        <View style={styles.button}>
        <Button
            title="Simpan"
            onPress={() => alert('Data Telah Disimpan!')}
            />
        </View>
        
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
  },
  inputTitle: {
    fontWeight: '600',
    marginLeft: 12,
    fontSize: 16,
    marginTop: 12,
  },
  button: {
    margin: 12,
  },
});

export default TextInputExample;