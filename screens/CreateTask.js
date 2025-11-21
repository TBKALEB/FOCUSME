import { useState } from "react";
import { Text, TextInput, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { supabase } from "../lib/supabase";

export default function CreateTask({ navigation }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createTask = async () => {
    const user = (await supabase.auth.getUser()).data.user;
    console.log("USER ID:", user.id);

    const { data, error } = await supabase.from("tasks").insert({
      title: title,
      desc: description,
      user_id: user.id,
    });

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      alert("Error al crear tarea: " + error.message);
      return;
    }

    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={["#0f1c2c", "#1b2a44", "#2a3a5f"]}
      style={{ flex: 1, padding: 25, paddingTop: 60 }}
    >
      <Text style={{ fontSize: 35, color: "white", marginBottom: 20 }}>
        Crear tarea
      </Text>

      <TextInput
        placeholder="Título"
        placeholderTextColor="#b0b6c8"
        value={title}
        onChangeText={setTitle}
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          color: "white",
          padding: 15,
          borderRadius: 15,
          marginBottom: 15,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.15)",
        }}
      />

      <TextInput
        placeholder="Descripción"
        placeholderTextColor="#b0b6c8"
        value={description}
        onChangeText={setDescription}
        multiline
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          color: "white",
          padding: 15,
          borderRadius: 15,
          height: 150,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.15)",
        }}
      />

      <TouchableOpacity
        onPress={createTask}
        style={{
          backgroundColor: "#2a3a5f",
          padding: 15,
          borderRadius: 15,
          marginTop: 20,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 18 }}>
          Guardar tarea
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
