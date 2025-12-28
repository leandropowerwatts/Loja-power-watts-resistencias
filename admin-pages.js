// Gerenciamento das páginas Sobre e Contato
console.log("Admin Pages carregado com sucesso!");

// ==================== PÁGINA SOBRE ====================

// Carregar dados da página Sobre
async function loadAboutPage() {
    try {
        const doc = await db.collection('pages').doc('about').get();
        if (doc.exists) {
            const data = doc.data();
            
            // Hero Section
            document.getElementById('aboutHeroTitle').value = data.heroTitle || '';
            document.getElementById('aboutHeroSubtitle').value = data.heroSubtitle || '';
            
            // História
            document.getElementById('aboutHistoryP1').value = data.historyP1 || '';
            document.getElementById('aboutHistoryP2').value = data.historyP2 || '';
            
            // Missão
            document.getElementById('aboutMission').value = data.mission || '';
            
            // Valores
            document.getElementById('aboutValue1Title').value = data.value1Title || '';
            document.getElementById('aboutValue1Icon').value = data.value1Icon || '';
            document.getElementById('aboutValue1Desc').value = data.value1Desc || '';
            
            document.getElementById('aboutValue2Title').value = data.value2Title || '';
            document.getElementById('aboutValue2Icon').value = data.value2Icon || '';
            document.getElementById('aboutValue2Desc').value = data.value2Desc || '';
            
            document.getElementById('aboutValue3Title').value = data.value3Title || '';
            document.getElementById('aboutValue3Icon').value = data.value3Icon || '';
            document.getElementById('aboutValue3Desc').value = data.value3Desc || '';
            
            // Infraestrutura
            document.getElementById('aboutInfraP1').value = data.infraP1 || '';
            document.getElementById('aboutInfraP2').value = data.infraP2 || '';
            
            // Certificações
            document.getElementById('aboutCert1Title').value = data.cert1Title || '';
            document.getElementById('aboutCert1Icon').value = data.cert1Icon || '';
            document.getElementById('aboutCert1Desc').value = data.cert1Desc || '';
            
            document.getElementById('aboutCert2Title').value = data.cert2Title || '';
            document.getElementById('aboutCert2Icon').value = data.cert2Icon || '';
            document.getElementById('aboutCert2Desc').value = data.cert2Desc || '';
            
            document.getElementById('aboutCert3Title').value = data.cert3Title || '';
            document.getElementById('aboutCert3Icon').value = data.cert3Icon || '';
            document.getElementById('aboutCert3Desc').value = data.cert3Desc || '';
            
            console.log("Dados da página Sobre carregados com sucesso!");
        } else {
            console.log("Documento 'about' não existe, usando valores padrão.");
        }
    } catch (e) {
        console.error("Erro ao carregar página Sobre:", e);
    }
}

