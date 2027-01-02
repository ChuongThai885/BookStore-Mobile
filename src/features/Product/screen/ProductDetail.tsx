import { View, Text, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "BookDetail">;

export default function BookDetailScreen({ route }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book Detail: {route.params.bookId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  card: {
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 8,
  },
  bookName: { fontSize: 16, color: "#0f172a" },
});
