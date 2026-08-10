import { BottomActionWrapper } from '@/components';
import { Formik, FormikProps, FormikValues } from 'formik';
import { DeleteIcon, PencilIcon, ListPlusIcon } from 'lucide-react-native';
import React, { JSX, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import * as yup from 'yup';
import ReadingSessionForm from './Form';

const readingSessionSchema = yup.object({
  title: yup.string().required(),
  entries: yup
    .array()
    .of(
      yup.object({
        word: yup.string(),
        meanings: yup.array().of(
          yup.object({
            partOfSpeech: yup.string(),
            definition: yup.string(),
          }),
        ),
      }),
    )
    .required()
    .min(1)
    .default([
      {
        word: '',
        meanings: [],
      },
    ]),
});

export type IReadingSessionSchema = yup.InferType<typeof readingSessionSchema>;

type IEntry = {
  word: string;
  meanings: IMeaning[];
};

type IMeaning = {
  partOfSpeech: string;
  definition: string;
};

export const ReadingSessionScreen: React.FC = () => {
  const formikRef = useRef<FormikProps<FormikValues>>(null);
  const [focusIndex, setFocusIndex] = useState<number>(0);

  const handleAddNewRow = () => {
    const formik = formikRef.current;
    if (!formik) return;
    let newEntries = [
      ...formik.values.entries,
      {
        word: '',
        meaning: '',
      },
    ];

    newEntries[newEntries.length - 1].meaning = '';

    formik.setFieldValue('entries', newEntries);

    setFocusIndex(newEntries.length - 1);
  };

  const handleInsertValue = async () => {
    const formik = formikRef.current;

    if (!formik) return;

    let newEntries: IEntry[] = [...formik.values.entries];
    const payload = newEntries[newEntries.length - 1].word;

    if (!payload) return;

    const fetchDataResponse = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${payload}`,
    );

    if (!fetchDataResponse.ok)
      return console.error('Failed to fetch dictionaryapi');

    const data: IDictionaryResponse[] = await fetchDataResponse.json();

    if (data.length < 1) return console.error('Response data empty');

    const meanings: IMeaning[] = data[0].meanings?.map(d => {
      return {
        partOfSpeech: d.partOfSpeech,
        definition: d.definitions[0].definition,
      };
    });

    newEntries[newEntries.length - 1].meanings = meanings;

    formik.setFieldValue('entries', newEntries);

    handleAddNewRow();
  };

  const handleRemoveLastRow = async () => {
    const formik = formikRef.current;
    if (!formik) return;
    let newEntries = [...formik.values.entries].slice(
      0,
      formik.values.entries.length - 1,
    );

    setFocusIndex(newEntries.length - 1);

    formik.setFieldValue('entries', newEntries);
  };

  const handleRemoveByIndex = (indexTarget: number) => {
    const formik = formikRef.current;
    if (!formik) return;
    let newEntries = [...formik.values.entries].filter(
      (_, index) => index !== indexTarget,
    );
    formik.setFieldValue('entries', newEntries);
  };

  const actions: JSX.Element[] = [
    <DeleteIcon
      key={1}
      color={'#6D28D9'}
      size={24}
      onPress={handleRemoveLastRow}
    />,
    <Pressable
      key={2}
      className={`-top-10 w-20 h-20 rounded-full items-center justify-center bg-[#6D28D9] border-4 border-white`}
      onPress={handleInsertValue}
    >
      <PencilIcon color={'white'} size={24} />
    </Pressable>,
    <ListPlusIcon
      key={3}
      color={'#6D28D9'}
      size={24}
      onPress={handleAddNewRow}
    />,
  ];

  return (
    <BottomActionWrapper actions={actions}>
      <View className="mt-3">
        <Formik
          validationSchema={readingSessionSchema}
          initialValues={readingSessionSchema.getDefault()}
          onSubmit={() => {}}
          innerRef={formikRef}
        >
          <ReadingSessionForm
            focusIndex={focusIndex}
            onRemove={handleRemoveByIndex}
          />
        </Formik>
      </View>
    </BottomActionWrapper>
  );
};
