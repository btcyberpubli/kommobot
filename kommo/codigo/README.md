# 🤖 Kommo Auto Chat

Una extensión de Chrome que envía automáticamente **"ok"** en cada chat de Kommo y avanza al siguiente.

## 📁 Estructura de la extensión

```
codigo/
├── manifest.json      # Configuración de la extensión
├── popup.html         # Interfaz del popup
├── popup.js           # Lógica del popup
├── content.js         # Script inyectado en Kommo (PRINCIPAL)
└── background.js      # Service Worker
```

## ✨ Características

✅ **Itera sobre todos los chats** - Obtiene la lista de chats automáticamente
✅ **Abre cada chat** - Hace click en cada uno
✅ **Escribe "ok"** - Inserta el mensaje en el cuadro de texto
✅ **Presiona Enter (envía)** - Clickea el botón de envío automáticamente
✅ **Avanza al siguiente** - Espera a que se envíe y pasa al próximo chat
✅ **Interfaz visual** - Muestra progreso en tiempo real

## 🚀 Cómo usar

### Instalación:

1. Abre Chrome y ve a `chrome://extensions/`
2. Activa **"Modo de desarrollador"** (arriba a la derecha)
3. Clickea **"Cargar extensión sin empaquetar"**
4. Selecciona la carpeta `codigo/`
5. ¡Listo! La extensión aparecerá en tu barra de herramientas

### Uso:

1. Abre **Kommo** en tu navegador
2. Ve a **Chats** y carga la lista
3. Clickea el ícono de la extensión 🤖
4. Presiona el botón **"▶ Iniciar"**
5. La extension iterará automáticamente por cada chat escribiendo "ok" y avanzando

## 🔧 Qué hace cada archivo

### `content.js` (El cerebro)
- Busca todos los chats en `#inbox_messaging_list`
- Hace click en cada chat para abrirlo
- Escribe en `.feed-compose__message` (el textarea)
- Envía con `.js-note-submit` (botón Enviar)
- Registra el progreso en la consola

### `popup.js` y `popup.html`
- Interfaz visual bonita
- Muestra: Estado | Chats procesados | Chat actual
- Botones Iniciar/Detener

### `background.js`
- Service Worker que maneja eventos globales

## 📊 Consola de debug

Abre la consola (F12) en Kommo para ver logs como:

```
🚀 [Content Script] Kommo Auto Chat cargado
✅ Content script listo para recibir comandos
📞 Abriendo chat: 1988
✍️ Escribiendo mensaje: "ok"
📤 Enviando mensaje...
✅ Chat procesado (1/27)
🏁 AUTO CHAT COMPLETADO
✅ Chats procesados: 27/27
```

## ⚙️ Selectores CSS utilizados

| Elemento | Selector |
|----------|----------|
| Lista de chats | `#inbox_messaging_list` |
| Cada chat | `.notification__item` |
| Link del chat | `.notification-inner__navigate-link` |
| Nombre del chat | `.notification-inner__title_message_title` |
| Input de mensaje | `.feed-compose__message` |
| Botón Enviar | `.js-note-submit` |

## 🐛 Troubleshooting

**P: No se abre ningún chat**
R: Asegúrate de que Kommo esté completamente cargado. Espera 2-3 segundos después de entrar a Chats.

**P: El mensaje no se envía**
R: Verifica que el botón de envío esté habilitado. El script lo habilita automáticamente.

**P: Dice "Esperando..." en el estado**
R: Es normal. Presiona Iniciar y el estado se actualizará en tiempo real.

## 📝 Notas

- Los tiempos de espera están configurados para que Kommo cargue correctamente
- Cada chat tiene 1.5s para cargar antes de escribir
- Hay 2 segundos de espera entre chats para evitar que se bloquee

¡Disfruta automatizando tus chats! 🎉
