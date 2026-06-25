import { useRef, useState } from 'react'
import { Button, Container, Card } from 'react-bootstrap'
import BuscaCep from './components/BuscaCep'

function App() {
  const buscaCepRef = useRef()
  const [endereco, setEndereco] = useState(null)

  function handleEnderecoEncontrado(dados) {
    setEndereco(dados)
  }

  return (
    <Container className="mt-5" style={{ maxWidth: '500px' }}>
      <h2 className="mb-4">🔍 Busca de Endereço por CEP</h2>

      <BuscaCep
        ref={buscaCepRef}
        onEnderecoEncontrado={handleEnderecoEncontrado}
      />

      <Button
        variant="primary"
        onClick={() => buscaCepRef.current.buscarEndereco()}
      >
        Buscar CEP
      </Button>

      {endereco && (
        <Card className="mt-4">
          <Card.Body>
            <Card.Title>Endereço encontrado</Card.Title>
            <p><strong>Rua:</strong> {endereco.logradouro}</p>
            <p><strong>Bairro:</strong> {endereco.bairro}</p>
            <p><strong>Cidade:</strong> {endereco.localidade} / {endereco.uf}</p>
            <p><strong>CEP:</strong> {endereco.cep}</p>
          </Card.Body>
        </Card>
      )}
    </Container>
  )
}

export default App