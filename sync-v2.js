// Sincronização Global da Loja com Firebase Firestore

document.addEventListener('DOMContentLoaded', async () => {
    if (!window.db) {
        console.warn("Firebase não inicializado. Usando dados locais.");
        syncStoreSettings(JSON.parse(localStorage.getItem('storeSettings')));
        syncContactSettings(JSON.parse(localStorage.getItem('contactSettings')));
        return;
    }

    // Buscar configurações do Firebase
    try {
        const storeDoc = await db.collection('settings').doc('store').get();
        if (storeDoc.exists) {
            const settings = storeDoc.data();
            syncStoreSettings(settings);
            localStorage.setItem('storeSettings', JSON.stringify(settings));
        }

        const contactDoc = await db.collection('settings').doc('contact').get();
        if (contactDoc.exists) {
            const contact = contactDoc.data();
            syncContactSettings(contact);
            localStorage.setItem('contactSettings', JSON.stringify(contact));
        }
        
        const paymentDoc = await db.collection('settings').doc('payment').get();
        if (paymentDoc.exists) {
            localStorage.setItem('paymentSettings', JSON.stringify(paymentDoc.data()));
        }
    } catch (error) {
        console.error("Erro ao sincronizar com Firebase:", error);
    }
});

function syncStoreSettings(settings) {
    if (!settings) return;

    // Atualizar Cores
    const styleTag = document.getElementById('dynamic-store-styles') || document.createElement('style');
    styleTag.id = 'dynamic-store-styles';
    styleTag.innerHTML = `
        :root {
            --primary: ${settings.colorPrimary} !important;
            --secondary: ${settings.colorSecondary} !important;
        }
    `;
    if (!document.getElementById('dynamic-store-styles')) {
        document.head.appendChild(styleTag);
    }

    // Atualizar Nome da Loja (Logo)
    const logos = document.querySelectorAll('.logo a');
    logos.forEach(logo => {
        const nameParts = settings.name.split(' ');
        if (nameParts.length > 1) {
            const firstPart = nameParts[0];
            const restPart = nameParts.slice(1).join(' ');
            logo.innerHTML = `${firstPart} <span>${restPart}</span>`;
        } else {
            logo.innerHTML = settings.name;
        }
    });

    // Atualizar Hero Section
    const heroH1 = document.querySelector('.hero h1');
    const heroP = document.querySelector('.hero p');
    if (heroH1) heroH1.textContent = settings.heroText;
    if (heroP) heroP.textContent = settings.heroSubtext;

    // Atualizar Título da Aba
    if (document.title.includes('Power Watts')) {
        document.title = document.title.replace('Power Watts', settings.name);
    }
}

function syncContactSettings(contact) {
    if (!contact) return;

    const footerAbout = document.querySelector('.footer-col p');
    if (footerAbout) footerAbout.textContent = contact.aboutFooter;

    const footerPhone = document.querySelector('.footer-col i.fa-phone')?.parentElement;
    if (footerPhone) footerPhone.innerHTML = `<i class="fas fa-phone"></i> ${contact.phone}`;

    const footerEmail = document.querySelector('.footer-col i.fa-envelope')?.parentElement;
    if (footerEmail) footerEmail.innerHTML = `<i class="fas fa-envelope"></i> ${contact.email}`;

    const footerAddress = document.querySelector('.footer-col i.fa-map-marker-alt')?.parentElement;
    if (footerAddress) footerAddress.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${contact.address}`;
}
