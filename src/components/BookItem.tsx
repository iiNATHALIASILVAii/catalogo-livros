import type { Book } from '../types/Book'

interface BookItemProps {
  book: Book
  onDelete: (id: string) => Promise<void>
}

function BookItem({
  book,
  onDelete,
}: BookItemProps) {
  return (
    <article className="book-card">
      <div className="book-card-header">
        <span
          className={`status ${
            book.status === 'Lido'
              ? 'status-read'
              : 'status-unread'
          }`}
        >
          {book.status}
        </span>
      </div>

      <div className="book-content">
        <h3>{book.title}</h3>

        <p>
          por <strong>{book.author}</strong>
        </p>
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(book._id)}
      >
        Remover
      </button>
    </article>
  )
}

export default BookItem