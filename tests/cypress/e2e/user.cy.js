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
  it.only('deve calcular o valor a receber corretamente para vendedor com mais de 12 meses', () => {
    // Dados de teste
    const nome = 'João Silva';
    const mesesContratado = 15;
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

  // Teste para vendedor com menos de 12 meses
  it('deve calcular o valor a receber corretamente para vendedor com menos de 12 meses', () => {
    const nome = 'Maria Santos';
    const mesesContratado = 8;
    const valorVenda = 3000;

    const valoresCalculados = calcularValoresVendedor(mesesContratado, valorVenda);
    const valoresFormatados = formatarValores(
      valoresCalculados.percComissao,
      valoresCalculados.salarioBase,
      valoresCalculados.valorReceber
    );

    cy.visit('http://localhost:3000');

    cy.get(selectors.nome).type(nome);
    cy.get(selectors.mesesContratado).type(mesesContratado.toString());
    cy.get(selectors.valorVenda).type(valorVenda.toString());
    cy.get(selectors.submitButton).click();

    cy.get(selectors.resultado, { timeout: 10000 }).should('be.visible');

    cy.get(selectors.percComissao).should('contain', valoresFormatados.percComissaoFormatado);
    cy.get(selectors.salarioBase).should('contain', valoresFormatados.salarioBaseFormatado);
    cy.get(selectors.valorReceber).should('contain', valoresFormatados.valorReceberFormatado);
  });

  // Teste com valores decimais
  it('deve calcular corretamente com valores decimais', () => {
    const nome = 'Pedro Costa';
    const mesesContratado = 18;
    const valorVenda = 1234.56;

    const valoresCalculados = calcularValoresVendedor(mesesContratado, valorVenda);
    const valoresFormatados = formatarValores(
      valoresCalculados.percComissao,
      valoresCalculados.salarioBase,
      valoresCalculados.valorReceber
    );

    cy.visit('http://localhost:3000');

    cy.get(selectors.nome).type(nome);
    cy.get(selectors.mesesContratado).type(mesesContratado.toString());
    cy.get(selectors.valorVenda).type(valorVenda.toString());
    cy.get(selectors.submitButton).click();

    cy.get(selectors.resultado, { timeout: 10000 }).should('be.visible');

    cy.get(selectors.percComissao).should('contain', valoresFormatados.percComissaoFormatado);
    cy.get(selectors.salarioBase).should('contain', valoresFormatados.salarioBaseFormatado);
    cy.get(selectors.valorReceber).should('contain', valoresFormatados.valorReceberFormatado);
  });
});