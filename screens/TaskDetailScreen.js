import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { supabase } from "../lib/supabase";

export default function TaskDetailScreen({ route, navigation }) {
  const { task } = route.params;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.desc);
  const [status, setStatus] = useState(task.status); // 👈 nuevo estado

  const updateTask = async () => {
    const { error } = await supabase
      .from("tasks")
      .update({ title: title, desc: description })
      .eq("id", task.id);

    if (!error) navigation.goBack();
  };

  const deleteTask = async () => {
    const { error } = await supabase.from("tasks").delete().eq("id", task.id);

    if (!error) navigation.navigate("Home", { refresh: true });
  };

  const toggleStatus = async () => {
    const newStatus = status === "completed" ? "pending" : "completed";

    const { error } = await supabase
      .from("tasks")
      .update({ status: newStatus })
      .eq("id", task.id);

    if (!error) {
      setStatus(newStatus);
      navigation.goBack();
    }
  };

  return (
    <LinearGradient
      colors={["#0f1c2c", "#1b2a44", "#2a3a5f"]}
      style={{ flex: 1, padding: 25, paddingTop: 60 }}
    >
      <Text
        style={{
          fontSize: 34,
          fontWeight: "bold",
          color: "white",
          marginBottom: 20,
        }}
      >
        Editar tarea
      </Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          color: "white",
          padding: 15,
          borderRadius: 15,
          marginBottom: 15,
          fontSize: 18,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.15)",
        }}
        placeholder="Título"
        placeholderTextColor="#b0b6c8"
      />

      <TextInput
        value={description}
        onChangeText={setDescription}
        multiline
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          color: "white",
          height: 150,
          padding: 15,
          borderRadius: 15,
          fontSize: 16,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.15)",
        }}
        placeholder="Descripción"
        placeholderTextColor="#b0b6c8"
      />

      {/* === Botón guardar === */}
      <TouchableOpacity
        onPress={updateTask}
        style={{
          backgroundColor: "#2a3a5f",
          padding: 15,
          borderRadius: 15,
          marginTop: 20,
        }}
      >
        <Text style={{ textAlign: "center", color: "white", fontSize: 18 }}>
          Guardar cambios
        </Text>
      </TouchableOpacity>

      {/* === Botón marcar como completada === */}
      <TouchableOpacity
        onPress={toggleStatus}
        style={{
          backgroundColor: status === "completed" ? "#f39c12" : "#27ae60",
          padding: 15,
          borderRadius: 15,
          marginTop: 10,
        }}
      >
        <Text style={{ textAlign: "center", color: "white", fontSize: 18 }}>
          {status === "completed"
            ? "Marcar como pendiente"
            : "Marcar como completada"}
        </Text>
      </TouchableOpacity>

      {/* === Botón eliminar === */}
      <TouchableOpacity
        onPress={deleteTask}
        style={{
          backgroundColor: "#c0392b",
          padding: 15,
          borderRadius: 15,
          marginTop: 10,
        }}
      >
        <Text style={{ textAlign: "center", color: "white", fontSize: 18 }}>
          Eliminar tarea
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
