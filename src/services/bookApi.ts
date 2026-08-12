import axios from 'axios'
import type { Book, NewBook } from '../types/Book'

const API_URL =
  'https://crudcrud.com/api/05b9a9eff9404308b4bf1c26c7c25295/livros'

// Busca todos os livros cadastrados.
export async function getBooks(): Promise<Book[]> {
  const response = await axios.get<Book[]>(API_URL)

  return response.data
}

// Cadastra um novo livro.
export async function createBook(
  book: NewBook
): Promise<Book> {
  const response = await axios.post<Book>(
    API_URL,
    book
  )

  return response.data
}

// Remove um livro pelo seu identificador.
export async function deleteBook(
  id: string
): Promise<void> {
  await axios.delete(`${API_URL}/${id}`)
}