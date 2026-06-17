import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';

const jogadores = [
  {
    id: '1',
    nome: 'Raphinha',
    nascimento: '14-12-1996',
    altura: '1,76m',
    peso: '74kg',
    clube: 'FC Barcelona (ESP)',
    imagem: require('../assets/raphinha.png'),
  },
  {
    id: '2',
    nome: 'Estêvão',
    nascimento: '24-04-2007',
    altura: '1,76m',
    peso: '71kg',
    clube: 'Chelsea FC (ENG)',
    imagem: require('../assets/estevao.png'),
  },
  {
    id: '3',
    nome: 'Bruno Guimarães',
    nascimento: '16-11-1997',
    altura: '1,82m',
    peso: '74kg',
    clube: 'Newcastle United FC (ENG)',
    imagem: require('../assets/bruno_guimaraes.png'),
  },
  {
    id: '4',
    nome: 'Casemiro',
    nascimento: '23-2-1992',
    altura: '1,85m',
    peso: '84kg',
    clube: 'Manchester United FC (ENG)',
    imagem: require('../assets/casemiro.png'),
  },
  {
    id: '6',
    nome: 'Marquinhos',
    nascimento: '14-5-1994',
    altura: '1,83m',
    peso: '75kg',
    clube: 'Paris Saint-Germain (FRA)',
    imagem: require('../assets/marquinhos.png'),
  },
  {
    id: '7',
    nome: 'Éder Militão',
    nascimento: '18-01-1998',
    altura: '1,86m',
    peso: '78kg',
    clube: 'Real Madrid CF (ESP)',
    imagem: require('../assets/eder_militao.png'),
  },
  {
    id: '8',
    nome: 'Gabriel Magalhães',
    nascimento: '19-12-1997',
    altura: '1,90m',
    peso: '87kg',
    clube: 'Arsenal FC (ENG)',
    imagem: require('../assets/gabriel_magalhaes.png'),
  },
  {
    id: '9',
    nome: 'Danilo',
    nascimento: '15-7-1991',
    altura: '1,84m',
    peso: '78kg',
    clube: 'Clube de Regatas do Flamengo (BRA)',
    imagem: require('../assets/danilo.png'),
  },
  {
    id: '10',
    nome: 'Wesley',
    nascimento: '6-9-2003',
    altura: '1,73m',
    peso: '70kg',
    clube: 'AS Roma (ITA)',
    imagem: require('../assets/wesley.png'),
  },
  {
    id: '11',
    nome: 'Lucas Paquetá',
    nascimento: '27-8-1997',
    altura: '1,80m',
    peso: '72kg',
    clube: 'West Ham United FC (ENG)',
    imagem: require('../assets/lucas_paqueta.png'),
  },
  {
    id: '12',
    nome: 'Luiz Henrique',
    nascimento: '2-1-2001',
    altura: '1,82m',
    peso: '77kg',
    clube: 'FC Zenit Saint Petersburg (RUS)',
    imagem: require('../assets/luiz_henrique.png'),
  },
  {
    id: '13',
    nome: 'Vinícius Júnior',
    nascimento: '12-7-2000',
    altura: '1,76m',
    peso: '73kg',
    clube: 'Real Madrid CF (ESP)',
    imagem: require('../assets/vinicius_junior.png'),
  },
  {
    id: '14',
    nome: 'Rodrygo',
    nascimento: '09-01-2001',
    altura: '1,74m',
    peso: '64kg',
    clube: 'Real Madrid CF (ESP)',
    imagem: require('../assets/rodrygo.png'),
  },
  {
    id: '15',
    nome: 'João Pedro',
    nascimento: '26-09-2001',
    altura: '1,82m',
    peso: '72kg',
    clube: 'Chelsea FC (ENG)',
    imagem: require('../assets/joao_pedro.png'),
  },
  {
    id: '16',
    nome: 'Matheus Cunha',
    nascimento: '27-05-1999',
    altura: '1,83m',
    peso: '76kg',
    clube: 'Manchester United FC (ENG)',
    imagem: require('../assets/matheus_cunha.png'),
  },
  {
    id: '17',
    nome: 'Gabriel Martinelli',
    nascimento: '18-06-2001',
    altura: '1,78m',
    peso: '75kg',
    clube: 'Arsenal FC (ENG)',
    imagem: require('../assets/gabriel_martinelli.png'),
  },
];

function Album() {
  const [selecionado, setSelecionado] = useState(null);

  return (
    <View style={styles.container}>
      <FlatList
        data={jogadores}
        numColumns={3}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.mainTitle}>Álbum Copinha</Text>
            <Text style={styles.subTitle}>
              Seleção Brasileira • Copa do Mundo 2026
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.figurinha}
            onPress={() => setSelecionado(item)}
          >
            <Image
              source={item.imagem}
              style={styles.figurinhaImagem}
              resizeMode="contain"
            />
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
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <Image source={selecionado.imagem} style={styles.modalImagem} resizeMode="contain" />
                </View>

                <View style={styles.modalBody}>
                  <Text style={styles.modalNome}>{selecionado.nome}</Text>
                  <Text style={styles.modalSelecao}>Seleção Brasileira</Text>

                  <View style={styles.infoLinha}>
                    <Text style={styles.infoLabel}>Nascimento</Text>
                    <Text style={styles.infoValor}>{selecionado.nascimento}</Text>
                  </View>
                  <View style={styles.infoLinha}>
                    <Text style={styles.infoLabel}>Altura</Text>
                    <Text style={styles.infoValor}>{selecionado.altura}</Text>
                  </View>
                  <View style={styles.infoLinha}>
                    <Text style={styles.infoLabel}>Peso</Text>
                    <Text style={styles.infoValor}>{selecionado.peso}</Text>
                  </View>
                  <View style={[styles.infoLinha, styles.infoLinhaUltima]}>
                    <Text style={styles.infoLabel}>Clube</Text>
                    <Text style={styles.infoValor}>{selecionado.clube}</Text>
                  </View>
                </View>

                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    style={styles.fecharBotao}
                    onPress={() => setSelecionado(null)}
                  >
                    <Text style={styles.fecharTexto}>Fechar</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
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
    backgroundColor: '#177248',
  },
  header: {
    paddingTop: 16,
    paddingBottom: 16,
    alignItems: 'center',
    backgroundColor: '#177248',
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffd400',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 13,
    color: '#e6f5ec',
    marginTop: 4,
  },
  grid: {
    padding: 10,
    paddingBottom: 40,
  },
  figurinha: {
    width: '31%',
    margin: '1.16%',
    overflow: 'hidden',
    alignItems: 'center',
    paddingBottom: 8,
  },
  figurinhaImagem: {
    width: '100%',
    height: 160,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '88%',
    maxHeight: 600,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
  },
  modalHeader: {
    backgroundColor: '#8fd9c4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImagem: {
    width: '60%',
    height: 220,
    marginVertical: 12,
  },
  modalBody: {
    padding: 20,
  },
  modalNome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  modalSelecao: {
    fontSize: 13,
    color: '#0b5e3a',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 14,
  },
  infoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLinhaUltima: {
    borderBottomWidth: 0,
  },
  infoLabel: {
    fontSize: 14,
    color: '#777',
  },
  infoValor: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  fecharBotao: {
    backgroundColor: '#0b5e3a',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  fecharTexto: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Album;