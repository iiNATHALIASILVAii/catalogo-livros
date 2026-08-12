import type { Book } from '../types/Book'
import BookItem from './BookItem'

interface BookListProps {
  books: Book[]
  onDelete: (id: string) => Promise<void>
}

function BookList({
  books,
  onDelete,
}: BookListProps) {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        <span>📚</span>

        <h3>Nenhum livro cadastrado</h3>

        <p>
          Adicione seu primeiro livro utilizando
          o formulário acima.
        </p>
      </div>
    )
  }

  return (
    <section className="books-section">
      <div className="books-header">
        <div>
          <span className="section-tag">
            Minha estante
          </span>

          <h2>Livros cadastrados</h2>
        </div>

        <span className="book-count">
          {books.length}{' '}
          {books.length === 1
            ? 'livro'
            : 'livros'}
        </span>
      </div>

      <div className="book-grid">
        {books.map((book) => (
          <BookItem
            key={book._id}
            book={book}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
}

export default BookList