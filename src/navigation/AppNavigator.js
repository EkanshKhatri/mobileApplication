import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatListScreen from "../screens/ChatListScreen";
import IndividualChatScreen from "../screens/IndividualChatScreen";
import { colors } from "../theme/colors";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.textLight,
          headerTitleStyle: {
            fontWeight: "bold",
          },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen
          name="ChatList"
          component={ChatListScreen}
          options={{ title: "WhatsApp" }}
        />
        <Stack.Screen
          name="IndividualChat"
          component={IndividualChatScreen}
          options={({ route }) => ({
            title: route.params?.chat?.name || "Chat",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
