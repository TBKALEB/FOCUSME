import { TouchableOpacity, Text, View } from "react-native";
import { MotiView } from "moti";
import { Ionicons } from "@expo/vector-icons";

export default function TaskCard({ task, onPress }) {
  // === Colores / Iconos por estado ===
  const statusStyles = {
    pending: {
      color: "#ffb74d",
      icon: "time-outline",
      label: "Pendiente",
    },
    en_progreso: {
      color: "#4fc3f7",
      icon: "play-circle-outline",
      label: "En progreso",
    },
    completed: {
      color: "#81c784",
      icon: "checkmark-done-outline",
      label: "Completado",
    },
  };

  const st = statusStyles[task.status] || statusStyles.pendiente;

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9, translateY: 10 }}
      animate={{ opacity: 1, scale: 1, translateY: 0 }}
      transition={{ type: "timing", duration: 250 }}
      style={{
        width: "48%",
        marginBottom: 15,
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={{
          backgroundColor: "rgba(255,255,255,0.06)",
          padding: 15,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.1)",
          minHeight: 120,
        }}
      >
        {/* === Status === */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 10,
            gap: 6,
          }}
        >
          <Ionicons name={st.icon} size={18} color={st.color} />
          <Text style={{ color: st.color, fontWeight: "700", fontSize: 13 }}>
            {st.label}
          </Text>
        </View>

        {/* === Title === */}
        <Text
          style={{
            fontSize: 17,
            fontWeight: "700",
            color: "white",
            marginBottom: 6,
          }}
          numberOfLines={1}
        >
          {task.title}
        </Text>

        {/* === Description === */}
        <Text
          style={{
            color: "#d0d0d0",
            fontSize: 13,
            lineHeight: 16,
          }}
          numberOfLines={3}
        >
          {task.desc || "Sin descripción"}
        </Text>
      </TouchableOpacity>
    </MotiView>
  );
}
