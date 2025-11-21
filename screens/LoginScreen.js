import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Platform,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { supabase } from "../lib/supabase";

export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      if (error) {
        setError(error.message);
        alert("Login failed: " + error.message);
      } else {
        alert("Login successful!");
        // navigation.navigate("Home");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = () => {
    navigation.navigate("Register");
  };

  return (
    <LinearGradient
      colors={["#0f1c2c", "#1b2a44", "#2a3a5f"]}
      style={styles.container}
    >
      <View style={styles.form}>
        <Text style={styles.title}>🚀 FocusMe - Level Up!</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={24} color="#36d1dc" />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#a0bcd3"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={24} color="#36d1dc" />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#a0bcd3"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          {password.length > 0 && (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={{ padding: 5 }}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={24}
                color="#36d1dc"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Register Button */}
        <TouchableOpacity
          style={styles.registerButton}
          activeOpacity={0.8}
          onPress={handleSignup}
        >
          <Text style={styles.registerText}>
            Don't have an account? Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: Platform.OS === "web" ? 36 : 28,
    fontWeight: "bold",
    color: "#36d1dc",
    marginBottom: 30,
    textShadowColor: "rgba(54,209,220,0.3)", // menos brillo
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    textAlign: "center",
  },
  form: {
    width: Platform.OS === "web" ? "40%" : "85%",
    padding: 30,
    backgroundColor: "rgba(27,42,68,0.85)",
    borderRadius: 25,
    alignItems: "center",
    borderColor: "#36d1dc",
    borderWidth: 1,
    shadowColor: "#36d1dc",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3, // suavizado
    shadowRadius: 10,
    elevation: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(27,42,68,0.7)",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderColor: "#36d1dc",
    borderWidth: 1,
    shadowColor: "#36d1dc",
    shadowOffset: { width: 0, height: 2 }, // menos desplazamiento
    shadowOpacity: 0.2, // menos brillo
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    color: "#a0bcd3",
    fontSize: 16,
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#1b2a44",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    borderColor: "#36d1dc",
    borderWidth: 1,
    shadowColor: "#36d1dc",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: "#a0bcd3",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
  registerButton: {
    marginTop: 15,
  },
  registerText: {
    color: "#36d1dc",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
