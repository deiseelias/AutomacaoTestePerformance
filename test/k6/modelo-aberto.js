import { sleep } from 'k6';
import { listarProdutos, buscarProdutos } from './requisicoes/produtos.js';

export const options = {
  scenarios: {
    navegacao: {
      executor: 'ramping-arrival-rate',
      startRate: 0,
      timeUnit: '1s',
      preAllocatedVUs: 150,
      maxVUs: 250,
      stages: [
        { duration: '5s', target: 40 },
        { duration: '30s', target: 40 },
        { duration: '5s', target: 0 },
      ],
    },
  },
  thresholds: {
    duracao_produtos: ['p(95)<=400'],
    duracao_busca: ['p(95)<=400'],
    http_req_failed: ['rate<=0.01'],
    checks: ['rate>=0.99'],
    dropped_iterations: ['count==0'],
  },
};

export default function () {
  listarProdutos();
  sleep(0.5);
  buscarProdutos();
}
