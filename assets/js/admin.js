// admin.js - Funciones específicas del panel de administración
let adminAuthenticated = false;

function renderAdminPanel() {
    const adminZone = document.getElementById('adminZone');
    if(!adminZone) return;
    
    if(!isAdminMode) {
        adminZone.innerHTML = '';
        return;
    }
    
    if(!adminAuthenticated) {
        adminZone.innerHTML = `
            <div class="login-overlay">
                <i class="fas fa-lock" style="font-size:2rem; color:#ff9f4a;"></i>
                <h3>🔐 Acceso de Administrador</h3>
                <p>Ingresa la contraseña para gestionar cuentas</p>
                <input type="password" id="adminPassInput" placeholder="Contraseña">
                <br>
                <button id="verifyAdminBtn" class="add-account-btn">Verificar</button>
            </div>
        `;
        
        const verifyBtn = document.getElementById('verifyAdminBtn');
        const passInput = document.getElementById('adminPassInput');
        if(verifyBtn) {
            verifyBtn.onclick = () => {
                if(passInput.value === "adminBS2026") {
                    adminAuthenticated = true;
                    renderAdminPanel();
                    renderAccounts(true);
                } else {
                    alert("❌ Contraseña incorrecta");
                }
            };
        }
        return;
    }
    
    // Panel completo de administrador
    adminZone.innerHTML = `
        <div class="admin-panel">
            <h3><i class="fas fa-user-shield"></i> Panel de Administrador</h3>
            <div style="margin-bottom:15px; font-size:0.8rem;"><i class="fas fa-check-circle"></i> Modo administrador activado</div>
            <div class="form-row">
                <div class="field"><label>Nombre de la cuenta</label><input type="text" id="newAccName" placeholder="Ej: STRIKER PRO"></div>
                <div class="field"><label>Descripción</label><input type="text" id="newAccDesc" placeholder="Armas, niveles, eventos"></div>
                <div class="field"><label>Precio (Salvos)</label><input type="number" id="newAccPrice" value="240"></div>
            </div>
            <div class="form-row">
                <div class="field"><label>URL de imagen o sube archivo</label><input type="text" id="imageUrlInput" placeholder="https://..."></div>
                <div class="field"><label>Texto de la foto</label><input type="text" id="imageCaptionInput" placeholder="Ej: Subfusil URB"></div>
                <div><label for="fileUploadBtn" class="file-label"><i class="fas fa-upload"></i> Subir imagen</label><input type="file" id="fileUploadBtn" accept="image/*" style="display:none"></div>
                <button id="publishAccountBtn" class="add-account-btn">Publicar nueva cuenta</button>
            </div>
            <button id="logoutAdminBtn" class="switch-btn" style="margin-top:15px;"><i class="fas fa-sign-out-alt"></i> Cerrar sesión admin</button>
        </div>
    `;
    
    // Eventos del panel
    const publishBtn = document.getElementById('publishAccountBtn');
    const nameInput = document.getElementById('newAccName');
    const descInput = document.getElementById('newAccDesc');
    const priceInput = document.getElementById('newAccPrice');
    const urlInput = document.getElementById('imageUrlInput');
    const captionInput = document.getElementById('imageCaptionInput');
    const fileInput = document.getElementById('fileUploadBtn');
    
    publishBtn.onclick = async () => {
        let name = nameInput.value.trim();
        let desc = descInput.value.trim();
        let price = parseInt(priceInput.value.trim()) || 240;
        let imageUrl = urlInput.value.trim();
        let imageCaption = captionInput.value.trim();
        let finalSrc = imageUrl;
        
        if(fileInput.files && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            if(!file.type.startsWith('image/')) { alert("Archivo no válido"); return; }
            const base64 = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.readAsDataURL(file);
            });
            finalSrc = base64;
            fileInput.value = '';
        }
        
        if(!finalSrc) {
            finalSrc = "https://placehold.co/600x800/1f2330/ffaa55?text=Blood+Strike+Account";
            imageCaption = imageCaption || "Cuenta nueva";
        }
        
        const newAccount = {
            id: Date.now(),
            name: name || "Cuenta sin nombre",
            description: desc || "Cuenta con progreso y skins",
            price: price,
            images: [{ src: finalSrc, caption: imageCaption || "Captura principal" }]
        };
        
        addAccount(newAccount);
        renderAccounts(true);
        nameInput.value = ''; descInput.value = ''; priceInput.value = '240';
        urlInput.value = ''; captionInput.value = '';
        alert("✅ Cuenta publicada correctamente");
    };
    
    const logoutBtn = document.getElementById('logoutAdminBtn');
    if(logoutBtn) {
        logoutBtn.onclick = () => {
            adminAuthenticated = false;
            renderAdminPanel();
            renderAccounts(false);
        };
    }
}

// Exponer funciones globales
window.renderAdminPanel = renderAdminPanel;