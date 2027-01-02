import { API_PREFIX } from "../../../constants/apiPrefixes";
import { createHttpClient } from "../../../utils/httpClient";
import type { TableData, Book } from "../type";

export const productClient = createHttpClient(`${process.env.EXPO_PUBLIC_API_URL}${API_PREFIX.PRODUCT}`);

export const getBooks = async (pageNumber: number, pageSize: number) => {
    const response = await productClient.post<TableData<Book>>("book/get", {
        pageNumber,
        pageSize,
    });
    return response.data;
}