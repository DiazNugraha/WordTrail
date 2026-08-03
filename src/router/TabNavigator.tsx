import { HomeScreen } from '@/screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeIcon, LogsIcon, PlayIcon } from 'lucide-react-native';
import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';

const AddPlaceholderButton: React.FC<TouchableOpacityProps> = ({ onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="-top-10 flex-1 items-center justify-center"
    >
      <View className="w-20 h-20 rounded-full bg-[#6D28D9] border-4 border-white  items-center justify-center">
        <PlayIcon color={'white'} size={24} />
      </View>
    </TouchableOpacity>
  );
};

export function TabNavigator() {
  const Tab = createBottomTabNavigator();

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={() => {
          return {
            headerShown: false,
            tabBarShowLabel: false,
            tabBarStyle: {
              height: 72,
              backgroundColor: '#FFFFFF',
              padding: 12,
            },
            tabBarActiveTintColor: '#6D28D9',
            tabBarInactiveTintColor: '#9CA3AF',
          };
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} />,
          }}
        />

        <Tab.Screen
          name="AddPlaceholder"
          component={() => null}
          listeners={({ navigation }) => ({
            tabPress: e => {
              e.preventDefault();
              navigation.navigate('ReadingSession');
            },
          })}
          options={{
            tabBarButton: props => (
              <AddPlaceholderButton onPress={props.onPress} />
            ),
          }}
        />

        <Tab.Screen
          name="Setting"
          component={() => null}
          options={{
            tabBarIcon: ({ color }) => <LogsIcon color={color} size={24} />,
          }}
        />
      </Tab.Navigator>
    </View>
  );
}
