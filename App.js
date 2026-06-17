import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from './components/HomeScreen';
import Contato from './components/Contato';
import Historia from './components/Historia';
import CopasBrasil from './components/CopasBrasil';
import Album from './components/Album';
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();

export  default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerStyle: {
          backgroundColor: '#f7ff8d',
          borderBottomWidth: 2,
          borderBottomColor : '#3F795E',
          color : '#3F795E',
          },
          drawerActiveTintColor: '#f7ff8d',
          drawerActiveBackgroundColor: '#3F795E',
          drawerInactiveTintColor: '#3F795E',
          drawerInactiveBackgroundColor: '#f7ff8d',
          drawerStyle: {
            backgroundColor: "#177248",//'#2c2c74', // cor de fundo
            width: 240,
          },
          drawerItemStyle:{
            margin : 5,
          }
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
                  { color: '#3F795E', fontSize: 18, fontWeight: 'bold' },
                ]}>
                {children}
              </Text>
            ),
          }}
        />
        <Drawer.Screen
          name="Historia"
          component={Historia}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="hourglass-outline" size={size} color={color} />
            ),
            headerTitle: ({ tintColor, style, children }) => (
              <Text
                style={[
                  style,
                  { color: '#3F795E', fontSize: 18, fontWeight: 'bold' },
                ]}>
                {children}
              </Text>
            ),
          }}
        />
        <Drawer.Screen
          name="Vitórias na Copa"
          component={CopasBrasil}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="trophy-outline" size={size} color={color} />
            ),
            headerTitle: ({ tintColor, style, children }) => (
              <Text
                style={[
                  style,
                  { color: '#3F795E', fontSize: 18, fontWeight: 'bold' },
                ]}>
                {children}
              </Text>
            ),
          }}
        />
        <Drawer.Screen
          name="Album"
          component={Album}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="book-outline" size={size} color={color} />
            ),
            headerTitle: ({ tintColor, style, children }) => (
              <Text
                style={[
                  style,
                  { color: '#3F795E', fontSize: 18, fontWeight: 'bold' },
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
                  { color: '#3F795E', fontSize: 18, fontWeight: 'bold' },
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
