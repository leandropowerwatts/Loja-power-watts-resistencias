// Carregamento dinâmico da página Sobre
console.log("Sobre Dynamic carregado!");

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Carregando dados da página Sobre do Firebase...");
    
    if (!window.db) {
        console.error("Firebase não encontrado!");
        return;
    }
    
    try {
        const doc = await db.collection('pages').doc('about').get();
        
        if (doc.exists) {
            const data = doc.data();
            console.log("Dados da página Sobre encontrados:", data);
            
            // Hero Section
            const heroTitle = document.querySelector('.about-hero h1');
            const heroSubtitle = document.querySelector('.about-hero .subtitle');
            if (heroTitle && data.heroTitle) heroTitle.textContent = data.heroTitle;
            if (heroSubtitle && data.heroSubtitle) heroSubtitle.textContent = data.heroSubtitle;
            
            // História
            const historySection = document.querySelector('.about-section:nth-of-type(1)');
            if (historySection) {
                const paragraphs = historySection.querySelectorAll('p');
                if (paragraphs[0] && data.historyP1) paragraphs[0].textContent = data.historyP1;
                if (paragraphs[1] && data.historyP2) paragraphs[1].textContent = data.historyP2;
            }
            
            // Missão
            const missionSection = document.querySelector('.about-section:nth-of-type(2)');
            if (missionSection) {
                const paragraph = missionSection.querySelector('p');
                if (paragraph && data.mission) paragraph.textContent = data.mission;
            }
            
            // Valores
            const valueCards = document.querySelectorAll('.value-card');
            if (valueCards.length >= 3) {
                // Valor 1
                if (data.value1Icon) {
                    const icon1 = valueCards[0].querySelector('i');
                    if (icon1) icon1.className = `fas ${data.value1Icon}`;
                }
                if (data.value1Title) {
                    const title1 = valueCards[0].querySelector('h3');
                    if (title1) title1.textContent = data.value1Title;
                }
                if (data.value1Desc) {
                    const desc1 = valueCards[0].querySelector('p');
                    if (desc1) desc1.textContent = data.value1Desc;
                }
                
                // Valor 2
                if (data.value2Icon) {
                    const icon2 = valueCards[1].querySelector('i');
                    if (icon2) icon2.className = `fas ${data.value2Icon}`;
                }
                if (data.value2Title) {
                    const title2 = valueCards[1].querySelector('h3');
                    if (title2) title2.textContent = data.value2Title;
                }
                if (data.value2Desc) {
                    const desc2 = valueCards[1].querySelector('p');
                    if (desc2) desc2.textContent = data.value2Desc;
                }
                
                // Valor 3
                if (data.value3Icon) {
                    const icon3 = valueCards[2].querySelector('i');
                    if (icon3) icon3.className = `fas ${data.value3Icon}`;
                }
                if (data.value3Title) {
                    const title3 = valueCards[2].querySelector('h3');
                    if (title3) title3.textContent = data.value3Title;
                }
                if (data.value3Desc) {
                    const desc3 = valueCards[2].querySelector('p');
                    if (desc3) desc3.textContent = data.value3Desc;
                }
            }
            
            // Infraestrutura
            const infraSection = document.querySelector('.about-section:nth-of-type(4)');
            if (infraSection) {
                const paragraphs = infraSection.querySelectorAll('p');
                if (paragraphs[0] && data.infraP1) paragraphs[0].textContent = data.infraP1;
                if (paragraphs[1] && data.infraP2) paragraphs[1].textContent = data.infraP2;
            }
            
            // Certificações
            const certCards = document.querySelectorAll('.certification-card');
            if (certCards.length >= 3) {
                // Certificação 1
                if (data.cert1Icon) {
                    const icon1 = certCards[0].querySelector('i');
                    if (icon1) icon1.className = `fas ${data.cert1Icon}`;
                }
                if (data.cert1Title) {
                    const title1 = certCards[0].querySelector('h3');
                    if (title1) title1.textContent = data.cert1Title;
                }
                if (data.cert1Desc) {
                    const desc1 = certCards[0].querySelector('p');
                    if (desc1) desc1.textContent = data.cert1Desc;
                }
                
                // Certificação 2
                if (data.cert2Icon) {
                    const icon2 = certCards[1].querySelector('i');
                    if (icon2) icon2.className = `fas ${data.cert2Icon}`;
                }
                if (data.cert2Title) {
                    const title2 = certCards[1].querySelector('h3');
                    if (title2) title2.textContent = data.cert2Title;
                }
                if (data.cert2Desc) {
                    const desc2 = certCards[1].querySelector('p');
                    if (desc2) desc2.textContent = data.cert2Desc;
                }
                
                // Certificação 3
                if (data.cert3Icon) {
                    const icon3 = certCards[2].querySelector('i');
                    if (icon3) icon3.className = `fas ${data.cert3Icon}`;
                }
                if (data.cert3Title) {
                    const title3 = certCards[2].querySelector('h3');
                    if (title3) title3.textContent = data.cert3Title;
                }
                if (data.cert3Desc) {
                    const desc3 = certCards[2].querySelector('p');
                    if (desc3) desc3.textContent = data.cert3Desc;
                }
            }
            
            console.log("✅ Página Sobre atualizada com sucesso!");
        } else {
            console.log("ℹ️ Nenhum dado personalizado encontrado, usando conteúdo padrão.");
        }
    } catch (error) {
        console.error("❌ Erro ao carregar página Sobre:", error);
    }
});
