import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { View, Text } from "react-native";
import { ProfileScreen } from "./ProfileScreen";
import HomeScreen from "../screens/HomeScreen";

const Tab = createMaterialTopTabNavigator();

export const TopTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "rgba(15, 28, 44, 0.9)",
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "bold",
          color: "#36d1dc",
        },
        tabBarIndicatorStyle: {
          backgroundColor: "#36d1dc",
          height: 3,
          borderRadius: 3,
        },
      }}
    >
      <Tab.Screen name="FocusMe" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
