import React from "react";
import { View, StyleSheet } from "react-native";
import Drawer from "./Drawer";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";
import CreateTask from "../screens/CreateTask";

const Stack = createStackNavigator();

export default function MainLayout() {
  return (
    <View style={styles.container}>
      {/* Drawer siempre visible */}
      <Drawer />

      {/* Contenido navegable */}
      <View style={{ flex: 1 }}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
          <Stack.Screen name="CreateTask" component={CreateTask} />
        </Stack.Navigator>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flex: 1,
  },
});
