<<<<<<< HEAD
Testes de performance com k6
Este repositório reúne os scripts e resultados do meu trabalho da pós-graduação em testes de performance, executados sobre a API de e-commerce.

Pré-requisitos
Node.js 18 ou superior e npm para subir a API local.

k6 (testado com k6 v2.0.0). Você pode conferir se está tudo certo com k6 version.

Como executar
Em um terminal (uso Git Bash ou PowerShell), fora da pasta deste projeto, clone e inicie a API:

------
git clone https://github.com/tiagotaq/ecommerce_performance_lab_api.git
cd ecommerce_performance_lab_api
npm install
npm start
------

Deixe esse terminal rodando. A API sobe em http://localhost:3000 e o Swagger/docs fica em http://localhost:3000/api-docs. Vale lembrar que os dados ficam em memória e voltam ao estado inicial toda vez que a API reinicia.

Em outro terminal, na raiz deste projeto (onde ficam este README.md e a pasta test), rode os cenários um por vez, nesta ordem:

------
k6 run test/k6/modelo-fechado.js
k6 run test/k6/modelo-aberto.js
k6 run test/k6/modelo-aberto-pedidos.js
------

O primeiro cenário leva cerca de 35 segundos e os outros dois, cerca de 40 segundos cada (fora o tempo para finalizar iterações abertas). Rode apenas em ambiente de teste autorizado: modelo-fechado.js cria usuários, modelo-aberto-pedidos.js gera pedidos e os dois últimos aplicam carga. Nos dois testes de modelo aberto, saída diferente de zero (99) quando algum threshold estoura faz parte do comportamento esperado e está detalhada em Evidências da execução.

Cenários e conceitos aplicados

Ramp-up e ramp-down > Em test/k6/modelo-fechado.js, os stages sobem de 0 para 5 VUs em 5s, seguram em 5 VUs por 25s e voltam a 0 em 5s. Nos modelos abertos também há progressão, platô e redução da taxa de chegada.
Think time > Usei sleep(0.5) entre ações nos scripts para simular pausa de 0,5s, além de pausa ao fim da iteração no modelo fechado.
Checks > Em test/k6/requisicoes, valido os status esperados (200 em login e consultas, 201 no cadastro). Se o login não retorna token, interrompo o fluxo ali.
Thresholds > Configurados em options cobrindo duração, taxa de erro HTTP e checks. No modelo aberto, separo a latência de produtos e busca e monitoro dropped_iterations para ver se o k6 conseguiu disparar tudo o que foi planejado.
Dados dinâmicos > Em requisicoes/cadastro.js, monto e-mails únicos combinando nome da massa, timestamp, ID do VU e número da iteração.
Reaproveitamento de dados > Em requisicoes/autenticacao.js, pego o token do login e envio no header Authorization: Bearer ... na consulta do perfil.
Variáveis de ambiente > BASE_URL, EMAIL e SENHA são lidas via __ENV (com fallback local/demonstração quando não passadas).
SharedArray e massa externa > Requisicoes/cadastro.js carrega dados/usuarios.json com SharedArray para selecionar nomes nos cadastros.
Setup > Setup() em modelo-fechado.js e modelo-aberto-pedidos.js autentica uma vez antes da carga e repassa o token aos VUs (não simula login individual por VU a cada iteração).
Métricas customizadas > Em requisicoes/produtos.js, criei Trend para duração e Rate para respostas fora de 200 (listagem e busca separadas). Em requisicoes/pedidos.js, uso Rate para monitorar 5xx em GET /orders e POST /orders.
Modelo fechado > modelo-fechado.js controla a quantidade de VUs concorrentes cadastrando usuário e consultando perfil; o throughput acompanha tempo de resposta e sleeps.
Modelo aberto > modelo-aberto.js usa ramping-arrival-rate subindo até 40 iterações/s por 30s (2 requisições por iteração). modelo-aberto-pedidos.js segue a mesma ideia com 20 iterações/s e 3 requisições por iteração.
Organização do código > Cenários em test/k6, módulos de requisição em test/k6/requisicoes e massas em test/k6/dados.
Os testes de modelo aberto foram separados em duas execuções, pois medem onjetivos diferentes:
- modelo-aberto.js > aplica carga de leitura em produtos, avaliando latências e falhas
- modelo-aberto-pedidos.js > testa o fluxo autenticado de pedidos: consulta pedidos, adiciona item ao carrinho e cria pedido e monitora erros da família 5xx.

Como ler os resultados
O enunciado pede latência de até 400 ms, sem especificar percentil. Aqui adotei p(95) <= 400 ms como critério objetivo de avaliação.

Os limites de até 1% de erro HTTP e pelo menos 99% de checks ok são critérios complementares definidos no projeto. Quando um threshold falha, o k6 encerra com código de saída diferente de zero — isso indica reprovação no critério, não erro de sintaxe do script.

No modelo aberto, a duracao_produtos e duracao_busca junto com falhas_produtos, falhas_busca e os checks.

Se dropped_iterations passar de zero, o gerador de carga não conseguiu iniciar todas as iterações na taxa pedida; nesse caso, cheque CPU/recursos da máquina e configuração de VUs antes de atribuir tudo à API.

Para exportar o dashboard HTML durante a execução:

Git Bash:
------
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=relatorio-fechado.html k6 run test/k6/modelo-fechado.js
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=relatorio-aberto.html k6 run test/k6/modelo-aberto.js
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=relatorio-pedidos.html k6 run test/k6/modelo-aberto-pedidos.js
------

Evidências da execução
Execução local em 01/12/2026, com a API (npm start, recém-subida) e o k6 (v2.0.0) na mesma máquina, rodando cada cenário separadamente. Como depende da máquina e do estado da execução, vale rodar novamente antes de usar em apresentações ou relatórios finais.

Lentidão: GET /products e GET /search/products
No modelo-aberto.js (40 iterações/s, ~70 req/s), não houve falha HTTP (http_req_failed 0%, 0 de 2.798 requisições) nem dropped_iterations, mas os tempos estouraram os 400 ms.

Erros: GET /orders e POST /orders
No modelo-aberto-pedidos.js (20 iterações/s, média de ~52 req/s, 3 requisições por iteração), houve volume relevante de respostas 5xx.

=======
# AutomacaoTestePerformance
Repositório para trabalho de conclusão da disciplina Automação de Testes de Performance da pós-gradução em automação de testes
>>>>>>> d5257fec49c8d9aa017bd9e4533893f4d704c630
