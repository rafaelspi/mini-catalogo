import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackRoutes from './stack.routes';
import Profile from '../screens/Profile';
import { Feather } from '@expo/vector-icons';

export type RootTabParamList = {
  Home: undefined;
  Perfil: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function TabRoutes() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={StackRoutes} options={{ tabBarIcon: ({ color, size }) => <Feather name="home" size={size} color={color} /> }} />
      <Tab.Screen name="Perfil" component={Profile} options={{ tabBarIcon: ({ color, size }) => <Feather name="user" size={size} color={color} /> }} />
    </Tab.Navigator>
  );
}