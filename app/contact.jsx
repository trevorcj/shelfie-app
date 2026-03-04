import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";

export default function Contact() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Page</Text>

      <Link href="/" style={styles.link}>
        Back Home
      </Link>
      <Link href="/about" style={styles.link}>
        About Page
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
