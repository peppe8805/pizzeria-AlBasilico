/* script.js */

const ctaHeader = document.getElementById('cta-header');
const phoneNumber = '393517886826'; 

function updateLinks() {
    const isMobile = window.innerWidth < 768;
    
    // Configurazione SOLO CHIAMATA (WhatsApp rimosso finché non lo attivano)
    
    if (!isMobile) {
        // Su PC: Mostra il numero per esteso
        ctaHeader.href = `tel:+${phoneNumber}`;
        ctaHeader.innerHTML = '<i class="fas fa-phone"></i> 351 788 6826';
        // Cambio colore per renderlo più "telefonico" invece che rosso
        ctaHeader.style.backgroundColor = "#4CAF50"; 
    } else {
        // Su Mobile: Chiama direttamente
        ctaHeader.href = `tel:+${phoneNumber}`;
        ctaHeader.textContent = 'CHIAMA ORA';
        ctaHeader.style.backgroundColor = ""; // Reset colore CSS
    }
}

// Esegui al caricamento e al ridimensionamento
window.addEventListener('load', updateLinks);
window.addEventListener('resize', updateLinks);