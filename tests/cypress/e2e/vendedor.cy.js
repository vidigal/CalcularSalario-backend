describe('Calculadora de Vendedor - Testes Data-Driven', () => {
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

  // Funções de cálculo (mesmas do backend)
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

  // Array de casos de teste
  const casosTeste = [
    {
      nome: 'Vendedor novo (5 meses)',
      dados: { nome: 'Carlos', meses: 5, venda: 2000 },
      descricao: 'deve calcular comissão de 5% para menos de 12 meses'
    },
    {
      nome: 'Vendedor experiente (12 meses)',
      dados: { nome: 'Ana', meses: 12, venda: 8000 },
      descricao: 'deve calcular comissão de 8% para 12 meses ou mais'
    },
    {
      nome: 'Vendedor sênior (24 meses)',
      dados: { nome: 'Roberto', meses: 24, venda: 15000 },
      descricao: 'deve calcular comissão de 8% e salário base maior'
    },
    {
      nome: 'Valores decimais',
      dados: { nome: 'Fernanda', meses: 10, venda: 3456.78 },
      descricao: 'deve calcular corretamente com valores decimais'
    }
  ];

  // Teste data-driven para todos os casos
  casosTeste.forEach((caso) => {
    it(caso.descricao, () => {
      // Calcular valores esperados
      const valoresCalculados = calcularValoresVendedor(caso.dados.meses, caso.dados.venda);
      const valoresFormatados = formatarValores(
        valoresCalculados.percComissao,
        valoresCalculados.salarioBase,
        valoresCalculados.valorReceber
      );

      cy.visit('http://localhost:3000');

      // Preencher formulário
      cy.get(selectors.nome).type(caso.dados.nome);
      cy.get(selectors.mesesContratado).type(caso.dados.meses.toString());
      cy.get(selectors.valorVenda).type(caso.dados.venda.toString());
      cy.get(selectors.submitButton).click();

      // Verificar resultados
      cy.get(selectors.resultado, { timeout: 10000 }).should('be.visible');
      
      cy.get(selectors.percComissao).should('contain', valoresFormatados.percComissaoFormatado);
      cy.get(selectors.salarioBase).should('contain', valoresFormatados.salarioBaseFormatado);
      cy.get(selectors.valorReceber).should('contain', valoresFormatados.valorReceberFormatado);
    });
  });
});