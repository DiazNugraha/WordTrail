import { BottomActionWrapper } from '@/components';
import { DeleteIcon, PencilIcon, ListPlusIcon } from 'lucide-react-native';
import React, { JSX } from 'react';
import { Pressable, Text } from 'react-native';

export const ReadingSessionScreen: React.FC = () => {
  const actions: JSX.Element[] = [
    <DeleteIcon key={1} color={'#6D28D9'} size={24} />,
    <Pressable
      key={2}
      className={`-top-10 w-20 h-20 rounded-full items-center justify-center bg-[#6D28D9] border-4 border-white`}
    >
      <PencilIcon color={'white'} size={24} />
    </Pressable>,
    <ListPlusIcon key={3} color={'#6D28D9'} size={24} />,
  ];

  return (
    <BottomActionWrapper actions={actions}>
      <Text>Reading Session</Text>
    </BottomActionWrapper>
  );
};
