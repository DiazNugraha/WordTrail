interface IMeaningsItem {
  antonyms: string[];
  definitions: { definition: string }[];
  partOfSpeech: string;
  synonyms: string[];
}

interface IDictionaryResponse {
  license: { name: string; url: string };
  meanings: IMeaningsItem[];
  word: string;
}
