import { sleep } from 'k6';
import { login, consultarPerfil } from './requisicoes/autenticacao.js';
import { cadastrarUsuario } from './requisicoes/cadastro.js';

export const options = {
  stages: [
    { duration: '5s', target: 5 },
    { duration: '25s', target: 5 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<=400'],
    http_req_failed: ['rate<=0.01'],
    checks: ['rate>=0.99'],
  },
};

export function setup() {
  return { token: login() };
}

export default function (dados) {
  cadastrarUsuario();
  sleep(0.5);
  consultarPerfil(dados.token);
  sleep(0.5);
}
