// ToDoList.js
import ModernTaskItem from "@/components/toDoList/ModernTaskItem";
import tasks from "@/constants/toDoLists";
import { toDoList } from "@/styles/toDoList";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ToDoList() {
  const styles = toDoList;

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>DAN -TO-DO LIST</Text>
      {tasks.map((item, index) => (
        <ModernTaskItem
          key={index}
          task={item.task}
          time={item.time}
          accentColor={item.accentColor}
        />
      ))}
    </SafeAreaView>
  );
}
