// storage.js - Manejo de datos persistente
const STORAGE_KEY = "bloodstrike_market_full_v3";

// Cargar todas las cuentas desde localStorage
function loadAllAccounts() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if(stored) {
        try {
            window.accounts = JSON.parse(stored);
            if(!Array.isArray(window.accounts)) window.accounts = [];
            if(window.accounts.length === 0) {
                setDefaultAccount();
            }
        } catch(e) {
            setDefaultAccount();
        }
    } else {
        setDefaultAccount();
    }
}

// Cuenta por defecto
function setDefaultAccount() {
    window.accounts = [{
        id: "default_main",
        name: "🔥 CUENTA ÉLITE · 2do Aniversario",
        description: "Subfusil URB Lv22 · INP9 Lv17 · M4A1 Lv42 · Evento crossover 70s · STRIKE PASS",
        price: 240,
        images: [
            { src: "https://placehold.co/600x1000/1a1e2c/ffaa55?text=SUB+URB+Lv22", caption: "🔫 Subfusil URB Lv22 · INP9 · P90" },
            { src: "https://placehold.co/600x1000/1f2332/ffaa55?text=RIFLES+M4A1+Lv42", caption: "⚔️ Rifles de asalto M4A1 Lv42 · AK47" },
            { src: "https://placehold.co/600x1000/191e2c/ffaa55?text=EVENTO+CROSSOVER", caption: "🎉 Evento crossover 70s · Pase de batalla" }
        ]
    }];
    saveAllAccounts();
}

// Guardar todas las cuentas
function saveAllAccounts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(window.accounts));
}

// Agregar nueva cuenta
function addAccount(account) {
    window.accounts.push(account);
    saveAllAccounts();
}

// Eliminar cuenta por índice
function deleteAccountByIndex(index) {
    if(index >= 0 && index < window.accounts.length) {
        window.accounts.splice(index, 1);
        saveAllAccounts();
        return true;
    }
    return false;
}

// Agregar foto a una cuenta existente
function addPhotoToAccount(accountIndex, photoUrl, caption) {
    if(window.accounts[accountIndex]) {
        if(!window.accounts[accountIndex].images) window.accounts[accountIndex].images = [];
        window.accounts[accountIndex].images.push({ src: photoUrl, caption: caption || "Nueva foto" });
        saveAllAccounts();
        return true;
    }
    return false;
}