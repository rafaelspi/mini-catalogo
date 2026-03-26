import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import Details from '../screens/Details';

export type RootStackParamList = {
  Home: undefined;
  Details: { produto: { id: string; name: string; price: string; image: any } };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function StackRoutes() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{ title: '', headerStyle: { backgroundColor: '#3700b3' } }} />
      <Stack.Screen name="Details" component={Details} options={{ title: 'Detalhes do Produto', headerStyle: { backgroundColor: '#3700b3' }, headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold', color: '#fff' } }} />
    </Stack.Navigator>
  );
}