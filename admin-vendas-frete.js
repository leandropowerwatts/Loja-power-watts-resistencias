// Funções de Vendas e Frete para o Painel Administrativo
console.log("Admin Vendas e Frete carregado!");

let currentSalesFilter = 'todas';

// ============= VENDAS =============

async function renderAdminSales(filter = 'todas') {
    try {
        if (!window.db) return;
        currentSalesFilter = filter;
        let query = window.db.collection('orders');
        
        if (filter !== 'todas') {
            query = query.where('status', '==', filter);
        }
        
        const snapshot = await query.get();
        const list = document.getElementById('admin-sales-list');
        
        if (!list) return;
        
        if (snapshot.empty) {
            list.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Nenhuma venda encontrada.</p>';
            return;
        }
        
        const sales = [];
        snapshot.forEach(doc => {
            sales.push({ id: doc.id, data: doc.data() });
        });
        
        // Ordenar por data (mais recente primeiro)
        sales.sort((a, b) => {
            const dateA = a.data.data ? new Date(a.data.data).getTime() : 0;
            const dateB = b.data.data ? new Date(b.data.data).getTime() : 0;
            return dateB - dateA;
        });
        
        list.innerHTML = '';
        
        sales.forEach(saleObj => {
            const saleId = saleObj.id;
            const sale = saleObj.data;
            
            // Tratar data ISO ou Timestamp do Firebase
            let dataFormatada = 'N/A';
            if (sale.data) {
                const d = new Date(sale.data);
                dataFormatada = isNaN(d.getTime()) ? 'N/A' : d.toLocaleDateString('pt-BR');
            }
            
            const statusClass = sale.status || 'pendente';
            const statusText = statusClass === 'confirmada' ? 'Confirmada' : 'Pendente';
            
            const saleItem = document.createElement('div');
            saleItem.className = 'sale-item';
            saleItem.innerHTML = `
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
                        <span style="background: var(--primary); color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">
                            #${sale.numeroPedido || 'N/A'}
                        </span>
                        <strong>${sale.nome || 'Cliente não informado'}</strong>
                    </div>
                    <small style="color: #666;">
                        ${sale.email || ''} | ${sale.telefone || ''}<br>
                        Data: ${dataFormatada} | Total: R$ ${(sale.total || 0).toFixed(2).replace('.', ',')}
                        ${sale.frete ? ` (Frete: R$ ${sale.frete.toFixed(2).replace('.', ',')})` : ''}
                    </small>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span class="sale-status ${statusClass}">${statusText}</span>
                    <button class="btn-view" onclick="viewSaleDetails('${saleId}')">
                        <i class="fas fa-eye"></i> Ver
                    </button>
                    ${statusClass === 'pendente' ? 
                        `<button class="btn-confirm" onclick="confirmSale('${saleId}')">
                            <i class="fas fa-check"></i> Confirmar
                        </button>` : ''}
                </div>
            `;
            list.appendChild(saleItem);
        });
    } catch (e) {
        console.error("Erro ao carregar vendas:", e);
    }
}

function filterSales(status) {
    renderAdminSales(status);
}

async function viewSaleDetails(saleId) {
    try {
        const doc = await window.db.collection('orders').doc(saleId).get();
        if (!doc.exists) return;
        
        const sale = doc.data();
        let dataFormatada = 'N/A';
        const numPedido = sale.numeroPedido ? `#${sale.numeroPedido}` : 'N/A';
        if (sale.data) {
            const d = new Date(sale.data);
            dataFormatada = isNaN(d.getTime()) ? 'N/A' : d.toLocaleString('pt-BR');
        }
        
        let itensHtml = '';
        if (sale.itens && sale.itens.length > 0) {
            sale.itens.forEach(item => {
                const subtotal = item.preco * item.quantidade;
                itensHtml += `
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd;">${item.nome}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${item.quantidade}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">R$ ${item.preco.toFixed(2).replace('.', ',')}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">R$ ${subtotal.toFixed(2).replace('.', ',')}</td>
                    </tr>
                `;
            });
        }
        
        const content = `
            <div style="line-height: 1.6;">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #eee; padding-bottom: 10px; margin-bottom: 15px;">
                    <h3 style="margin: 0; color: var(--primary);">Pedido ${numPedido}</h3>
                    <span class="sale-status ${sale.status || 'pendente'}">${sale.status === 'confirmada' ? 'Confirmada' : 'Pendente'}</span>
                </div>
                <h4>Cliente: ${sale.nome || 'N/A'}</h4>
                <p><strong>Telefone:</strong> ${sale.telefone || 'N/A'} | <strong>CPF:</strong> ${sale.cpf || 'N/A'}</p>
                <p><strong>Endereço:</strong> ${sale.endereco || 'N/A'}, ${sale.numero || ''} - ${sale.bairro || ''}</p>
                <p><strong>Cidade/UF:</strong> ${sale.cidade || ''} - ${sale.estado || ''} | <strong>CEP:</strong> ${sale.cep || ''}</p>
                
                <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
                    <thead>
                        <tr style="background: #eee;">
                            <th style="padding: 8px; border: 1px solid #ddd;">Produto</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">Qtd</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">Preço</th>
                            <th style="padding: 8px; border: 1px solid #ddd;">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>${itensHtml}</tbody>
                </table>
                
                <div style="background: #f9f9f9; padding: 10px; border-radius: 5px;">
                    <p><strong>Subtotal:</strong> R$ ${(sale.subtotal || 0).toFixed(2).replace('.', ',')}</p>
                    <p><strong>Frete:</strong> R$ ${(sale.frete || 0).toFixed(2).replace('.', ',')}</p>
                    <p style="font-size: 1.2em; color: var(--primary);"><strong>Total Geral:</strong> R$ ${(sale.total || 0).toFixed(2).replace('.', ',')}</p>
                </div>
                <p style="margin-top: 10px;"><small>Data do Pedido: ${dataFormatada}</small></p>
            </div>
        `;
        
        document.getElementById('saleDetailContent').innerHTML = content;
        document.getElementById('saleDetailModal').style.display = 'block';
    } catch (e) { console.error(e); }
}

