import React, { Fragment, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

interface IOverflowMenu {
  actions: {
    label: string;
    action: () => void;
  }[];
}

export const OverflowMenu: React.FC<IOverflowMenu> = ({ actions }) => {
  const [visible, setVisible] = useState(false);

  return (
    <View className="relative">
      <Pressable
        className="h-10 w-10 items-center justify-center"
        onPress={() => setVisible(!visible)}
      >
        <Text className="text-2xl">⋮</Text>
      </Pressable>

      {visible && (
        <Fragment>
          <Pressable
            className="absolute inset-0 z-40"
            onPress={() => setVisible(false)}
          />
          <View className="absolute right-0 top-10 z-50 w-36 rounded-xl bg-white py-1 shadow-lg">
            {actions.map(action => (
              <Pressable
                key={action.label}
                className="px-4 py-3"
                onPress={() => {
                  setVisible(false);
                  action.action();
                }}
              >
                <Text className="text-base text-gray-800">{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </Fragment>
      )}
    </View>
  );
};

export default OverflowMenu;
