import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from './components/HomeScreen';
import Contato from './components/Contato';
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();

export  default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          drawerActiveTintColor: 'white',
          drawerActiveBackgroundColor: '#003CB3',
          drawerInactiveTintColor: '#003CB3',
          drawerInactiveBackgroundColor: 'white',
        }}>
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
            headerTitle: ({ tintColor, style, children }) => (
              <Text
                style={[
                  style,
                  { color: '#003CB3', fontSize: 18, fontWeight: 'bold' },
                ]}>
                {children}
              </Text>
            ),
          }}
        />
        <Drawer.Screen
          name="Contato"
          component={Contato}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="call-outline" size={size} color={color} />
            ),
            headerTitle: ({ tintColor, style, children }) => (
              <Text
                style={[
                  style,
                  { color: '#003CB3', fontSize: 18, fontWeight: 'bold' },
                ]}>
                {children}
              </Text>
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
