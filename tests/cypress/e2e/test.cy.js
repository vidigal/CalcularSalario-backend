describe('Calculadora de Vendedor', () => {
  const selectors = {
    nome: '#nome',
    mesesContratado: '#mesesContratado',
    valorVenda: '#valorVenda',
    submitButton: 'button[type="submit"]',
    resultado: '#resultado',
    percComissao: '#percComissao',
    salarioBase: '#salarioBase',
    valorReceber: '#valorReceber'
  };

  // Função para calcular os valores esperados baseada na lógica do backend
  function calcularValoresVendedor(mesesContratado, valorVenda) {
    const comissao = mesesContratado < 12 ? 0.05 : 0.08;
    const salarioBase = 1500 + (mesesContratado * 50);
    const valorReceber = salarioBase + (valorVenda * comissao);
    
    return {
      percComissao: comissao,
      salarioBase: salarioBase,
      valorReceber: valorReceber
    };
  }

  // Função para formatar os valores como o frontend faz
  function formatarValores(comissao, salarioBase, valorReceber) {
    const formatarPercentual = (valor) => {
      return new Intl.NumberFormat('pt-BR', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 2
      }).format(valor);
    };

    const formatarMoeda = (valor) => {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(valor);
    };

    return {
      percComissaoFormatado: formatarPercentual(comissao),
      salarioBaseFormatado: formatarMoeda(salarioBase),
      valorReceberFormatado: formatarMoeda(valorReceber)
    };
  }

  // Teste principal com cálculo dinâmico
  it('deve calcular o valor a receber corretamente para o vendedor', () => {
    // Dados de teste
    const nome = 'Thayse Dias';
    const mesesContratado = 3;
    const valorVenda = 5000;

    // Calcular valores esperados
    const valoresCalculados = calcularValoresVendedor(mesesContratado, valorVenda);
    const valoresFormatados = formatarValores(
      valoresCalculados.percComissao,
      valoresCalculados.salarioBase,
      valoresCalculados.valorReceber
    );

    cy.visit('http://localhost:3000');

    // Preencher formulário
    cy.get(selectors.nome).type(nome);
    cy.get(selectors.mesesContratado).type(mesesContratado.toString());
    cy.get(selectors.valorVenda).type(valorVenda.toString());
    cy.get(selectors.submitButton).click();

    // Verificar se o resultado está visível
    cy.get(selectors.resultado, { timeout: 50000 }).should('be.visible');

    // Verificar os valores calculados dinamicamente
    cy.get(selectors.percComissao).should('contain', valoresFormatados.percComissaoFormatado);
    cy.get(selectors.salarioBase).should('contain', valoresFormatados.salarioBaseFormatado);
    cy.get(selectors.valorReceber).should('contain', valoresFormatados.valorReceberFormatado);
  });
});