async function confirmSale(saleId) {
    if (!confirm('Confirmar esta venda?')) return;
    try {
        await window.db.collection('orders').doc(saleId).update({
            status: 'confirmada',
            dataConfirmacao: new Date().toISOString()
        });
        alert('Venda confirmada!');
        renderAdminSales(currentSalesFilter);
    } catch (e) { alert(e.message); }
}

// ============= FRETE =============

async function renderAdminFrete() {
    try {
        if (!window.db) return;
        const snapshot = await window.db.collection('frete').orderBy('estado').get();
        const list = document.getElementById('admin-frete-list');
        if (!list) return;
        
        list.innerHTML = '';
        snapshot.forEach(doc => {
            const frete = doc.data();
            const item = document.createElement('div');
            item.className = 'frete-item';
            item.innerHTML = `
                <div>
                    <strong>${frete.estado}</strong><br>
                    <small>R$ ${frete.valor.toFixed(2).replace('.', ',')} | Prazo: ${frete.prazo || '--'} dias</small>
                </div>
                <div class="action-btns">
                    <i class="fas fa-edit btn-edit" onclick="editFrete('${doc.id}')"></i>
                    <i class="fas fa-trash btn-delete" onclick="deleteFrete('${doc.id}')"></i>
                </div>
            `;
            list.appendChild(item);
        });
    } catch (e) { console.error(e); }
}

function openFreteModal() {
    document.getElementById('freteModalTitle').textContent = 'Adicionar Frete';
    document.getElementById('freteForm').reset();
    document.getElementById('freteId').value = '';
    document.getElementById('freteModal').style.display = 'block';
}

async function editFrete(id) {
    try {
        const doc = await window.db.collection('frete').doc(id).get();
        if (doc.exists) {
            const f = doc.data();
            document.getElementById('freteModalTitle').textContent = 'Editar Frete';
            document.getElementById('freteId').value = id;
            document.getElementById('freteEstado').value = f.estado;
            document.getElementById('freteValor').value = f.valor;
            document.getElementById('fretePrazo').value = f.prazo || '';
            document.getElementById('freteModal').style.display = 'block';
        }
    } catch (e) { console.error(e); }
}

async function deleteFrete(id) {
    if (!confirm('Excluir este frete?')) return;
    try {
        await window.db.collection('frete').doc(id).delete();
        renderAdminFrete();
    } catch (e) { alert(e.message); }
}

document.addEventListener('DOMContentLoaded', () => {
    const checkDB = setInterval(() => {
        if (window.db) {
            clearInterval(checkDB);
            initVendasFrete();
        }
    }, 200);
});

async function initVendasFrete() {
    renderAdminSales();
    renderAdminFrete();
    
    const freteForm = document.getElementById('freteForm');
    if (freteForm) {
        freteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const estado = document.getElementById('freteEstado').value;
            const freteData = {
                estado: estado,
                valor: parseFloat(document.getElementById('freteValor').value),
                prazo: parseInt(document.getElementById('fretePrazo').value) || null,
                updatedAt: new Date().toISOString()
            };
            try {
                await window.db.collection('frete').doc(estado).set(freteData);
                document.getElementById('freteModal').style.display = 'none';
                renderAdminFrete();
                alert('Frete salvo!');
            } catch (error) { alert(error.message); }
        });
    }
}
