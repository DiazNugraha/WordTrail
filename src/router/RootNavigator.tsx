import { RootNavigatorParamList } from '@/types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home } from '@/screens';

export function RootNavigator() {
  const Stack = createNativeStackNavigator<RootNavigatorParamList>();

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="MainTabs"
    >
      <Stack.Screen name="MainTabs" component={Home} />
    </Stack.Navigator>
  );
}
