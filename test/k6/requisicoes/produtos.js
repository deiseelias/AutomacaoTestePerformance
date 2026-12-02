import http from 'k6/http';
import { check } from 'k6';
import { Rate, Trend } from 'k6/metrics';

const baseUrl = __ENV.BASE_URL || 'http://localhost:3000';
const duracaoProdutos = new Trend('duracao_produtos', true);
const falhasProdutos = new Rate('falhas_produtos');
const duracaoBusca = new Trend('duracao_busca', true);
const falhasBusca = new Rate('falhas_busca');

export function listarProdutos() {
  const resposta = http.get(`${baseUrl}/products`);
  duracaoProdutos.add(resposta.timings.duration);
  falhasProdutos.add(resposta.status !== 200);
  check(resposta, { 'produtos: status 200': (r) => r.status === 200 });
}

export function buscarProdutos() {
  const resposta = http.get(`${baseUrl}/search/products?q=notebook`);
  duracaoBusca.add(resposta.timings.duration);
  falhasBusca.add(resposta.status !== 200);
  check(resposta, { 'busca: status 200': (r) => r.status === 200 });
}
