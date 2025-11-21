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

export const RegisterScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword) {
      return alert("Todos los campos son obligatorios");
    }

    if (password !== confirmPassword) {
      return alert("Las contraseñas no coinciden");
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      if (authError) {
        return alert("Error al registrar: " + authError.message);
      }

      const userId = authData.user.id;

      const { error: dbError } = await supabase.from("users").insert([
        {
          id: userId,
          username: username,
          email: email,
        },
      ]);

      if (dbError) {
        return alert("Error guardando datos: " + dbError.message);
      }

      alert("Cuenta creada con éxito.");
      navigation.navigate("Login");
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error inesperado");
    }
  };

  return (
    <LinearGradient
      colors={["#0f1c2c", "#1b2a44", "#2a3a5f"]}
      style={styles.container}
    >
      <View style={styles.form}>
        <Text style={styles.title}>🚀 FocusMe - Join the Adventure!</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={24} color="#36d1dc" />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#a0bcd3"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={24} color="#36d1dc" />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#a0bcd3"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        {/* Password */}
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

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={24} color="#36d1dc" />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#a0bcd3"
            secureTextEntry={!showConfirm}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          {confirmPassword.length > 0 && (
            <TouchableOpacity
              onPress={() => setShowConfirm(!showConfirm)}
              style={{ padding: 5 }}
            >
              <Ionicons
                name={showConfirm ? "eye-off-outline" : "eye-outline"}
                size={24}
                color="#36d1dc"
              />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.registerText}>
            Already have an account? Login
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
    textShadowColor: "rgba(54,209,220,0.3)",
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
    shadowOpacity: 0.2,
    shadowRadius: 6,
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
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
