import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f9",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
  },
  subHeader: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 20,
    marginBottom: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 130,
  },
  cardContent: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#212529",
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0d6efd",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#0d6efd",
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
