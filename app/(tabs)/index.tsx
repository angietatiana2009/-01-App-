import { StyleSheet } from "react-native";
import { Text, View } from "@/components/Themed";

export default function InicioScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Florae</Text>

      <Text style={styles.subtitle}>
        Bienvenido a la aplicación Florae
      </Text>

      <Text style={styles.description}>
        Administra tus plantas, consulta información y lleva el control de sus
        cuidados desde una sola aplicación.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  navigationContainer: {
    flex: 1,
    backgroundColor: "#d0dec4",
  },
  container: {
    flex: 1,
    backgroundColor: "#d0dec4",
    justifyContent: "center",

    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 20,
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
});