import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { Link } from "expo-router";

import { Colors } from "../constants/colors";

export default function About() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <View style={[styles.container, { backgroundColor: theme.uiBackground }]}>
      <Text style={[styles.title, { color: theme.title }]}>About Page</Text>
      <Link href="/" style={styles.link}>
        Back Home
      </Link>
      <Link href="/contact" style={styles.link}>
        Contact Page
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: "800",
    fontSize: 24,
    marginBottom: 10,
  },
  link: {
    color: "rgb(149, 61, 251)",
    marginVertical: 10,
    fontSize: 18,
    borderBottomWidth: 1,
  },
});
