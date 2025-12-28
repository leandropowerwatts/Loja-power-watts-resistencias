// Registro do Service Worker e Lógica de Instalação PWA

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registrado!', reg))
            .catch(err => console.error('Erro ao registrar Service Worker', err));
    });
}

let deferredPrompt;
let installPromptShown = false;

window.addEventListener('beforeinstallprompt', (e) => {
    // Impede que o navegador mostre o prompt automático imediatamente
    e.preventDefault();
    // Guarda o evento para ser disparado depois
    deferredPrompt = e;
    
    console.log('PWA pronto para ser instalado');
    
    // Disparar o prompt automaticamente após alguns segundos (apenas uma vez)
    if (!installPromptShown) {
        setTimeout(() => {
            if (deferredPrompt && !installPromptShown) {
                showInstallPromotion();
            }
        }, 3000);
    }
});

function showInstallPromotion() {
    // Marcar que o prompt já foi mostrado
    installPromptShown = true;
    
    const installConfirm = confirm("Deseja instalar o aplicativo da Power Watts para um acesso mais rápido?");
    
    if (installConfirm && deferredPrompt) {
        // Mostrar o prompt de instalação nativo
        deferredPrompt.prompt();
        
        // Aguardar a escolha do usuário
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('Usuário aceitou a instalação');
            } else {
                console.log('Usuário recusou a instalação');
            }
            // Limpar o prompt usado
            deferredPrompt = null;
        });
    } else {
        // Usuário clicou em Cancelar no confirm
        console.log('Usuário cancelou a instalação no confirm');
        deferredPrompt = null;
    }
}

window.addEventListener('appinstalled', (evt) => {
    console.log('Power Watts instalado com sucesso!');
    installPromptShown = true;
    deferredPrompt = null;
});
