import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

const Contato = () => {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  function limparCampos() {
    setNome('');
    setEmail('');
    setMsg('');
  }

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>
          Contato
        </Text>

        <Text style={styles.label}>
          Nome
        </Text>

        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite seu nome"
          placeholderTextColor="#777"
        />

        <Text style={styles.label}>
          Email
        </Text>

        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Digite seu email"
          placeholderTextColor="#777"
        />

        <Text style={styles.label}>
          Msg
        </Text>

        <TextInput
          style={styles.msgInput}
          value={msg}
          onChangeText={setMsg}
          placeholder="Digite sua mensagem"
          placeholderTextColor="#777"
          multiline
        />

        <Button
          title="Enviar"
          color="#ff0000"
          onPress={limparCampos}
        />

      </View>

    </View>
  );
};

export default Contato;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#000',
    borderWidth: 2,
    borderColor: '#ff0000',
    borderRadius: 20,
    padding: 20,
  },

  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  label: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderWidth: 1,
    borderColor: '#ff0000',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },

  msgInput: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderWidth: 1,
    borderColor: '#ff0000',
    borderRadius: 10,
    padding: 10,
    height: 120,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
});