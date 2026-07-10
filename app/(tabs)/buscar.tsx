import { Text, View } from "@/components/Themed";
import { StyleSheet, TextInput } from "react-native";

function Search() {
  return (
    <TextInput
      style={styles.search}
      placeholder="Buscar..."
      placeholderTextColor="#666"
    />
  );
}

export default function InicioScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}></Text>
      <Search />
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
  search: {
    width: '100%',
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    color: '#000',
  },
});
