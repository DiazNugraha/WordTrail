import { InputField } from '@/components';
import { useFormikContext } from 'formik';
import { Pressable, Text, View } from 'react-native';
import { IReadingSessionSchema } from '..';
import { partOfSpeechStyles } from '@/constants';
import { TrashIcon } from 'lucide-react-native';

interface IReadingSessionFormProps {
  focusIndex: number;
  onRemove: (index: number) => void;
}

const ReadingSessionForm: React.FC<IReadingSessionFormProps> = ({
  focusIndex,
  onRemove,
}) => {
  const { values } = useFormikContext<IReadingSessionSchema>();

  const getPartOfSpeechDisplay = (partOfSpeech?: string) => {
    if (!partOfSpeech) return;
    const styles = partOfSpeechStyles[
      partOfSpeech as keyof typeof partOfSpeechStyles
    ] ?? {
      container: 'bg-gray-100',
      text: 'text-gray-700',
    };
    return (
      <View
        className={`self-start rounded-full px-2.5 py-1 ${styles.container}`}
      >
        <Text className={`text-xs font-medium ${styles.text}`}>
          {partOfSpeech}
        </Text>
      </View>
    );
  };

  return (
    <View className="flex flex-col gap-3">
      <InputField name="title" required label="Title" />
      <Text className="text-base font-medium">Sessions</Text>
      <View className="flex flex-col gap-2">
        {values.entries.map((ent, index) => {
          const focus = index === focusIndex;

          return (
            <View key={index} className="flex flex-col gap-2">
              {!ent.meanings || ent.meanings.length < 1 ? (
                <InputField autofocus={focus} name={`entries[${index}].word`} />
              ) : (
                <View className="flex flex-row justify-between items-center">
                  <Text>{ent.word}</Text>
                  <Pressable
                    className="h-10 w-10 items-center justify-center rounded-full"
                    onPress={() => onRemove(index)}
                  >
                    <TrashIcon color={'#EF4444'} />
                  </Pressable>
                </View>
              )}
              {ent.meanings &&
                ent.meanings?.length > 0 &&
                ent.meanings?.map(mean => (
                  <View className="bg-white border border-gray-300 p-3 rounded-xl flex flex-col gap-2">
                    <Text>{mean.definition}</Text>
                    {getPartOfSpeechDisplay(mean.partOfSpeech)}
                  </View>
                ))}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default ReadingSessionForm;
