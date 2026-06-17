import { StyleSheet, Text, View, ScrollView } from 'react-native';

function Historia() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.mainTitle}>A História da Copa do Mundo</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>O início: 1930</Text>
        <Text style={styles.text}>
          A primeira Copa do Mundo foi realizada no Uruguai, em 1930, organizada pela FIFA.
          Apenas 13 seleções participaram, e o anfitrião conquistou o título ao vencer
          a Argentina na final, em Montevidéu.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Guerra e interrupção</Text>
        <Text style={styles.text}>
          Após as edições de 1934 (Itália) e 1938 (França), a Copa foi interrompida por
          12 anos devido à Segunda Guerra Mundial, voltando a ser disputada apenas em 1950.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1950: O Maracanazo</Text>
        <Text style={styles.text}>
          A Copa de 1950, no Brasil, ficou marcada pela inauguração do Maracanã e pela
          derrota brasileira para o Uruguai na decisão, um episódio que ficou conhecido
          como "Maracanazo" e marcou profundamente a história do futebol nacional.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>A era Pelé e o tricampeonato</Text>
        <Text style={styles.text}>
          Nas décadas de 1950 e 1960, o Brasil conquistou os títulos de 1958 (Suécia)
          e 1962 (Chile). Em 1970, no México, a seleção brasileira venceu sua terceira
          Copa, formando um dos times mais lembrados da história, com Pelé como destaque.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Expansão e novos campeões</Text>
        <Text style={styles.text}>
          Nas décadas seguintes, o torneio cresceu em número de seleções e alcance global.
          Argentina, Alemanha, Itália e França se tornaram potências, alternando títulos
          com o Brasil em copas memoráveis, como as de 1986, 1990 e 1998.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>O pentacampeonato brasileiro</Text>
        <Text style={styles.text}>
          Em 2002, na Coreia do Sul e no Japão, o Brasil conquistou seu quinto título
          mundial, com Ronaldo, Rivaldo e Ronaldinho liderando a equipe, tornando-se a
          seleção com mais conquistas na história da competição.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Copas no Brasil e a era moderna</Text>
        <Text style={styles.text}>
          O Brasil voltou a sediar o torneio em 2014, enquanto Alemanha, Espanha,
          França e Argentina seguiram dominando as edições mais recentes, com a Copa
          de 2022, no Catar, marcando a conquista da Argentina com Lionel Messi.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Um legado mundial</Text>
        <Text style={styles.text}>
          Hoje, a Copa do Mundo é o evento esportivo mais assistido do planeta,
          unindo culturas, gerações e paixões em torno do futebol.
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

export default Historia;