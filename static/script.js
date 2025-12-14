const chatWindow = document.getElementById('chat-window'), messageInput = document.getElementById('message-input'), sendBtn = document.getElementById('send-btn'), outfitModal = document.getElementById('outfit-modal'), recommendBtn = document.getElementById('recommend-btn'), recommendBtnMobile = document.getElementById('recommend-btn-mobile'), wardrobeInput = document.getElementById('wardrobe-input'), toast = document.getElementById('toast'), cityInput = document.getElementById('city-input'), occasionInput = document.getElementById('occasion-input'), cancelBtn = document.getElementById('cancel-btn'), getOutfitBtn = document.getElementById('get-outfit-btn'), uploadBtn = document.getElementById('upload-btn'), imageInput = document.getElementById('image-input'), voiceBtn = document.getElementById('voice-btn');
const BACKEND_URL = 'http://127.0.0.1:8000';
let conversationHistory = [], userName = 'Derick';
let voiceEnabled = false;
const userWardrobe = `- Pink, white, black, brown, olive green Kings Collection tees\n- Black, blue, and grey denims\n- Black, red, tangerine Converse\n- White sneakers`.trim();

// Auto-resize textarea
messageInput.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

function addMessageToChat(sender, message, isImage = false) {
    const wrapperDiv = document.createElement('div');
    wrapperDiv.classList.add('flex', 'w-full', 'mb-4', 'message-anim', sender === 'user' ? 'justify-end' : 'justify-start');

    // Avatar for Assistant
    if (sender === 'assistant') {
        const avatar = document.createElement('div');
        avatar.className = "flex-shrink-0 mr-3 mt-auto mb-1";
        avatar.innerHTML = `<img class="w-8 h-8 rounded-full border border-slate-200" src="https://ui-avatars.com/api/?name=Saibae&background=random&color=fff&size=64" alt="Bot">`;
        wrapperDiv.appendChild(avatar);
    }

    const bubbleDiv = document.createElement('div');
    bubbleDiv.classList.add('px-5', 'py-3.5', 'rounded-2xl', 'max-w-[85%]', 'lg:max-w-[70%]', 'text-[0.95rem]', 'leading-relaxed', 'chat-bubble-' + sender);

    if (isImage) {
        const img = document.createElement('img');
        img.src = message;
        img.classList.add('rounded-xl', 'max-w-full', 'h-auto', 'border', 'border-white/20');
        bubbleDiv.appendChild(img);
    } else {
        if (sender === 'assistant' && typeof marked !== 'undefined') {
            bubbleDiv.innerHTML = marked.parse(message);
        } else {
            bubbleDiv.textContent = message;
        }
    }

    // Memory button for assistant
    if (sender === 'assistant') {
        const contentWrapper = document.createElement('div');
        contentWrapper.className = "group relative";
        contentWrapper.appendChild(bubbleDiv);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = "absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1";

        const rememberBtn = document.createElement('button');
        rememberBtn.className = "p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors";
        rememberBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V4zm3 0h4v2H8V4z" /></svg>`;
        rememberBtn.title = "Save to Memory";
        rememberBtn.onclick = () => handleRememberMessage(message);

        actionsDiv.appendChild(rememberBtn);
        contentWrapper.appendChild(actionsDiv);
        wrapperDiv.appendChild(contentWrapper);
    } else {
        wrapperDiv.appendChild(bubbleDiv);
    }

    chatWindow.appendChild(wrapperDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function showToast() {
    toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
    setTimeout(() => { toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4'); }, 3000);
}

async function handleRememberMessage(text) {
    try {
        const response = await fetch(`${BACKEND_URL}/remember`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text, user_name: userName }) });
        if (response.ok) showToast();
    } catch (error) { console.error("Error:", error); }
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'flex justify-start mb-4 message-anim';
    typingDiv.innerHTML = `
        <div class="flex-shrink-0 mr-3 mt-auto mb-1">
                <img class="w-8 h-8 rounded-full border border-slate-200" src="https://ui-avatars.com/api/?name=Saibae&background=random&color=fff&size=64">
        </div>
        <div class="chat-bubble-assistant px-4 py-3 rounded-2xl rounded-tl-none">
            <div class="flex items-center space-x-1.5 grayscale opacity-60">
                <div class="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce" style="animation-delay: 0s;"></div>
                <div class="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce" style="animation-delay: 0.15s;"></div>
                <div class="w-1.5 h-1.5 bg-slate-600 rounded-full animate-bounce" style="animation-delay: 0.3s;"></div>
            </div>
        </div>`;
    chatWindow.appendChild(typingDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTypingIndicator() { const indicator = document.getElementById('typing-indicator'); if (indicator) indicator.remove(); }

async function handleSendMessage() {
    const messageText = messageInput.value.trim();
    const imageFile = imageInput.files[0];

    if (!messageText && !imageFile) return;

    // Reset textarea height
    messageInput.style.height = 'auto';

    let imageBase64 = null;
    if (imageFile) {
        const reader = new FileReader();
        reader.onloadend = async () => {
            imageBase64 = reader.result.split(',')[1];
            addMessageToChat('user', reader.result, true);
            if (messageText) addMessageToChat('user', messageText);
            await sendToBackend(messageText, imageBase64);
        };
        reader.readAsDataURL(imageFile);
        imageInput.value = '';
    } else {
        addMessageToChat('user', messageText);
        await sendToBackend(messageText, null);
    }
    messageInput.value = '';
}

async function sendToBackend(text, image) {
    showTypingIndicator();
    if (text) conversationHistory.push({ role: 'user', parts: [{ text: text }] });

    const payload = { history: conversationHistory, user_name: userName };
    if (image) payload.image_data = image;

    try {
        const response = await fetch(`${BACKEND_URL}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        removeTypingIndicator();
        const data = await response.json();

        if (data.error) {
            addMessageToChat('assistant', `⚠️ **Error:** ${data.error}`);
        } else if (data.response) {
            addMessageToChat('assistant', data.response);
            conversationHistory.push({ role: 'assistant', parts: [{ text: data.response }] });
            try {
                if (voiceEnabled) speakText(data.response);
            } catch (speechError) {
                console.error("Speech synthesis error:", speechError);
            }
        } else {
            addMessageToChat('assistant', 'Sorry, I blanked out.');
        }
    } catch (error) {
        console.error("Chat error:", error);
        removeTypingIndicator();
        addMessageToChat('assistant', '🔌 **Connection Error:** Is the server running?');
    }
}

function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    if (voiceEnabled) {
        voiceBtn.innerHTML = '<span class="text-xl">🔊</span> Voice On';
        voiceBtn.classList.add('ring-2', 'ring-rose-200');
    } else {
        voiceBtn.innerHTML = '<span class="text-xl">🔇</span> Voice Off';
        voiceBtn.classList.remove('ring-2', 'ring-rose-200');
        window.speechSynthesis.cancel();
    }
}

function speakText(text) {
    if (!voiceEnabled || !text) return;
    window.speechSynthesis.cancel(); // Stop any previous speech

    // Clean markdown for speech
    const cleanText = text.replace(/[*#_`]/g, '').replace(/\[.*?\]\(.*?\)/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    // Try to set a female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha'));
    if (femaleVoice) utterance.voice = femaleVoice;

    utterance.pitch = 1.1; // Slightly higher pitch
    utterance.rate = 1.05;  // Slightly faster
    window.speechSynthesis.speak(utterance);
}

// Initialize voices (often loaded asynchronously)
window.speechSynthesis.onvoiceschanged = () => {
    console.log("Voices loaded");
};

if (voiceBtn) voiceBtn.addEventListener('click', toggleVoice);

async function handleGetOutfit() {
    const city = cityInput.value.trim(), occasion = occasionInput.value.trim(), wardrobe = wardrobeInput.value.trim();
    if (!city || !occasion || !wardrobe) { alert("Please details!"); return; }
    closeModal();
    addMessageToChat('user', `Can you style me for a "${occasion}" in ${city}?`);

    showTypingIndicator();
    try {
        const response = await fetch(`${BACKEND_URL}/recommend-outfit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ city, occasion, wardrobe, user_name: userName }) });
        removeTypingIndicator();
        const data = await response.json();
        if (data.error) { addMessageToChat('assistant', `⚠️ ${data.error}`); }
        else if (data.response) { addMessageToChat('assistant', data.response); }
    } catch (error) {
        console.error("Outfit error:", error);
        removeTypingIndicator();
        addMessageToChat('assistant', '🔌 Connection failed.');
    }
}

function openModal() { outfitModal.classList.remove('opacity-0', 'pointer-events-none'); outfitModal.querySelector('div').classList.remove('scale-95'); outfitModal.querySelector('div').classList.add('scale-100'); }
function closeModal() { outfitModal.classList.add('opacity-0', 'pointer-events-none'); outfitModal.querySelector('div').classList.remove('scale-100'); outfitModal.querySelector('div').classList.add('scale-95'); }

sendBtn.addEventListener('click', handleSendMessage);
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }
});
uploadBtn.addEventListener('click', () => imageInput.click());
recommendBtn.addEventListener('click', openModal);
if (recommendBtnMobile) recommendBtnMobile.addEventListener('click', openModal);
cancelBtn.addEventListener('click', closeModal);
getOutfitBtn.addEventListener('click', handleGetOutfit);
outfitModal.addEventListener('click', (e) => { if (e.target === outfitModal) closeModal(); });



window.addEventListener('load', () => {
    wardrobeInput.value = userWardrobe;
    addMessageToChat('assistant', `Hey ${userName}! ✨ I love the new look. What's on your mind?`);
    conversationHistory.push({ role: 'system', parts: [{ text: `The user's name is ${userName}.` }] });
});
