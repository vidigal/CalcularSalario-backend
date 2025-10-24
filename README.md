Calculadora de Vendedor - Projeto de Testes
Este projeto consiste em uma aplicação web para cálculo de salário de vendedores, com testes automatizados usando Cypress.

📋 Descrição
A aplicação calcula o valor a receber por vendedores baseado em:

Salário base: R$ 1.500,00 + R$ 50,00 por mês contratado

Comissão: 5% para menos de 12 meses, 8% para 12 meses ou mais

Valor total: Salário base + (Valor da venda × Percentual de comissão)

🚀 Como Executar o Projeto
Pré-requisitos
Node.js instalado

npm ou yarn

Passo a Passo
Navegue para a pasta do projeto

bash
cd tests
Instale as dependências (se necessário)

bash
npm install
Inicie o servidor backend

bash
npm run dev
Você deve ver a mensagem: Servidor rodando em http://localhost:3000

Em outro terminal, execute o Cypress

bash
npx cypress open
No Cypress Test Runner

Clique no arquivo test.cy.js para executar os testes

Os testes serão executados em uma janela do navegador

📁 Estrutura do Projeto
text
tests/
├── cypress/
│   ├── e2e/
│   │   └── test.cy.js          # Arquivo de testes
│   └── support/
├── server.js                   # Servidor backend
├── index.html                  # Frontend da aplicação
├── package.json
└── README.md
🧪 Testes Automatizados
Cenários de Teste Incluídos
Cálculo para vendedor com mais de 12 meses

Entrada: 15 meses, R$ 5.000,00 em vendas

Saída esperada: 8% comissão, R$ 2.250,00 salário base, R$ 2.650,00 total

Cálculo para vendedor com menos de 12 meses

Entrada: 8 meses, R$ 3.000,00 em vendas

Saída esperada: 5% comissão, R$ 1.900,00 salário base, R$ 2.050,00 total

Validações de formulário

Campos obrigatórios

Formatação de valores

Feedback visual

Comandos de Teste
bash
# Executar testes em modo headless
npx cypress run

# Executar testes específicos
npx cypress run --spec "cypress/e2e/test.cy.js"

# Executar com interface gráfica
npx cypress open
🔧 Tecnologias Utilizadas
Backend: Node.js + Express

Frontend: HTML5, CSS3, JavaScript

Testes: Cypress

Estilo: CSS Grid/Flexbox

📊 Lógica de Cálculo
javascript
// Comissão
if (meses < 12) {
  comissao = 5%; // 0.05
} else {
  comissao = 8%; // 0.08
}

// Salário base
salarioBase = 1500 + (meses * 50);

// Valor total
valorTotal = salarioBase + (vendas * comissao);
🐛 Solução de Problemas
Servidor não inicia
Verifique se a porta 3000 está disponível

Execute npm install para instalar dependências

Cypress não encontra os testes
Certifique-se de que o servidor está rodando

Verifique se o arquivo test.cy.js está na pasta cypress/e2e/

Erros de timeout nos testes
Aumente o timeout no código de teste

Verifique a conexão com a API

📞 Suporte
Em caso de problemas:

Verifique se todas as dependências estão instaladas

Confirme que o servidor está rodando na porta 3000

Execute npx cypress verify para validar a instalação do Cypress

Desenvolvido para estudos de QA e automação de testes 🚀
