// Service Worker para Kommo Auto Chat
console.log("🔧 [Service Worker] Background script cargado");

chrome.runtime.onInstalled.addListener(() => {
  console.log("📦 Kommo Auto Chat instalado");
  
  // Inicializar storage
  chrome.storage.local.set({
    autohatRunning: false,
    processed: 0,
    currentChat: "Esperando..."
  });
});

// Escuchar mensajes
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "updateStatus") {
    console.log("📊 Actualizando estado global:", message);
  }
});
