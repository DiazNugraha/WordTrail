import { InputField } from '@/components';
import { useFormikContext } from 'formik';
import { Text, View } from 'react-native';
import { IReadingSessionSchema } from '..';

const ReadingSessionForm: React.FC = () => {
  const { values } = useFormikContext<IReadingSessionSchema>();

  return (
    <View className="flex flex-col gap-3">
      <InputField name="title" required label="Title" />
      <Text className="">Session</Text>
      <View className="flex flex-col gap-2">
        {values.entries.map((ent, index) => {
          return (
            <View key={index} className="flex flex-col gap-2">
              <InputField name={`entries[${index}].word`} />
              <View className="bg-white border border-gray-300 p-3 rounded-xl px-4 py-6">
                <Text>{ent.meaning}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default ReadingSessionForm;
