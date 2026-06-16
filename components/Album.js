import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
} from 'react-native';

const jogadores = [
  { id: '1', nome: 'Negro', numero: 10, posicao: 'Atacante', time: 'Brasil', info: 'Maior nome da história da Copa, conquistou 3 títulos mundiais (1958, 1962, 1970).' },
  { id: '2', nome: 'Garrincha', numero: 7, posicao: 'Ponta-direita', time: 'Brasil', info: 'Apelidado de "Alegria do Povo", foi destaque na conquista de 1962.' },
  { id: '3', nome: 'Romário', numero: 11, posicao: 'Atacante', time: 'Brasil', info: 'Artilheiro decisivo na campanha do tetracampeonato em 1994.' },
  { id: '4', nome: 'Ronaldo', numero: 9, posicao: 'Atacante', time: 'Brasil', info: 'Artilheiro da Copa de 2002, com dois gols na final contra a Alemanha.' },
  { id: '5', nome: 'Maradona', numero: 10, posicao: 'Meio-campo', time: 'Argentina', info: 'Liderou a Argentina ao título de 1986, com uma das melhores atuações individuais da história.' },
  { id: '6', nome: 'Messi', numero: 10, posicao: 'Atacante', time: 'Argentina', info: 'Conquistou seu primeiro título mundial em 2022, no Catar.' },
];

function Album() {
  const [selecionado, setSelecionado] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Álbum da Copa</Text>

      <FlatList
        data={jogadores}
        numColumns={3}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.figurinha}
            onPress={() => setSelecionado(item)}
          >
            <Text style={styles.numero}>{item.numero}</Text>
            <Text style={styles.nomeFigurinha}>{item.nome}</Text>
          </TouchableOpacity>
        )}
      />

      <Modal
        visible={selecionado !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelecionado(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            {selecionado && (
              <>
                <Text style={styles.modalNome}>{selecionado.nome}</Text>
                <Text style={styles.modalDetalhe}>Time: {selecionado.time}</Text>
                <Text style={styles.modalDetalhe}>Posição: {selecionado.posicao}</Text>
                <Text style={styles.modalDetalhe}>Número: {selecionado.numero}</Text>
                <Text style={styles.modalInfo}>{selecionado.info}</Text>

                <TouchableOpacity
                  style={styles.fecharBotao}
                  onPress={() => setSelecionado(null)}
                >
                  <Text style={styles.fecharTexto}>Fechar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 20,
  },
  grid: {
    paddingBottom: 40,
  },
  figurinha: {
    flex: 1,
    margin: 6,
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  numero: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  nomeFigurinha: {
    fontSize: 13,
    color: '#444',
    marginTop: 4,
    textAlign: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  modalNome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  modalDetalhe: {
    fontSize: 15,
    color: '#444',
    marginBottom: 4,
  },
  modalInfo: {
    fontSize: 14,
    color: '#666',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 20,
  },
  fecharBotao: {
    marginTop: 20,
    backgroundColor: '#1a1a1a',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  fecharTexto: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Album;