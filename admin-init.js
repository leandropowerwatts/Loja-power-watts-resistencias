// Inicialização de dados padrão para o Admin se o LocalStorage estiver vazio

document.addEventListener('DOMContentLoaded', () => {
    if (!localStorage.getItem('products')) {
        const defaultProducts = [
            { id: '1', nome: 'Resistência de Imersão 3000W', preco: 349.90, categoria: 'resistencias-imersao', imagem: 'images/resistencia-imersao-3000w.jpg' },
            { id: '2', nome: 'Resistência de Cartucho 1500W', preco: 189.90, categoria: 'resistencias-cartucho', imagem: 'images/resistencia-cartucho-1500w.jpg' },
            { id: '3', nome: 'Resistência de Arame 2000W', preco: 279.90, categoria: 'resistencias-arame', imagem: 'images/resistencia-arame-2000w.jpg' },
            { id: '4', nome: 'Suporte para Resistência', preco: 89.90, categoria: 'acessorios', imagem: 'images/suporte-resistencia.jpg' },
            { id: '5', nome: 'Resistência de Imersão 5000W', preco: 549.90, categoria: 'resistencias-imersao', imagem: 'images/resistencia-imersao-5000w.jpg' }
        ];
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }

    if (!localStorage.getItem('categories')) {
        const defaultCategories = [
            { nome: 'Imersão', slug: 'resistencias-imersao' },
            { nome: 'Cartucho', slug: 'resistencias-cartucho' },
            { nome: 'Arame', slug: 'resistencias-arame' },
            { nome: 'Acessórios', slug: 'acessorios' }
        ];
        localStorage.setItem('categories', JSON.stringify(defaultCategories));
    }

    if (!localStorage.getItem('storeSettings')) {
        const defaultSettings = {
            name: 'POWER WATTS',
            slogan: 'Resistências Industriais',
            colorPrimary: '#e63946',
            colorSecondary: '#1d3557',
            heroText: 'Soluções Industriais em Resistências Elétricas',
            heroSubtext: 'Qualidade, durabilidade e eficiência para todas as suas necessidades de aquecimento industrial'
        };
        localStorage.setItem('storeSettings', JSON.stringify(defaultSettings));
    }

    if (!localStorage.getItem('contactSettings')) {
        const defaultContact = {
            phone: '(11) 3456-7890',
            email: 'contato@powerwatts.com.br',
            address: 'Av. Industrial, 1234 - São Paulo, SP',
            aboutFooter: 'Especialistas em resistências elétricas industriais com mais de 15 anos de experiência no mercado. Qualidade e precisão em cada produto.'
        };
        localStorage.setItem('contactSettings', JSON.stringify(defaultContact));
    }
});
