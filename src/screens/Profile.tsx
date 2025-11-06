import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";


export default function Profile() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-green-600 mb-6">
        Welcome to Profile Screen 🧑‍💼
      </Text>

      <TouchableOpacity
        className="bg-green-500 px-6 py-3 rounded-lg"
        onPress={() => navigation.goBack()}
      >
        <Text className="text-white text-lg font-semibold">Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}
