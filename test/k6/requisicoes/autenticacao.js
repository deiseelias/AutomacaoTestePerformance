import http from 'k6/http';
import { check } from 'k6';

const baseUrl = __ENV.BASE_URL || 'http://localhost:3000';

export function login() {
  const resposta = http.post(
    `${baseUrl}/auth/login`,
    JSON.stringify({
      email: __ENV.EMAIL || 'admin@ecommerce.local',
      password: __ENV.SENHA || '123456',
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  if (!check(resposta, { 'login: status 200': (r) => r.status === 200 })) {
    throw new Error(`Não foi possível fazer login. Status: ${resposta.status}`);
  }

  const token = resposta.json('token');
  if (!token) {
    throw new Error('O login não retornou um token.');
  }

  return token;
}

export function consultarPerfil(token) {
  const resposta = http.get(`${baseUrl}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  check(resposta, { 'perfil: status 200': (r) => r.status === 200 });
}
