import { StyleSheet, Text, View, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Bem-vindo ao CopinhasApp</Text>
      <Text>Explore as abas para conhecer a história da Copa e confira nosso álbum</Text>
    </View>
  );
}
export default HomeScreen;