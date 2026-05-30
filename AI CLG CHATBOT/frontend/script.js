// =====================================================
//   EduBot — College Admission Chatbot
//   Enhanced Chat Logic with Typing Animation
// =====================================================

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function insertTopic(text) {
    const input = document.getElementById('userInput');
    input.value = text;
    input.focus();
}

function clearChat() {
    const chatBox = document.getElementById('chat-box');
    // Keep only the welcome message (first child)
    while (chatBox.children.length > 1) {
        chatBox.removeChild(chatBox.lastChild);
    }
}

function handleKey(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function showTypingIndicator() {
    const chatBox = document.getElementById('chat-box');
    const indicator = document.createElement('div');
    indicator.classList.add('typing-indicator');
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
        <div class="bot-avatar-sm">🤖</div>
        <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatBox.appendChild(indicator);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

function appendMessage(role, text) {
    const chatBox = document.getElementById('chat-box');
    const isUser = role === 'user';

    const messageEl = document.createElement('div');
    messageEl.classList.add('message', isUser ? 'user-message' : 'bot-message');

    // Format bot response: convert **bold** markdown and newlines
    let formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');

    messageEl.innerHTML = `
        <div class="${isUser ? 'user-avatar-sm' : 'bot-avatar-sm'}">${isUser ? '👤' : '🤖'}</div>
        <div class="message-content">
            <div class="message-bubble">${formattedText}</div>
            <span class="message-time">${getCurrentTime()}</span>
        </div>
    `;

    chatBox.appendChild(messageEl);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const input = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const message = input.value.trim();

    if (!message) return;

    // Append user message
    appendMessage('user', message);
    input.value = '';

    // Disable input while waiting
    input.disabled = true;
    sendBtn.disabled = true;

    // Show typing indicator
    showTypingIndicator();

    try {
        const response = await fetch('http://127.0.0.1:5001/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });

        if (!response.ok) throw new Error('Server error');

        const data = await response.json();
        removeTypingIndicator();
        appendMessage('bot', data.reply);

    } catch (error) {
        removeTypingIndicator();
        appendMessage('bot', '⚠️ Sorry, I encountered an error. Please make sure the server is running and try again.');
    } finally {
        input.disabled = false;
        sendBtn.disabled = false;
        input.focus();
    }
}