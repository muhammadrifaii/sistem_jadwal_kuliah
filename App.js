import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import RingkasanScreen from './src/screens/RingkasanScreen';
import PertemuanScreen from './src/screens/PertemuanScreen';
import JadwalScreen from './src/screens/JadwalScreen';
import { colors, radii, typography } from './src/data/tokens';

const Tab = createBottomTabNavigator();

function TabIcon({ routeName, focused }) {
  const icons = { Ringkasan: '◉', Pertemuan: '≡', Jadwal: '◷' };
  const color = focused ? colors.emberOrange : colors.mistBlue;
  return (
    <Text style={{ fontSize: focused ? 22 : 18, color }}>
      {icons[routeName]}
    </Text>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => (
            <TabIcon routeName={route.name} focused={focused} />
          ),
          tabBarActiveTintColor: colors.emberOrange,
          tabBarInactiveTintColor: colors.mistBlue,
          tabBarShowLabel: true,
          tabBarStyle: {
            backgroundColor: colors.paperWhite,
            borderTopWidth: 1,
            borderTopColor: colors.fog,
            paddingTop: 4,
            paddingBottom: 6,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: typography.weights.semibold,
          },
          headerStyle: {
            backgroundColor: colors.paperWhite,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: colors.fog,
          },
          headerTintColor: colors.graphite,
          headerTitleStyle: {
            fontWeight: typography.weights.bold,
            fontSize: 18,
          },
          headerTitleAlign: 'center',
        })}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{
            title: 'Ringkasan',
            headerTitle: 'Ringkasan Matkul',
          }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={PertemuanScreen}
          options={{
            title: 'Pertemuan',
            headerTitle: 'Daftar Pertemuan',
          }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalScreen}
          options={{
            title: 'Jadwal',
            headerTitle: 'Jadwal Mingguan',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
