import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

type PickedFile = {
  uri: string;
  name?: string;
  size?: number | null;
  mimeType?: string | null;
};

export default function FileUploader({
  label,
  multiple = false,
  onChange,
}: {
  label: string;
  multiple?: boolean;
  onChange: (files: PickedFile[]) => void;
}) {
  const [files, setFiles] = useState<PickedFile[]>([]);

  const pick = async () => {
    try {
      const res: any = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: false });
      if (res && res.type === 'success') {
        const f: PickedFile = { uri: res.uri, name: res.name, size: res.size ?? null, mimeType: res.mimeType ?? null };
        const next = multiple ? [...files, f] : [f];
        setFiles(next);
        onChange(next);
      }
    } catch (err) {
      console.warn('Document pick error', err);
    }
  };

  const remove = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    onChange(next);
  };

  return (
    <View className="mb-4">
      <Text className="text-gray-800 dark:text-gray-200 mb-2">{label}</Text>
      <TouchableOpacity onPress={pick} className="bg-palette-2 rounded-lg p-3">
        <Text className="text-white">Select file{multiple ? 's' : ''}</Text>
      </TouchableOpacity>

      <View>
        {files.map((item, index) => (
          <View key={item.uri} className="flex-row justify-between items-center mt-2 bg-gray-50 dark:bg-[#0D1821] p-2 rounded-md">
            <Text className="text-sm text-gray-800 dark:text-gray-100 flex-1">{item.name ?? item.uri}</Text>
            <TouchableOpacity onPress={() => remove(index)} className="ml-2 px-2 py-1 bg-red-500 rounded">
              <Text className="text-white text-xs">Remove</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}
