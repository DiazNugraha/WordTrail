import { RootNavigatorParamList } from '@/types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabNavigator } from './TabNavigator';
import { ReadingSessionScreen } from '@/screens';

export function RootNavigator() {
  const Stack = createNativeStackNavigator<RootNavigatorParamList>();

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="MainTabs"
    >
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="ReadingSession" component={ReadingSessionScreen} />
    </Stack.Navigator>
  );
}
