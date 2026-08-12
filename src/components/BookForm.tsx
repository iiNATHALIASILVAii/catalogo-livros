import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'

import type {
  BookStatus,
  NewBook,
} from '../types/Book'

interface BookFormProps {
  onAddBook: (book: NewBook) => Promise<void>
}

function BookForm({ onAddBook }: BookFormProps) {
  const [formData, setFormData] = useState<NewBook>({
    title: '',
    author: '',
    status: 'Não lido',
  })

  const [submitting, setSubmitting] = useState(false)

  function handleInputChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const field = event.target.name as
      | 'title'
      | 'author'

    setFormData((currentData) => ({
      ...currentData,
      [field]: event.target.value,
    }))
  }

  function handleStatusChange(
    event: ChangeEvent<HTMLSelectElement>
  ) {
    setFormData((currentData) => ({
      ...currentData,
      status: event.target.value as BookStatus,
    }))
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (
      !formData.title.trim() ||
      !formData.author.trim()
    ) {
      return
    }

    try {
      setSubmitting(true)

      await onAddBook({
        ...formData,
        title: formData.title.trim(),
        author: formData.author.trim(),
      })

      setFormData({
        title: '',
        author: '',
        status: 'Não lido',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="form-section">
      <div className="section-heading">
        <span className="section-tag">
          Novo livro
        </span>

        <h2>Adicionar ao catálogo</h2>

        <p>
          Cadastre um livro informando título,
          autor e status de leitura.
        </p>
      </div>

      <form
        className="book-form"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label htmlFor="title">
            Título
          </label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="Ex: O Pequeno Príncipe"
            value={formData.title}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">
            Autor
          </label>

          <input
            id="author"
            name="author"
            type="text"
            placeholder="Ex: Antoine de Saint Exupery"
            value={formData.author}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">
            Status
          </label>

          <select
            id="status"
            value={formData.status}
            onChange={handleStatusChange}
          >
            <option value="Não lido">
              Não lido
            </option>

            <option value="Lido">
              Lido
            </option>
          </select>
        </div>

        <button
          type="submit"
          className="add-button"
          disabled={submitting}
        >
          {submitting
            ? 'Adicionando...'
            : 'Adicionar livro'}
        </button>
      </form>
    </section>
  )
}

export default BookForm