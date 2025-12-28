let freteAtual = 0;

document.addEventListener('DOMContentLoaded', () => {
    loadOrderSummary();
    setupFreteCalculation();
    
    // Formatação de campos
    document.getElementById('cpf')?.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = value;
    });
    
    document.getElementById('cep')?.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 8) value = value.slice(0, 8);
        value = value.replace(/^(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    });
    
    document.getElementById('telefone')?.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
        } else {
            value = value.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
        }
        e.target.value = value;
    });
    
    // Submissão do formulário
    const form = document.getElementById('checkout-form');
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Validar campos obrigatórios
            const requiredFields = ['nome', 'email', 'telefone', 'cpf', 'cep', 'endereco', 'numero', 'bairro', 'cidade', 'estado'];
            let isValid = true;
            
            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (!field || !field.value.trim()) {
                    if (field) field.style.borderColor = 'red';
                    isValid = false;
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Criar pedido no Firestore
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const subtotal = calculateTotal(cart);
            const totalComFrete = subtotal + freteAtual;
            
            const formData = {
                nome: document.getElementById('nome').value,
                email: document.getElementById('email').value,
                telefone: document.getElementById('telefone').value,
                cpf: document.getElementById('cpf').value,
                cep: document.getElementById('cep').value,
                endereco: document.getElementById('endereco').value,
                numero: document.getElementById('numero').value,
                complemento: document.getElementById('complemento').value,
                bairro: document.getElementById('bairro').value,
                cidade: document.getElementById('cidade').value,
                estado: document.getElementById('estado').value,
                itens: cart,
                subtotal: subtotal,
                frete: freteAtual,
                total: totalComFrete,
                status: 'pendente',
                data: new Date().toISOString()
            };
            
            console.log("Iniciando salvamento do pedido:", formData);
            
            // Salvar pedido no Firestore com numeração sequencial
            let pedidoId = '';
            let numeroPedidoSequencial = '';
            
            if (window.db) {
                try {
                    // Usar uma transação para garantir que o número seja único e sequencial
                    await window.db.runTransaction(async (transaction) => {
                        const counterRef = window.db.collection('settings').doc('orderCounter');
                        const counterDoc = await transaction.get(counterRef);
                        
                        let nextNumber = 1;
                        if (counterDoc.exists) {
                            nextNumber = (counterDoc.data().lastNumber || 0) + 1;
                        }
                        
                        // Formatar com zeros à esquerda (ex: 01, 02, 10...)
                        numeroPedidoSequencial = nextNumber.toString().padStart(2, '0');
                        
                        // Adicionar o número sequencial aos dados do formulário
                        formData.numeroPedido = numeroPedidoSequencial;
                        
                        // Criar o documento do pedido
                        const newOrderRef = window.db.collection('orders').doc();
                        transaction.set(newOrderRef, formData);
                        
                        // Atualizar o contador
                        transaction.set(counterRef, { lastNumber: nextNumber }, { merge: true });
                        
                        pedidoId = numeroPedidoSequencial; // Usaremos o número sequencial para o cliente
                    });
                    
                    console.log('Pedido salvo com sucesso! Número:', numeroPedidoSequencial);
                } catch (error) {
                    console.error('Erro ao salvar pedido sequencial:', error);
                    // Fallback para ID do Firebase se a transação falhar
                    const docRef = await window.db.collection('orders').add(formData);
                    pedidoId = docRef.id;
                }
            } else {
                alert('Erro: Banco de dados não disponível.');
                return;
            }
            
            // Limpar carrinho
            localStorage.removeItem('cart');
            updateCartCount();
            
            // Buscar número do WhatsApp das configurações
            let whatsappNumber = '';
            try {
                const contactDoc = await window.db.collection('settings').doc('contact').get();
                if (contactDoc.exists) {
                    whatsappNumber = contactDoc.data().phone || '';
                }
            } catch (error) {
                console.error('Erro ao buscar WhatsApp:', error);
            }
            
            // Remover caracteres não numéricos do WhatsApp
            whatsappNumber = whatsappNumber.replace(/\D/g, '');
            
            // Redirecionar para Mercado Pago ou mostrar mensagem de comprovante
            const paymentSettings = JSON.parse(localStorage.getItem('paymentSettings'));
            
            if (paymentSettings && paymentSettings.publicKey) {
                alert(`✅ Pedido #${pedidoId} criado com sucesso!\n\nVocê será redirecionado para o pagamento.`);
                
                if (whatsappNumber) {
                    const mensagem = encodeURIComponent(
                        `Olá! Acabei de fazer um pedido.\n\n` +
                        `*Número do Pedido:* ${pedidoId}\n` +
                        `*Nome:* ${formData.nome}\n` +
                        `*Total:* R$ ${totalComFrete.toFixed(2).replace('.', ',')}\n\n` +
                        `Vou realizar o pagamento e enviar o comprovante.`
                    );
                    window.open(`https://wa.me/${whatsappNumber}?text=${mensagem}`, '_blank');
                }
                
                window.location.href = 'https://www.mercadopago.com.br';
            } else {
                alert(`✅ Pedido #${pedidoId} criado com sucesso!\n\nClique em OK para enviar os detalhes via WhatsApp.`);
                
                if (whatsappNumber) {
                    const mensagem = encodeURIComponent(
                        `Olá! Gostaria de finalizar meu pedido.\n\n` +
                        `*Número do Pedido:* ${pedidoId}\n` +
                        `*Nome:* ${formData.nome}\n` +
                        `*Total:* R$ ${totalComFrete.toFixed(2).replace('.', ',')}\n\n` +
                        `Como posso realizar o pagamento?`
                    );
                    window.open(`https://wa.me/${whatsappNumber}?text=${mensagem}`, '_blank');
                }
                
                setTimeout(() => { window.location.href = 'index.html'; }, 2000);
            }
        });
    }
});

function loadOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    const subtotalAmountEl = document.getElementById('subtotal-amount');
    const totalAmountEl = document.getElementById('total-amount');
    
    if (!orderItemsContainer || !totalAmountEl) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p>Seu carrinho está vazio</p>';
        if (subtotalAmountEl) subtotalAmountEl.textContent = 'R$ 0,00';
        totalAmountEl.textContent = 'R$ 0,00';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        
        html += `
            <div class="order-item">
                <div>
                    <strong>${item.nome}</strong><br>
                    Quantidade: ${item.quantidade}
                </div>
                <div>R$ ${subtotal.toFixed(2).replace('.', ',')}</div>
            </div>
        `;
    });
    
    orderItemsContainer.innerHTML = html;
    if (subtotalAmountEl) subtotalAmountEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    updateTotalWithFrete(total);
}

function updateTotalWithFrete(subtotal) {
    const totalAmountEl = document.getElementById('total-amount');
    const total = subtotal + freteAtual;
    if (totalAmountEl) {
        totalAmountEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
}

function setupFreteCalculation() {
    const cepInput = document.getElementById('cep');
    const estadoSelect = document.getElementById('estado');
    
    if (cepInput) {
        cepInput.addEventListener('blur', async function() {
            const cep = this.value.replace(/\D/g, '');
            if (cep.length === 8) {
                await buscarCEP(cep);
            }
        });
    }
    
    if (estadoSelect) {
        estadoSelect.addEventListener('change', async function() {
            await calcularFrete(this.value);
        });
    }
}

async function buscarCEP(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        
        if (!data.erro) {
            document.getElementById('endereco').value = data.logradouro || '';
            document.getElementById('bairro').value = data.bairro || '';
            document.getElementById('cidade').value = data.localidade || '';
            document.getElementById('estado').value = data.uf || '';
            
            if (data.uf) {
                await calcularFrete(data.uf);
            }
        }
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
    }
}

async function calcularFrete(estado) {
    if (!estado || !window.db) return;
    
    try {
        const freteDoc = await window.db.collection('frete').doc(estado).get();
        
        if (freteDoc.exists) {
            const freteData = freteDoc.data();
            freteAtual = parseFloat(freteData.valor);
            
            const freteInfo = document.getElementById('frete-info');
            const freteAmount = document.getElementById('frete-amount');
            
            if (freteInfo && freteAmount) {
                freteInfo.style.display = 'block';
                freteAmount.textContent = `R$ ${freteAtual.toFixed(2).replace('.', ',')}`;
                
                if (freteData.prazo) {
                    freteAmount.textContent += ` (${freteData.prazo} dias)`;
                }
            }
            
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const subtotal = calculateTotal(cart);
            updateTotalWithFrete(subtotal);
        } else {
            freteAtual = 0;
            const freteInfo = document.getElementById('frete-info');
            if (freteInfo) freteInfo.style.display = 'none';
            
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const subtotal = calculateTotal(cart);
            updateTotalWithFrete(subtotal);
        }
    } catch (error) {
        console.error('Erro ao calcular frete:', error);
    }
}

function calculateTotal(cart) {
    return cart.reduce((total, item) => total + (item.preco * item.quantidade), 0);
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (!cartCount) return;
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalCount = 0;
    cart.forEach(item => { totalCount += item.quantidade || 1; });
    cartCount.textContent = totalCount;
}
