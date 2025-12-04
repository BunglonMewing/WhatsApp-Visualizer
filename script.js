document.getElementById('visualize-btn').addEventListener('click', () => {
    const rawText = document.getElementById('chat-input').value;
    const userName = document.getElementById('user-name').value.trim();
    const chatOutput = document.getElementById('chat-output');

    // Clear previous output
    chatOutput.innerHTML = '';

    if (!rawText) {
        chatOutput.innerHTML = '<p style="text-align: center; color: red;">Please paste some chat text first.</p>';
        return;
    }

    if (!userName) {
        chatOutput.innerHTML = '<p style="text-align: center; color: red;">Please enter your name as it appears in the chat.</p>';
        return;
    }

    const messages = parseWhatsAppText(rawText);
    displayMessages(messages, userName);
});


/**
 * Mem-parsing teks mentah dari ekspor chat WhatsApp menjadi array objek yang terstruktur.
 * @param {string} rawText Teks mentah dari chat.
 * @returns {Array<Object>} Sebuah array berisi objek-objek pesan.
 */
function parseWhatsAppText(rawText) {
  const lineRegex = /\[(\d{1,2}\/\d{1,2}\/\d{2,4},\s\d{1,2}:\d{2}:\d{2})\]\s([^:]+):\s(.*)/s;

  const messages = [];
  const lines = rawText.trim().split('\n');

  let currentMessageObject = null;

  lines.forEach(line => {
    const match = line.match(lineRegex);

    if (match) {
      const [ , timestamp, sender, messageText ] = match;

      currentMessageObject = {
        timestamp: timestamp.trim(),
        sender: sender.trim(),
        message: messageText.trim()
      };
      messages.push(currentMessageObject);
    } else {
      if (currentMessageObject) {
        currentMessageObject.message += '\n' + line.trim();
      }
    }
  });

  return messages;
}


/**
 * Displays the parsed messages in the chat output area.
 * @param {Array<Object>} messages - The array of message objects.
 * @param {string} userName - The name of the user to identify sent messages.
 */
function displayMessages(messages, userName) {
    const chatOutput = document.getElementById('chat-output');

    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        const messageType = msg.sender.toLowerCase() === userName.toLowerCase() ? 'sent' : 'received';
        messageDiv.classList.add('message', messageType);

        let innerHTML = '';

        // Add sender name for received messages
        if (messageType === 'received') {
            innerHTML += `<div class="sender-name">${msg.sender}</div>`;
        }

        // Extract time from timestamp
        const timeMatch = msg.timestamp.match(/\s(\d{1,2}:\d{2})/);
        const time = timeMatch ? timeMatch[1] : '';

        innerHTML += `<div class="message-text">${msg.message}</div>`;
        innerHTML += `<div class="timestamp">${time}</div>`;

        messageDiv.innerHTML = innerHTML;
        chatOutput.appendChild(messageDiv);
    });
}
