import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

function HomeScreen() {
  const topChampions = [
    { pais: '🇧🇷 Brasil', titulos: '5x' },
    { pais: '🇩🇪 Alemanha', titulos: '4x' },
    { pais: '🇮🇹 Itália', titulos: '4x' },
    { pais: '🇦🇷 Argentina', titulos: '3x' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏆 CopinhasApp</Text>
        <Text style={styles.subtitle}>
          O universo das Copas do Mundo na palma da sua mão. Explore a história e complete seu álbum!
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Maiores Campeões</Text>
        <View style={styles.grid}>
          {topChampions.map((item, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statCountry}>{item.pais}</Text>
              <Text style={styles.statCount}>{item.titulos}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footerCard}>
        <Text style={styles.footerText}>
          💡 **Você sabia?** A primeira Copa do Mundo aconteceu no Uruguai em 1930, e os donos da casa foram os grandes campeões.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
    paddingTop: 40,
    alignItems: 'center', // Centraliza horizontalmente os blocos principais
    justifyContent: 'center', // Opcional: Centraliza o conteúdo verticalmente caso a tela seja muito grande
  },
  header: {
    marginBottom: 28,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3F795E',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  section: {
    marginBottom: 24,
    width: '100%', // Garante que a seção ocupe toda a largura disponível para o grid funcionar
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 12,
    textAlign: 'center', // Centraliza o título da seção de campeões
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  statCard: {
    backgroundColor: '#ffffff',
    width: '48%', // Mantém os dois cards por linha bem distribuídos
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statCountry: {
    fontSize: 15,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 4,
  },
  statCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#20bf6b',
  },
  footerCard: {
    backgroundColor: '#e9ecef',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#3F795E',
    width: '100%', // Força o card de curiosidade a expandir horizontalmente de forma elegante
  },
  footerText: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
  },
});

export default HomeScreen;