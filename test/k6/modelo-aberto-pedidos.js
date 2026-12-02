import { sleep } from 'k6';
import { login } from './requisicoes/autenticacao.js';
import { listarPedidos, criarPedido } from './requisicoes/pedidos.js';

export const options = {
  scenarios: {
    pedidos: {
      executor: 'ramping-arrival-rate',
      startRate: 0,
      timeUnit: '1s',
      preAllocatedVUs: 50,
      maxVUs: 100,
      stages: [
        { duration: '5s', target: 20 },
        { duration: '30s', target: 20 },
        { duration: '5s', target: 0 },
      ],
    },
  },
  thresholds: {
    erros_5xx_lista_pedidos: ['rate<=0.01'],
    erros_5xx_criar_pedido: ['rate<=0.01'],
    http_req_failed: ['rate<=0.01'],
  },
};

export function setup() {
  return { token: login() };
}

export default function (dados) {
  listarPedidos(dados.token);
  sleep(0.5);
  criarPedido(dados.token);
}
