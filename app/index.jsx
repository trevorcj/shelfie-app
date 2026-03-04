import { Text, View, Image } from "react-native";
import { Link } from "expo-router";

import styles from "./indexStyles";
import Logo from "../assets/img/logo_light.png";

export default function Home() {
  return (
    <View style={styles.container}>
      {/* <Image source={{uri: 'github.com/your-image.png'}} /> */}
      <Image source={Logo} style={styles.img} />

      <Text style={[styles.title, { color: "purple" }]}>The Number 1</Text>

      <Text
        style={{
          fontWeight: "600",
          textTransform: "uppercase",
          marginBottom: 30,
        }}>
        Reading App
      </Text>

      <Link href="/about" style={styles.link}>
        About Page
      </Link>
      <Link href="/contact" style={styles.link}>
        Contact Page
      </Link>

      {/* <View style={styles.card}>
        <Text>Hello, this is a card.</Text>
      </View> */}
    </View>
  );
}
