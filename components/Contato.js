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
          Mensagem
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
          color="#3F795E"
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
    backgroundColor: '#f7ff8d',
    borderWidth: 2,
    borderColor: '#3F795E',
    borderRadius: 20,
    padding: 20,
  },

  title: {
    color: '#3F795E',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  label: {
    color: '#3F795E',
    fontSize: 16,
    marginBottom: 5,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#ffffff',
    color: '#3F795E',
    borderWidth: 1,
    borderColor: '#3F795E',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },

  msgInput: {
    backgroundColor: '#ffffff',
    color: '#3F795E',
    borderWidth: 1,
    borderColor: '#3F795E',
    borderRadius: 10,
    padding: 10,
    height: 120,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
});