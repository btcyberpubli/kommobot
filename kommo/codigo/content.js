// Content Script para Kommo Auto Chat
console.log("🚀 [Content Script] Kommo Auto Chat cargado");

const autoChat = {
  running: false,
  processed: 0,
  currentChatId: null,
  
  /**
   * Obtiene todos los chats disponibles
   */
  getChatElements() {
    const chatList = document.getElementById("inbox_messaging_list");
    if (!chatList) {
      console.warn("❌ No se encontró la lista de chats");
      return [];
    }
    
    const chats = Array.from(chatList.querySelectorAll(".notification__item"));
    console.log(`🔍 Encontrados ${chats.length} chats`);
    return chats;
  },
  
  /**
   * Hace click en un chat para abrirlo
   */
  openChat(chatElement) {
    const chatId = chatElement.getAttribute("data-id") || "Desconocido";
    const chatLink = chatElement.querySelector(".js-navigate-link");
    
    if (!chatLink) {
      console.warn(`⚠️ No se puede abrir chat ${chatId}`);
      return false;
    }
    
    console.log(`📞 Abriendo chat: ${chatId}`);
    this.currentChatId = chatId;
    
    chatLink.click();
    return true;
  },
  
  /**
   * Escribe un mensaje en el chat abierto
   */
  async writeMessage(message) {
    const messageInput = document.querySelector(".feed-compose__message");
    
    if (!messageInput) {
      console.warn("❌ No se encontró el input de mensaje");
      return false;
    }
    
    console.log(`✍️ Escribiendo mensaje: "${message}"`);
    
    // Enfocar el input
    messageInput.focus();
    
    // Limpiar contenido previo
    messageInput.textContent = "";
    
    // Escribir el mensaje
    messageInput.textContent = message;
    
    // Simular evento input
    const inputEvent = new Event("input", { bubbles: true });
    messageInput.dispatchEvent(inputEvent);
    
    // Pequeña pausa para que el DOM se actualice
    await this.sleep(300);
    
    return true;
  },
  
  /**
   * Envía el mensaje actual
   */
  async sendMessage() {
    const sendButton = document.querySelector(".js-note-submit");
    
    if (!sendButton) {
      console.warn("❌ No se encontró el botón de envío");
      return false;
    }
    
    console.log("📤 Enviando mensaje...");
    
    // Habilitar botón si está deshabilitado
    sendButton.disabled = false;
    
    // Click en el botón
    sendButton.click();
    
    // Esperar a que se envíe
    await this.sleep(1000);
    
    console.log("✅ Mensaje enviado");
    return true;
  },
  
  /**
   * Espera N milisegundos
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },
  
  /**
   * Ejecuta el proceso para un chat
   */
  async processChat(chatElement) {
    console.log("\n" + "=".repeat(50));
    console.log("▶️ Procesando chat...");
    
    // Abrir chat
    if (!this.openChat(chatElement)) {
      return false;
    }
    
    // Esperar a que cargue el chat
    await this.sleep(1500);
    
    // Escribir mensaje
    if (!await this.writeMessage("ok")) {
      return false;
    }
    
    // Enviar mensaje
    if (!await this.sendMessage()) {
      return false;
    }
    
    // Incrementar contador
    this.processed++;
    console.log(`✅ Chat procesado (${this.processed}/${this.allChats.length})`);
    
    return true;
  },
  
  /**
   * Inicia el procesamiento automático de chats
   */
  async startAutoChat() {
    if (this.running) {
      console.warn("⚠️ El auto chat ya está en ejecución");
      return;
    }
    
    console.log("\n🟢 INICIANDO AUTO CHAT\n");
    this.running = true;
    this.processed = 0;
    
    // Obtener chats
    this.allChats = this.getChatElements();
    
    if (this.allChats.length === 0) {
      console.error("❌ No hay chats para procesar");
      this.running = false;
      return;
    }
    
    console.log(`📋 Total de chats a procesar: ${this.allChats.length}\n`);
    
    // Procesar cada chat
    for (let i = 0; i < this.allChats.length && this.running; i++) {
      const chatElement = this.allChats[i];
      
      // Actualizar estado en popup
      const chatName = chatElement.querySelector(".notification-inner__title_message_title")?.textContent || `Chat ${i + 1}`;
      this.updatePopupStatus(i + 1, chatName);
      
      // Procesar chat
      const success = await this.processChat(chatElement);
      
      if (success && i < this.allChats.length - 1) {
        // Esperar antes del siguiente chat
        await this.sleep(2000);
      }
    }
    
    console.log("\n" + "=".repeat(50));
    console.log("🏁 AUTO CHAT COMPLETADO");
    console.log(`✅ Chats procesados: ${this.processed}/${this.allChats.length}`);
    console.log("=".repeat(50) + "\n");
    
    this.running = false;
    this.updatePopupStatus(this.allChats.length, "Completado");
  },
  
  /**
   * Detiene el procesamiento automático
   */
  stopAutoChat() {
    console.log("\n⏹️ Deteniendo auto chat\n");
    this.running = false;
  },
  
  /**
   * Actualiza el estado en el popup
   */
  updatePopupStatus(processed, currentChat) {
    chrome.runtime.sendMessage({
      action: "updateStatus",
      processed: processed,
      currentChat: currentChat
    }).catch(err => {
      console.log("⚠️ No se puede conectar con popup (normal si está cerrado)");
    });
  }
};

// Escuchar mensajes del popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("📨 Mensaje recibido:", message.action);
  
  if (message.action === "startAutoChat") {
    autoChat.startAutoChat();
    sendResponse({ ok: true });
  } else if (message.action === "stopAutoChat") {
    autoChat.stopAutoChat();
    sendResponse({ ok: true });
  }
});

console.log("✅ Content script listo para recibir comandos");
