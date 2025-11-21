import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import Animated, { useSharedValue, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { supabase } from "../lib/supabase";

export default function Drawer({ navigation }) {
  const [open, setOpen] = useState(false);
  const { width: screenWidth } = useWindowDimensions();

  const isLargeScreen = screenWidth > 700;

  const collapsedWidth = isLargeScreen ? 80 : 60;
  const expandedWidth = isLargeScreen ? 240 : 180;

  const width = useSharedValue(collapsedWidth);

  const toggleMenu = () => {
    const opening = !open;
    setOpen(opening);

    width.value = withTiming(opening ? expandedWidth : collapsedWidth, {
      duration: 260,
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
    navigation.replace("Login"); // 👈 Regresa al login
  };

  return (
    <Animated.View style={[styles.shadow, { width }]}>
      <LinearGradient
        colors={["#0f1c2c", "#1b2a44", "#2a3a5f"]}
        style={[styles.container, { paddingTop: isLargeScreen ? 65 : 45 }]}
      >
        {/* BOTÓN DEL MENÚ */}
        <TouchableOpacity style={styles.menuBtn} onPress={toggleMenu}>
          <Ionicons name="menu" size={isLargeScreen ? 34 : 28} color="white" />
        </TouchableOpacity>

        {/* OPCIONES */}
        <View style={styles.bottomItems}>
          <MenuItem
            icon="book-outline"
            label="Notas"
            open={open}
            isLarge={isLargeScreen}
          />
          <MenuItem
            icon="calendar-outline"
            label="Agenda"
            open={open}
            isLarge={isLargeScreen}
          />
          <MenuItem
            icon="analytics-outline"
            label="Progreso"
            open={open}
            isLarge={isLargeScreen}
          />
          <MenuItem
            icon="settings-outline"
            label="Ajustes"
            open={open}
            isLarge={isLargeScreen}
          />

          {/* SEPARADOR */}
          <View
            style={{
              height: 1,
              backgroundColor: "rgba(255,255,255,0.15)",
              marginVertical: 18,
              width: "80%",
              alignSelf: "center",
            }}
          />

          {/* LOGOUT */}
          <TouchableOpacity
            style={[
              styles.item,
              {
                paddingVertical: isLargeScreen ? 18 : 14,
                paddingLeft: isLargeScreen ? 22 : 18,
              },
            ]}
            activeOpacity={0.5}
            onPress={logout}
          >
            <Ionicons
              name="log-out-outline"
              size={isLargeScreen ? 28 : 24}
              color="#ff6b6b"
            />
            {open && (
              <Text
                style={[
                  styles.label,
                  {
                    fontSize: isLargeScreen ? 17 : 14,
                    marginLeft: isLargeScreen ? 16 : 14,
                    color: "#ff6b6b",
                  },
                ]}
              >
                Cerrar sesión
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

function MenuItem({ icon, label, open, isLarge }) {
  return (
    <TouchableOpacity
      style={[
        styles.item,
        {
          paddingVertical: isLarge ? 18 : 14,
          paddingLeft: isLarge ? 22 : 18,
        },
      ]}
      activeOpacity={0.5}
    >
      <Ionicons name={icon} size={isLarge ? 28 : 24} color="#E4E7F1" />
      {open && (
        <Text
          style={[
            styles.label,
            {
              fontSize: isLarge ? 17 : 14,
              marginLeft: isLarge ? 16 : 14,
            },
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRightWidth: 1,
    borderRightColor: "#202536",
    height: "100%",
    justifyContent: "flex-start",
  },
  bottomItems: {
    marginTop: 40,
    flex: 1,
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 12,
    height: "100%",
  },
  menuBtn: {
    paddingLeft: 20,
    marginBottom: 20,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  label: {
    color: "white",
    fontWeight: "500",
    letterSpacing: 0.3,
  },
});