// Salvar dados da página Sobre
async function saveAboutPage(e) {
    e.preventDefault();
    console.log("Salvando página Sobre...");
    
    const aboutData = {
        // Hero Section
        heroTitle: document.getElementById('aboutHeroTitle').value,
        heroSubtitle: document.getElementById('aboutHeroSubtitle').value,
        
        // História
        historyP1: document.getElementById('aboutHistoryP1').value,
        historyP2: document.getElementById('aboutHistoryP2').value,
        
        // Missão
        mission: document.getElementById('aboutMission').value,
        
        // Valores
        value1Title: document.getElementById('aboutValue1Title').value,
        value1Icon: document.getElementById('aboutValue1Icon').value,
        value1Desc: document.getElementById('aboutValue1Desc').value,
        
        value2Title: document.getElementById('aboutValue2Title').value,
        value2Icon: document.getElementById('aboutValue2Icon').value,
        value2Desc: document.getElementById('aboutValue2Desc').value,
        
        value3Title: document.getElementById('aboutValue3Title').value,
        value3Icon: document.getElementById('aboutValue3Icon').value,
        value3Desc: document.getElementById('aboutValue3Desc').value,
        
        // Infraestrutura
        infraP1: document.getElementById('aboutInfraP1').value,
        infraP2: document.getElementById('aboutInfraP2').value,
        
        // Certificações
        cert1Title: document.getElementById('aboutCert1Title').value,
        cert1Icon: document.getElementById('aboutCert1Icon').value,
        cert1Desc: document.getElementById('aboutCert1Desc').value,
        
        cert2Title: document.getElementById('aboutCert2Title').value,
        cert2Icon: document.getElementById('aboutCert2Icon').value,
        cert2Desc: document.getElementById('aboutCert2Desc').value,
        
        cert3Title: document.getElementById('aboutCert3Title').value,
        cert3Icon: document.getElementById('aboutCert3Icon').value,
        cert3Desc: document.getElementById('aboutCert3Desc').value,
        
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    try {
        await db.collection('pages').doc('about').set(aboutData);
        alert('✅ Página Sobre salva com sucesso no Firebase!');
        console.log("Página Sobre salva:", aboutData);
    } catch (error) {
        console.error("Erro ao salvar página Sobre:", error);
        alert('❌ Erro ao salvar: ' + error.message);
    }
}

// ==================== PÁGINA CONTATO ====================

// Carregar dados da página Contato
async function loadContactPage() {
    try {
        const doc = await db.collection('pages').doc('contact').get();
        if (doc.exists) {
            const data = doc.data();
            
            // Hero Section
            document.getElementById('contactHeroTitle').value = data.heroTitle || '';
            document.getElementById('contactHeroSubtitle').value = data.heroSubtitle || '';
            
            // Endereço
            document.getElementById('contactAddressLine1').value = data.addressLine1 || '';
            document.getElementById('contactAddressLine2').value = data.addressLine2 || '';
            document.getElementById('contactAddressLine3').value = data.addressLine3 || '';
            document.getElementById('contactAddressLine4').value = data.addressLine4 || '';
            
            // Telefones
            document.getElementById('contactPhoneSales').value = data.phoneSales || '';
            document.getElementById('contactPhoneSupport').value = data.phoneSupport || '';
            document.getElementById('contactPhoneCommercial').value = data.phoneCommercial || '';
            
            // E-mails
            document.getElementById('contactEmailGeneral').value = data.emailGeneral || '';
            document.getElementById('contactEmailSales').value = data.emailSales || '';
            document.getElementById('contactEmailSupport').value = data.emailSupport || '';
            
            // Horários
            document.getElementById('contactHoursWeekday').value = data.hoursWeekday || '';
            document.getElementById('contactHoursSaturday').value = data.hoursSaturday || '';
            document.getElementById('contactHoursSunday').value = data.hoursSunday || '';
            
            // Mapa
            document.getElementById('contactMapUrl').value = data.mapUrl || '';
            
            console.log("Dados da página Contato carregados com sucesso!");
        } else {
            console.log("Documento 'contact' não existe, usando valores padrão.");
        }
    } catch (e) {
        console.error("Erro ao carregar página Contato:", e);
    }
}

// Salvar dados da página Contato
async function saveContactPage(e) {
    e.preventDefault();
    console.log("Salvando página Contato...");
    
    const contactData = {
        // Hero Section
        heroTitle: document.getElementById('contactHeroTitle').value,
        heroSubtitle: document.getElementById('contactHeroSubtitle').value,
        
        // Endereço
        addressLine1: document.getElementById('contactAddressLine1').value,
        addressLine2: document.getElementById('contactAddressLine2').value,
        addressLine3: document.getElementById('contactAddressLine3').value,
        addressLine4: document.getElementById('contactAddressLine4').value,
        
        // Telefones
        phoneSales: document.getElementById('contactPhoneSales').value,
        phoneSupport: document.getElementById('contactPhoneSupport').value,
        phoneCommercial: document.getElementById('contactPhoneCommercial').value,
        
        // E-mails
        emailGeneral: document.getElementById('contactEmailGeneral').value,
        emailSales: document.getElementById('contactEmailSales').value,
        emailSupport: document.getElementById('contactEmailSupport').value,
        
        // Horários
        hoursWeekday: document.getElementById('contactHoursWeekday').value,
        hoursSaturday: document.getElementById('contactHoursSaturday').value,
        hoursSunday: document.getElementById('contactHoursSunday').value,
        
        // Mapa
        mapUrl: document.getElementById('contactMapUrl').value,
        
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    
    try {
        await db.collection('pages').doc('contact').set(contactData);
        alert('✅ Página Contato salva com sucesso no Firebase!');
        console.log("Página Contato salva:", contactData);
    } catch (error) {
        console.error("Erro ao salvar página Contato:", error);
        alert('❌ Erro ao salvar: ' + error.message);
    }
}

// ==================== INICIALIZAÇÃO ====================

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Inicializando gerenciamento de páginas...");
    
    // Verificar se o Firebase está pronto
    if (!window.db) {
        console.error("ERRO: Firebase não encontrado!");
        return;
    }
    
    try {
        // Carregar dados das páginas
        await loadAboutPage();
        await loadContactPage();
        
        // Adicionar event listeners aos formulários
        const aboutForm = document.getElementById('aboutPageForm');
        if (aboutForm) {
            aboutForm.addEventListener('submit', saveAboutPage);
        }
        
        const contactForm = document.getElementById('contactPageForm');
        if (contactForm) {
            contactForm.addEventListener('submit', saveContactPage);
        }
        
        console.log("Gerenciamento de páginas inicializado com sucesso!");
    } catch (e) {
        console.error("Erro na inicialização:", e);
    }
});
