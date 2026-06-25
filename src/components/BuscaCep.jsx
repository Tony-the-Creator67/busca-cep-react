// forwardRef e useImperativeHandle permitem que o PAI chame funções do FILHO
import { forwardRef, useImperativeHandle, useState } from 'react'
import axios from 'axios'
import { Form } from 'react-bootstrap'

const BuscaCep = forwardRef(({ onEnderecoEncontrado }, ref) => {
  // Estado para armazenar o CEP digitado pelo usuário
  const [cep, setCep] = useState('')

  // Expõe a função buscarEndereco para o componente pai acessar via ref
  useImperativeHandle(ref, () => ({ buscarEndereco }))

  // Função responsável por buscar o endereço na API ViaCEP
  async function buscarEndereco() {
    if (cep.length !== 8) {
      alert('CEP inválido! Digite exatamente 8 números.')
      return
    }

    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)

      // A API retorna { erro: true } quando o CEP não existe
      if (response.data.erro) {
        alert('CEP não encontrado!')
        return
      }

      // Envia o endereço encontrado para o componente pai via prop callback
      onEnderecoEncontrado(response.data)
    } catch (error) {
      alert('Erro ao buscar o CEP. Verifique sua conexão e tente novamente.')
    }
  }

  return (
    <Form.Group className="mb-3">
      <Form.Label>Digite o CEP</Form.Label>
      <Form.Control
        type="text"
        placeholder="Ex: 01310100"
        value={cep}
        maxLength={8}
        // replace(/\D/g, '') remove qualquer caractere que não seja número
        onChange={e => setCep(e.target.value.replace(/\D/g, ''))}
      />
    </Form.Group>
  )
})

export default BuscaCep
