interface IMeaningsItem {
  antonyms: string[];
  definitions: { definition: string }[];
  partOfSpeech: string;
  synonyms: string[];
}

interface IDictionaryItem {
  license: { name: string; url: string };
  meanings: IMeaningsItem[];
  word: string;
}

interface IDictionaryResponse {
  _z: IDictionaryItem[];
}
