import { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { supabase } from "../lib/supabase";
import TaskCard from "../components/TaskCard";
import { MotiView } from "moti";
import { Platform } from "react-native";

export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const userRes = await supabase.auth.getUser();
      const user = userRes?.data?.user;

      if (!user) {
        setTasks([]);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        Alert.alert("Error al obtener tareas", error.message);
        setTasks([]);
      } else {
        setTasks(data || []);
      }
    } catch (err) {
      Alert.alert("Excepción", err.message || String(err));
      setTasks([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTasks();

    const unsubscribeFocus = navigation.addListener("focus", fetchTasks);

    const { data: authSub } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) {
          setTasks([]);
        } else {
          fetchTasks();
        }
      }
    );

    return () => {
      unsubscribeFocus();
      authSub?.subscription?.unsubscribe && authSub.subscription.unsubscribe();
    };
  }, [navigation]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  // === SALUDO DINÁMICO ===
  const hour = new Date().getHours();
  let greeting =
    hour < 12 ? "Buenos días" : hour < 18 ? "Buenas tardes" : "Buenas noches";

  return (
    <LinearGradient
      colors={["#0f1c2c", "#1b2a44", "#2a3a5f"]}
      style={{ flex: 1, paddingHorizontal: 20, paddingTop: 60 }}
    >
      {/* ====== HEADER ====== */}
      <MotiView
        from={{ opacity: 0, translateY: -10 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ duration: 300 }}
      >
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: "white",
          }}
        >
          {greeting} 👋
        </Text>
        <Text
          style={{
            fontSize: 18,
            color: "#c7cbdd",
            marginBottom: 20,
          }}
        >
          Listo para ser productivo hoy
        </Text>
      </MotiView>

      {/* ====== PROGRESS CARD ====== */}
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 350 }}
        style={{
          backgroundColor: "rgba(255,255,255,0.07)",
          padding: 20,
          borderRadius: 20,
          marginBottom: 25,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.15)",
        }}
      >
        <Text style={{ color: "#c7cbdd", fontSize: 14, marginBottom: 6 }}>
          Progreso del día
        </Text>

        <View
          style={{
            width: "100%",
            height: 10,
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 10,
            marginBottom: 8,
          }}
        >
          <View
            style={{
              width: `${Math.min((tasks.length / 8) * 100, 100)}%`,
              height: "100%",
              backgroundColor: "white",
              borderRadius: 10,
            }}
          />
        </View>

        <Text style={{ color: "white", fontSize: 12 }}>
          {tasks.length} tareas • meta diaria: 8
        </Text>
      </MotiView>

      {/* ====== CATEGORÍAS ====== */}
      {/* ====== CONTENIDO SCROLLEABLE ====== */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      >
        {/* ====== CATEGORÍAS ====== */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 20 }}
        >
          {["Todas", "Importantes", "Escuela", "Trabajo", "Personal"].map(
            (cat, i) => (
              <MotiView
                key={i}
                from={{ opacity: 0, translateY: 5 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: i * 70 }}
              >
                <TouchableOpacity
                  style={{
                    backgroundColor: "rgba(255,255,255,0.07)",
                    paddingVertical: 10,
                    paddingHorizontal: 20,
                    borderRadius: 20,
                    marginRight: 10,
                    borderWidth: 1,
                    borderColor: "rgba(255,255,255,0.15)",
                  }}
                >
                  <Text style={{ color: "white", fontSize: 14 }}>{cat}</Text>
                </TouchableOpacity>
              </MotiView>
            )
          )}
        </ScrollView>

        {/* ====== GRID DE TAREAS ====== */}
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onPress={() => navigation.navigate("TaskDetail", { task })}
            />
          ))}
        </View>
      </ScrollView>

      {/* ====== BOTÓN CREAR ====== */}
      <TouchableOpacity
        onPress={() => navigation.navigate("CreateTask")}
        style={{
          position: "absolute",
          bottom: 30,
          right: 30,
          backgroundColor: "rgba(255,255,255,0.15)",
          width: 65,
          height: 65,
          borderRadius: 50,
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.25)",
          shadowColor: "#000",
          shadowOpacity: 0.4,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
        }}
      >
        <Text style={{ fontSize: 35, color: "white", marginTop: -4 }}>+</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
