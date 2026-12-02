import http from 'k6/http';
import { check } from 'k6';
import { Rate } from 'k6/metrics';

const baseUrl = __ENV.BASE_URL || 'http://localhost:3000';
const errosListaPedidos = new Rate('erros_5xx_lista_pedidos');
const errosCriarPedido = new Rate('erros_5xx_criar_pedido');

function cabecalhos(token) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export function listarPedidos(token) {
  const resposta = http.get(`${baseUrl}/orders`, { headers: cabecalhos(token) });
  errosListaPedidos.add(resposta.status >= 500);
  check(resposta, { 'lista de pedidos: status 200': (r) => r.status === 200 });
}

export function criarPedido(token) {
  const produtoId = Math.floor(Math.random() * 100) + 1;
  http.post(
    `${baseUrl}/cart/items`,
    JSON.stringify({ productId: produtoId, quantity: 1 }),
    { headers: cabecalhos(token) }
  );

  const resposta = http.post(`${baseUrl}/orders`, null, { headers: cabecalhos(token) });
  errosCriarPedido.add(resposta.status >= 500);
  check(resposta, { 'criar pedido: sem erro 5xx': (r) => r.status < 500 });
}
