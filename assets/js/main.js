// main.js - Renderizado y lógica de interfaz
let isAdminMode = false;

function setupModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const closeSpan = document.querySelector('.modal-close');
    
    window.openModalImage = (src) => {
        modal.style.display = 'flex';
        modalImg.src = src;
    };
    
    closeSpan.onclick = () => modal.style.display = 'none';
    modal.onclick = (e) => { if(e.target === modal) modal.style.display = 'none'; };
}

function escapeHtml(str) {
    if(!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if(m === '&') return '&amp;';
        if(m === '<') return '&lt;';
        if(m === '>') return '&gt;';
        return m;
    });
}

function renderAccounts(isAdmin = false) {
    const container = document.getElementById('accountsContainer');
    if(!container) return;
    
    if(!window.accounts || window.accounts.length === 0) {
        container.innerHTML = `<div style="grid-column:1/-1; text-align:center;padding:60px;">No hay cuentas publicadas aún.</div>`;
        return;
    }
    
    container.innerHTML = window.accounts.map((acc, idx) => {
        const imagesHtml = (acc.images || []).map(img => `
            <div class="image-item" onclick="openModalImage('${escapeHtml(img.src)}')">
                <img src="${escapeHtml(img.src)}" onerror="this.src='assets/images/placeholder.jpg'">
                ${img.caption ? `<div class="image-caption">${escapeHtml(img.caption)}</div>` : ''}
            </div>
        `).join('');
        
        const adminButtons = isAdmin ? `
            <button class="btn-icon" onclick="window.addPhotoToAccountUI(${idx})"><i class="fas fa-plus-circle"></i> + Foto</button>
            <button class="btn-icon" onclick="window.deleteAccountUI(${idx})"><i class="fas fa-trash-alt"></i> Eliminar</button>
        ` : `<span style="font-size:0.7rem; color:#6c758f;"><i class="fas fa-lock"></i> Solo vista</span>`;
        
        return `
            <div class="account-card">
                <div class="card-header">
                    <div class="account-name">${escapeHtml(acc.name)}</div>
                    <div class="price-badge">${acc.price} SALVOS</div>
                </div>
                <div class="img-gallery">${imagesHtml}</div>
                <div class="account-actions" style="justify-content: space-between;">${adminButtons}</div>
                <div style="padding:0 16px 16px 16px; font-size:0.7rem; color:#a5b1ce;">📝 ${escapeHtml(acc.description || '')}</div>
            </div>
        `;
    }).join('');
}

// Funciones UI para admin
window.deleteAccountUI = function(index) {
    if(confirm("¿Eliminar esta cuenta para siempre?")) {
        deleteAccountByIndex(index);
        renderAccounts(isAdminMode);
        if(typeof renderAdminPanel === 'function') renderAdminPanel();
    }
};

window.addPhotoToAccountUI = async function(accountIndex) {
    let url = prompt("📸 URL de la imagen (o escribe 'archivo' para subir desde tu dispositivo):");
    if(!url) return;
    let caption = prompt("Descripción de la foto:", "Nueva captura");
    
    if(url.toLowerCase() === 'archivo') {
        alert("Usa el botón 'Subir imagen' en el panel de administrador para subir archivos.");
        return;
    }
    
    if(addPhotoToAccount(accountIndex, url, caption)) {
        renderAccounts(isAdminMode);
        alert("✅ Foto agregada correctamente.");
    } else {
        alert("Error al agregar foto.");
    }
};

// Sistema de roles
function setupRoleSystem() {
    const toggleBtn = document.getElementById('toggleRoleBtn');
    const roleDisplay = document.getElementById('roleDisplay');
    
    let currentRole = localStorage.getItem('bs_role') || 'user';
    
    function updateRoleUI() {
        if(currentRole === 'admin') {
            roleDisplay.innerHTML = `<i class="fas fa-crown"></i> Modo: ADMINISTRADOR 🔐`;
            roleDisplay.className = "role-badge admin";
            isAdminMode = true;
        } else {
            roleDisplay.innerHTML = `<i class="fas fa-eye"></i> Modo: VISITANTE (solo lectura)`;
            roleDisplay.className = "role-badge user";
            isAdminMode = false;
        }
        renderAccounts(isAdminMode);
        if(typeof renderAdminPanel === 'function') renderAdminPanel();
    }
    
    toggleBtn.onclick = () => {
        if(currentRole === 'user') {
            const pass = prompt("🔐 Contraseña de administrador:");
            if(pass === "adminBS2026") {
                currentRole = 'admin';
                localStorage.setItem('bs_role', 'admin');
                updateRoleUI();
            } else {
                alert("Contraseña incorrecta");
            }
        } else {
            currentRole = 'user';
            localStorage.setItem('bs_role', 'user');
            updateRoleUI();
        }
    };
    
    updateRoleUI();
}