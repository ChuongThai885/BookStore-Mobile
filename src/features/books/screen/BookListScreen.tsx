import { View, Text, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";

export default function BookListScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const books = [
    { id: "1", title: "Book 1" },
    { id: "2", title: "Book 2" },
  ];

  return (
    <View style={{ flex: 1 }}>
      <Text>Book List</Text>
      {books.map((book) => (
        <Pressable
          key={book.id}
          onPress={() => navigation.navigate("BookDetail", { bookId: book.id })}
        >
          <Text>{book.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}
