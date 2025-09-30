import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Name: Jannis Köhler</Text>
      <Text style={styles.text}>Mat: A01830432</Text>
      <Text style={styles.text}>Studiying: Cyber Security</Text>
      <Text style={styles.text}>Hobby: Football, Volleyball</Text>
      <Text style={styles.text}>Last Book: "Dont know"</Text>
      <Text style={styles.text}>Last Vacation: Sayullita</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
});
