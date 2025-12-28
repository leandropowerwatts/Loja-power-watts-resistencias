// Carregamento dinâmico da página Contato
console.log("Contato Dynamic carregado!");

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Carregando dados da página Contato do Firebase...");
    
    if (!window.db) {
        console.error("Firebase não encontrado!");
        return;
    }
    
    try {
        const doc = await db.collection('pages').doc('contact').get();
        
        if (doc.exists) {
            const data = doc.data();
            console.log("Dados da página Contato encontrados:", data);
            
            // Hero Section
            const heroTitle = document.querySelector('.contact-hero h1');
            const heroSubtitle = document.querySelector('.contact-hero .subtitle');
            if (heroTitle && data.heroTitle) heroTitle.textContent = data.heroTitle;
            if (heroSubtitle && data.heroSubtitle) heroSubtitle.textContent = data.heroSubtitle;
            
            // Endereço
            const addressCard = document.querySelector('.info-card:nth-of-type(1)');
            if (addressCard) {
                const paragraphs = addressCard.querySelectorAll('p');
                if (paragraphs[0] && data.addressLine1) paragraphs[0].textContent = data.addressLine1;
                if (paragraphs[1] && data.addressLine2) paragraphs[1].textContent = data.addressLine2;
                if (paragraphs[2] && data.addressLine3) paragraphs[2].textContent = data.addressLine3;
                if (paragraphs[3] && data.addressLine4) paragraphs[3].textContent = data.addressLine4;
            }
            
            // Telefones
            const phoneCard = document.querySelector('.info-card:nth-of-type(2)');
            if (phoneCard) {
                const paragraphs = phoneCard.querySelectorAll('p');
                if (paragraphs[0] && data.phoneSales) {
                    paragraphs[0].innerHTML = `<strong>Vendas:</strong> ${data.phoneSales}`;
                }
                if (paragraphs[1] && data.phoneSupport) {
                    paragraphs[1].innerHTML = `<strong>Suporte Técnico:</strong> ${data.phoneSupport}`;
                }
                if (paragraphs[2] && data.phoneCommercial) {
                    paragraphs[2].innerHTML = `<strong>Comercial:</strong> ${data.phoneCommercial}`;
                }
            }
            
            // E-mails
            const emailCard = document.querySelector('.info-card:nth-of-type(3)');
            if (emailCard) {
                const paragraphs = emailCard.querySelectorAll('p');
                if (paragraphs[0] && data.emailGeneral) {
                    paragraphs[0].innerHTML = `<strong>Geral:</strong> ${data.emailGeneral}`;
                }
                if (paragraphs[1] && data.emailSales) {
                    paragraphs[1].innerHTML = `<strong>Vendas:</strong> ${data.emailSales}`;
                }
                if (paragraphs[2] && data.emailSupport) {
                    paragraphs[2].innerHTML = `<strong>Suporte:</strong> ${data.emailSupport}`;
                }
            }
            
            // Horários
            const hoursCard = document.querySelector('.info-card:nth-of-type(4)');
            if (hoursCard) {
                const paragraphs = hoursCard.querySelectorAll('p');
                if (paragraphs[0] && data.hoursWeekday) {
                    paragraphs[0].textContent = `Segunda a Sexta: ${data.hoursWeekday}`;
                }
                if (paragraphs[1] && data.hoursSaturday) {
                    paragraphs[1].textContent = `Sábado: ${data.hoursSaturday}`;
                }
                if (paragraphs[2] && data.hoursSunday) {
                    paragraphs[2].textContent = `Domingo: ${data.hoursSunday}`;
                }
            }
            
            // Mapa do Google
            if (data.mapUrl) {
                const mapIframe = document.querySelector('.map-container iframe');
                if (mapIframe) {
                    mapIframe.src = data.mapUrl;
                }
            }
            
            console.log("✅ Página Contato atualizada com sucesso!");
        } else {
            console.log("ℹ️ Nenhum dado personalizado encontrado, usando conteúdo padrão.");
        }
    } catch (error) {
        console.error("❌ Erro ao carregar página Contato:", error);
    }
});
