import { useNavigation } from "@react-navigation/native";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const navigation: any = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Page</Text>

      <Button
        title="Go to Email Page"
        onPress={() => navigation.navigate("Email")}
      />

      <View style={{ marginTop: 15 }} />

      <Button
        title="Go to User List Page"
        onPress={() => navigation.navigate("UserList")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});
