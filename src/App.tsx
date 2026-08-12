import {
  useEffect,
  useState,
} from 'react'

import BookForm from './components/BookForm'
import BookList from './components/BookList'

import {
  createBook,
  deleteBook,
  getBooks,
} from './services/bookApi'

import type {
  Book,
  NewBook,
} from './types/Book'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)

  const [error, setError] = useState<
    string | null
  >(null)

  // Carrega os livros da API 
  useEffect(() => {
    async function loadBooks() {
      try {
        setLoading(true)
        setError(null)

        const booksFromApi = await getBooks()

        setBooks(booksFromApi)
      } catch (error) {
        console.error(
          'Erro ao carregar livros:',
          error
        )

        setError(
          'Não foi possível carregar os livros.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
  }, [])

  // Adiciona um novo livro na API
  async function handleAddBook(
    newBook: NewBook
  ) {
    try {
      setError(null)

      const createdBook =
        await createBook(newBook)

      setBooks((currentBooks) => [
        ...currentBooks,
        createdBook,
      ])
    } catch (error) {
      console.error(
        'Erro ao adicionar livro:',
        error
      )

      setError(
        'Não foi possível adicionar o livro.'
      )

      throw error
    }
  }

  // Remove o livro da API
  async function handleDeleteBook(
    id: string
  ) {
    try {
      setError(null)

      await deleteBook(id)

      setBooks((currentBooks) =>
        currentBooks.filter(
          (book) => book._id !== id
        )
      )
    } catch (error) {
      console.error(
        'Erro ao remover livro:',
        error
      )

      setError(
        'Não foi possível remover o livro.'
      )
    }
  }

  return (
    <main className="app">
      <div className="container">
        <header className="app-header">
          <span className="app-tag">
            React + TypeScript
          </span>

          <h1>Minha Biblioteca</h1>

          <p>
            Organize seus livros e acompanhe
            suas leituras em um catálogo simples
            e conectado a uma API real.
          </p>
        </header>

        <BookForm
          onAddBook={handleAddBook}
        />

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading">
            Carregando livros...
          </div>
        ) : (
          <BookList
            books={books}
            onDelete={handleDeleteBook}
          />
        )}
      </div>
    </main>
  )
}

export default App