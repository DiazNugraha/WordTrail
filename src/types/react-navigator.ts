import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootNavigatorParamList = {
  MainTabs: undefined;
  ReadingSession: undefined;
};

export type RootNavigationProp =
  NativeStackNavigationProp<RootNavigatorParamList>;
