import { useState } from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

export const MIN_QUERY_LENGTH = 3

// Form di ricerca nella sidebar(desktop) e nella barra mobile.
export default function SearchForm() {
  const [text, setText] = useState('')
  const navigate = useNavigate()
  const trimmed = text.trim()
  const isValid = trimmed.length >= MIN_QUERY_LENGTH
  const handleSubmit = (event) => {
    event.preventDefault() 
    if (!isValid) return
    
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }
  return (
    <Form onSubmit={handleSubmit} role="search" className="search-form">
      <InputGroup size="sm">
        <Form.Control
          type="search"
          aria-label="Cerca un brano o un artista"
          placeholder="Cerca (min. 3 caratteri)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit" disabled={!isValid}>
          GO
        </Button>
      </InputGroup>
    </Form>
  )
}
