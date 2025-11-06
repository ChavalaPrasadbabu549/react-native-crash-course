import React from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { View, Text, TouchableOpacity } from "react-native";
import { RootStackParamList } from "../shared/Types";


type HomeScreenNavProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function Home() {
    const navigation = useNavigation<HomeScreenNavProp>();
    
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-2xl font-bold text-blue-600 mb-6">
                Hello Tailwind + Expo 👋
            </Text>

            <TouchableOpacity
                className="bg-blue-500 px-6 py-3 rounded-lg"
                onPress={() => navigation.navigate("Profile")}
            >
                <Text className="text-white text-lg font-semibold">Go to Profile</Text>
            </TouchableOpacity>
        </View>
    );
}
