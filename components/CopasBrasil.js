import { StyleSheet, Text, View, ScrollView } from 'react-native';

function CopasBrasil() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.mainTitle}>As 5 Vitórias do Brasil</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1958 - Suécia</Text>
        <Text style={styles.text}>
          Primeiro título mundial do Brasil. Pelé, com apenas 17 anos, brilhou na
          final e apresentou o futebol-arte brasileiro ao mundo.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1962 - Chile</Text>
        <Text style={styles.text}>
          Bicampeonato mesmo com a lesão de Pelé no início do torneio. Garrincha
          foi o grande destaque e liderou a equipe ao título.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1970 - México</Text>
        <Text style={styles.text}>
          Tricampeonato com um dos maiores times da história, formado por Pelé,
          Tostão, Rivelino, Jairzinho e Carlos Alberto.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1994 - Estados Unidos</Text>
        <Text style={styles.text}>
          Após 24 anos sem título, o Brasil venceu a Itália nos pênaltis, com
          Romário e Bebeto formando a dupla de ataque da campanha.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2002 - Coreia do Sul / Japão</Text>
        <Text style={styles.text}>
          Pentacampeonato com Ronaldo artilheiro da competição, ao lado de
          Rivaldo e Ronaldinho Gaúcho, na vitória sobre a Alemanha na final.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#285c44',
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 18,
    backgroundColor: '#faffb5',
    borderRadius: 10,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3F795E',
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    color: '#3F795E',
    lineHeight: 22,
  },
});

export default CopasBrasil;