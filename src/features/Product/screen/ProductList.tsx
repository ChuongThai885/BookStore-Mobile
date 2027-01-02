import { View, Text, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useQuery } from "@tanstack/react-query";
import { getBooks } from "../api/product.client";
import { useState } from "react";

export default function BookListScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const { data, isLoading, isError } = useQuery({
        queryKey: ["books", currentPage],
        queryFn: () => getBooks(currentPage, pageSize)
    });

  const books = data?.data ?? [];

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
