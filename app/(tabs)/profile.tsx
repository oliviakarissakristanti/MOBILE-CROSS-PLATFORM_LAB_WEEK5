import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function Profile() {
  const route: any = useRoute();
  const navigation: any = useNavigation();
  const { user } = route.params;

  return (
    <View style={styles.container}>
      {/* FOTO BESAR */}
      <Image source={{ uri: user.image }} style={styles.avatar} />

      {/* NAMA */}
      <Text style={styles.name}>
        {user.name}'s Profile
      </Text>

      {/* EMAIL */}
      <Text style={styles.email}>{user.email}</Text>

      {/* LINK KE HOME */}
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <Text style={styles.link}>Go to Home Screen</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  email: {
    marginTop: 5,
    marginBottom: 20,
    color: "#444",
  },
  link: {
    color: "#007AFF",
    fontSize: 16,
  },
});