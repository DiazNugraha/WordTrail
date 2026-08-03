import { JSX, PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';

type Props = {
  isLoading?: boolean;
  actions?: JSX.Element[];
} & PropsWithChildren;

const BottomActionWrapper: React.FC<Props> = ({ children, actions }) => {
  return (
    <View className="flex-1">
      <ScrollView
        className="flex flex-col"
        contentContainerClassName="gap-3 px-4"
      >
        {children}
      </ScrollView>
      <View className="mb-0 bg-white w-full p-3 flex flex-row justify-around h-[72px]">
        {actions}
      </View>
    </View>
  );
};

export default BottomActionWrapper;
