import http from 'k6/http';
import { check } from 'k6';
import exec from 'k6/execution';
import { SharedArray } from 'k6/data';

const baseUrl = __ENV.BASE_URL || 'http://localhost:3000';
const usuarios = new SharedArray('usuarios', () => JSON.parse(open('../dados/usuarios.json')));

export function cadastrarUsuario() {
  const usuario = usuarios[Math.floor(Math.random() * usuarios.length)];
  const identificador = `${Date.now()}_${exec.vu.idInTest}_${exec.vu.iterationInInstance}`;
  const resposta = http.post(
    `${baseUrl}/auth/register`,
    JSON.stringify({
      name: usuario.nome,
      email: `teste_${identificador}@ecommerce.local`,
      password: '123456',
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  check(resposta, { 'cadastro: status 201': (r) => r.status === 201 });
}
