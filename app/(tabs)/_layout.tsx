import { Entypo } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { BlurView } from "expo-blur";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MusicCarousel from "./MusicCarousel";
import ToDoList from "./ToDoList";

export default function ToggleLayout() {
  const [active, setActive] = useState<"chill" | "work">("chill");

  return (
    <SafeAreaView style={styles.container}>
      {/* Glass Toggle Row */}
      <BlurView intensity={80} tint="light" style={styles.glassBox}>
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, active === "chill" && styles.activeBtn]}
            onPress={() => setActive("chill")}
          >
            <Entypo name="music" size={24} color={"black"} />
            <Text
              style={[styles.label, active === "chill" && styles.activeLabel]}
            >
              Chill
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toggleBtn, active === "work" && styles.activeBtn]}
            onPress={() => setActive("work")}
          >
            <AntDesign name="book" size={24} color={"black"} />
            <Text
              style={[styles.label, active === "work" && styles.activeLabel]}
            >
              Work
            </Text>
          </TouchableOpacity>
        </View>
      </BlurView>

      {/* Content Area */}
      <View style={styles.content}>
        {active === "chill" ? <MusicCarousel /> : <ToDoList />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F3F9" },
  glassBox: {
    position: "absolute",
    top: "8%",
    alignSelf: "center",
    borderRadius: 25,
    overflow: "hidden", // so BlurView respects borderRadius
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    zIndex: 10,
  },
  toggleRow: {
    flexDirection: "row",
    padding: 8,
  },
  toggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginHorizontal: 6,
    backgroundColor: "rgba(255,255,255,0.15)", // transparent for glass effect
  },
  activeBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
  },
  label: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "600",
    color: "#000000ff",
  },
  activeLabel: {
    color: "#000000ff",
  },
  content: { flex: 1 },
});
