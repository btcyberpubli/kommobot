// Popup del Kommo Auto Chat
console.log("🎯 [Popup] Popup cargado");

const statusEl = document.getElementById("status");
const processedEl = document.getElementById("processed");
const currentEl = document.getElementById("current");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

// Actualizar estado desde storage
function updateStatus() {
  chrome.storage.local.get(["autochatRunning", "processed", "currentChat"], (data) => {
    const isRunning = data.autochatRunning || false;
    const processed = data.processed || 0;
    const currentChat = data.currentChat || "Esperando...";
    
    statusEl.textContent = isRunning ? "🟢 En ejecución" : "🔴 Detenido";
    processedEl.textContent = processed;
    currentEl.textContent = currentChat;
    
    startBtn.disabled = isRunning;
    stopBtn.disabled = !isRunning;
  });
}

// Botón Iniciar
startBtn.addEventListener("click", () => {
  console.log("✅ Iniciando auto chat...");
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    
    chrome.storage.local.set({ autohatRunning: true, processed: 0, currentChat: "Cargando chats..." });
    chrome.tabs.sendMessage(tabs[0].id, { action: "startAutoChat" });
    
    updateStatus();
  });
});

// Botón Detener
stopBtn.addEventListener("click", () => {
  console.log("⏹️ Deteniendo auto chat...");
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    
    chrome.storage.local.set({ autohatRunning: false });
    chrome.tabs.sendMessage(tabs[0].id, { action: "stopAutoChat" });
    
    updateStatus();
  });
});

// Escuchar mensajes del content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "updateStatus") {
    console.log("📊 Actualizando estado:", message);
    chrome.storage.local.set({
      processed: message.processed,
      currentChat: message.currentChat
    });
    updateStatus();
  }
});

// Actualizar estado cada segundo
setInterval(updateStatus, 1000);
updateStatus();
