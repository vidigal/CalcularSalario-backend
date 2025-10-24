const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos (CSS, JS, imagens)
app.use(express.static(path.join(__dirname)));

// Classe Vendedor
class Vendedor {
    constructor(nome, meses_contratado, valor_venda) {
        this.nome = nome;
        this.meses_contratado = meses_contratado;
        this.valor_venda = valor_venda;
    }

    calcular_comissao() {
        if (this.meses_contratado < 12) {
            return 0.05; // 5%
        } else {
            return 0.08; // 8%
        }
    }

    calcular_salario_base() {
        const base = 1500;
        const acrescimo = this.meses_contratado * 50;
        return base + acrescimo;
    }

    calcular_valor_receber() {
        const comissao = this.calcular_comissao();
        const salarioBase = this.calcular_salario_base();
        return salarioBase + (this.valor_venda * comissao);
    }
}

// Rota principal que serve o frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rotas da API
app.get('/api', (req, res) => {
    res.send('Olá mundo!');
});

app.get('/api/calcular_valor_receber/:nome/:meses_contratado/:valor_venda', (req, res) => {
    try {
        const { nome, meses_contratado, valor_venda } = req.params;
        
        const vendedor = new Vendedor(
            nome, 
            parseInt(meses_contratado), 
            parseFloat(valor_venda)
        );
        
        const perc_comissao = vendedor.calcular_comissao();
        const salario_base = vendedor.calcular_salario_base();
        const valor_receber = vendedor.calcular_valor_receber();

        res.json({
            perc_comissao: perc_comissao,
            salario_base: salario_base,
            valor_receber: valor_receber
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Frontend disponível em: http://localhost:${PORT}/`);
    console.log(`API disponível em: http://localhost:${PORT}/api`);
});