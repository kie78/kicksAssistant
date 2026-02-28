/* =============================================================================
   ODD SHOES KICKSASSISTANT CHATBOT
   Rule-based chatbot with lead generation capabilities
   Version: 1.0.0
   ============================================================================= */

// =============================================================================
// CONFIGURATION - Easy Customization
// =============================================================================
const CONFIG = {
    botName: 'KicksAssistant',
    botAvatarInitials: 'KA',
    userAvatarInitials: 'You',
    
    // Contact information
    email: 'buildit@oddshoes.dev',
    whatsapp: '+31 97 010 209 759',
    calendlyUrl: 'https://calendly.com/builtbyoddshoes',
    projectPlannerUrl: 'https://www.oddshoes.dev/planner',
    
    // Timing (in milliseconds)
    typingDelay: 1200,
    quickReplyDelay: 500,
    
    // LocalStorage keys
    storageKeys: {
        conversationHistory: 'oddshoes_chat_history',
        contactInfo: 'oddshoes_contact_info',
        chatState: 'oddshoes_chat_state'
    }
};

// =============================================================================
// FAQ DATABASE - Customizable Responses
// =============================================================================
const FAQ_DATABASE = {
    // Greetings
    greetings: {
        keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings', 'howdy', 'yo', 'sup', 'what\'s up'],
        response: `Hello! Welcome to Odd Shoes.\n\nI'm here to help you learn about our services and get you connected with our team.\n\nWhat would you like to know?`,
        quickReplies: ['What do you do?', 'Start an MVP', 'See pricing', 'Talk to a human']
    },
    
    // Service-related questions
    services: {
        keywords: ['what do you do', 'services', 'what you offer', 'help with', 'can you build', 'what can you'],
        response: `We're Odd Shoes — a full-stack startup builder and digital partner.\n\nWe help founders bring their ideas to life through:\n\n**MVP Development** - We design, build, and ship your product in 5-14 days\n\n**Brand & Identity** - Complete branding from logo to guidelines\n\n**Growth Strategy** - Go-to-market plans and investor prep\n\n**AI & Automation** - Custom AI agents and workflow automation\n\nWe've shipped 100+ MVPs and helped founders go from idea to launch fast.`,
        quickReplies: ['Start an MVP', 'See pricing', 'View our work']
    },
    
    // Genesis Build & Kingdom Builder packages
    packages: {
        keywords: ['start mvp', 'build mvp', 'mvp', 'genesis', 'kingdom builder', 'packages', 'pricing', 'cost', 'how much', 'price'],
        response: `We offer three main packages:\n\n**GENESIS BUILD**\n5-day MVP for pre-revenue founders.\nSingle feature, production-ready, launched Friday.\n\n**KINGDOM BUILDER**\nComplete system with brand, multi-feature app, and 6 months fractional CTO support.\n\n**AI & AUTOMATION**\nCustom AI agents, OpenClaw deployment, and workflow automation.\n\nEach project is custom-scoped.\nWant exact pricing for your idea?`,
        quickReplies: ['Launch project planner', 'Talk to a human', 'See our work']
    },
    
    // Timeline
    timeline: {
        keywords: ['how long', 'timeline', 'when', 'how fast', 'how quick', 'delivery time'],
        response: `We move fast.\n\n**Genesis Build**: 5 days from kickoff to launch\n**Kingdom Builder**: 2-4 weeks depending on scope\n**AI Projects**: 1-3 weeks\n\nOur typical process:\n1. Discovery Call (Day 1)\n2. Strategy Sprint (Week 1)\n3. Build & Ship (1-2 weeks)\n4. Launch & Grow (ongoing support)\n\nWe ship in days, not months.`,
        quickReplies: ['Start an MVP', 'Talk to a human']
    },
    
    // Location & team
    location: {
        keywords: ['where are you', 'location', 'based', 'remote', 'timezone', 'where located'],
        response: `We're based in **Kampala, Uganda** but work with founders globally.\n\nWe're fully remote-friendly and used to working across timezones.\nWhether you're in San Francisco, London, or Lagos — we make it work.\n\nOur team has built products for clients on 5 continents.`,
        quickReplies: ['Start an MVP', 'What do you do?']
    },
    
    // Tech stack
    tech: {
        keywords: ['tech stack', 'technology', 'tools', 'framework', 'what tech', 'react', 'node', 'python'],
        response: `We use modern, battle-tested technologies:\n\n**Frontend**: React, React Native, Next.js\n**Backend**: Node.js, Python, Firebase\n**Design**: Figma, Tailwind CSS\n**AI/ML**: OpenAI, LangChain, custom models\n**Hosting**: Vercel, AWS, Google Cloud\n\nWe choose the right tech for YOUR project — not what we want to play with. Every decision is about speed, scalability, and your goals.`,
        quickReplies: ['Start an MVP', 'See our work']
    },
    
    // Portfolio
    work: {
        keywords: ['portfolio', 'work', 'projects', 'examples', 'case studies', 'previous work', 'built before'],
        response: `We've built 100+ MVPs across industries:\n\n• Healthcare platforms\n• SaaS tools\n• Social apps\n• E-commerce\n• AI-powered tools\n• Fintech products\n\nSome highlights: NextGenHims, DaVinci Analytics, Lightbeam Media, InstantUGC, and more.\n\nCheck out our full portfolio: www.oddshoes.dev/work`,
        quickReplies: ['Start my MVP', 'Talk to a human']
    },
    
    // Process
    process: {
        keywords: ['process', 'how it works', 'workflow', 'methodology', 'how do you work'],
        response: `Our "Prayer to Product" process:\n\n**1. Discovery Call**\nWe listen to your vision and align on purpose\n\n**2. Strategy Sprint**\n2 weeks of planning — user research, tech architecture, go-to-market\n\n**3. Build & Ship**\nWeekly demos so you always know where we stand\n\n**4. Launch & Grow**\nWe help you get your first users and prepare for investors\n\nWe don't disappear after launch.\nWe're your partner.`,
        quickReplies: ['Start an MVP', 'Talk to a human']
    },
    
    // Faith & values
    faith: {
        keywords: ['faith', 'christian', 'values', 'kingdom', 'god', 'faith-based', 'give him 50'],
        response: `We believe business can be a vehicle for Kingdom impact.\n\nOur commitment: **50% of profits go to Kingdom work** — that's our "Give Him 50" pledge.\n\nWe help Christian founders build businesses that honor God, serve people well, and create lasting value.\n\nBut you don't need to share our faith to work with us — we serve all founders with excellence and care.`,
        quickReplies: ['Learn more', 'Start an MVP']
    },
    
    // Contact
    contact: {
        keywords: ['contact', 'reach you', 'get in touch', 'talk to human', 'speak to someone', 'call', 'email'],
        response: `I'd love to connect you with our team.\n\nHow would you like us to reach you?`,
        triggerContactForm: true
    },
    
    // Thank you
    thanks: {
        keywords: ['thank', 'thanks', 'thank you', 'thx', 'appreciate', 'grateful'],
        response: `You're very welcome!\n\nIs there anything else I can help you with?`,
        quickReplies: ['What do you do?', 'Start an MVP', 'Talk to a human']
    },
    
    // Goodbye
    goodbye: {
        keywords: ['bye', 'goodbye', 'see you', 'later', 'have a good day', 'have a great day'],
        response: `Thank you for chatting with us!\n\nFeel free to reach out anytime.\nWe're here to help you build something great.`,
        quickReplies: ['Talk to a human', 'Visit our website']
    },
    
    // Default/fallback
    fallback: {
        response: `I'm not sure I understand that question, but I'm here to help!\n\nYou can ask me about:\n• Our services and packages\n• How long projects take\n• Our tech stack\n• Previous work\n• Getting in touch\n\nOr pick a quick option below:`,
        quickReplies: ['What do you do?', 'Start an MVP', 'Talk to a human']
    }
};

// =============================================================================
// INITIAL QUICK REPLIES
// =============================================================================
const INITIAL_QUICK_REPLIES = [
    'What do you do?',
    'Start an MVP',
    'See pricing',
    'Talk to a human'
];

// =============================================================================
// STATE MANAGEMENT
// =============================================================================
let chatState = {
    isOpen: false,
    awaitingContactType: false,
    contactType: null, // 'email', 'whatsapp', or 'phone'
    conversationStarted: false
};

// =============================================================================
// DOM ELEMENTS
// =============================================================================
let elements = {};

// =============================================================================
// INITIALIZATION
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Cache DOM elements
    elements = {
        chatWidget: document.getElementById('kicks-chat-widget'),
        chatToggle: document.getElementById('chat-toggle'),
        chatContainer: document.getElementById('chat-container'),
        minimizeBtn: document.getElementById('minimize-chat'),
        chatMessages: document.getElementById('chat-messages'),
        quickReplies: document.getElementById('quick-replies'),
        chatInput: document.getElementById('chat-input'),
        sendBtn: document.getElementById('send-btn'),
        contactForm: document.getElementById('contact-form'),
        textInputWrapper: document.getElementById('text-input-wrapper')
    };
    
    // Load saved state
    loadChatState();
    
    // Event listeners
    elements.chatToggle.addEventListener('click', toggleChat);
    elements.minimizeBtn.addEventListener('click', closeChat);
    elements.sendBtn.addEventListener('click', handleSendMessage);
    elements.chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });
    
    // Conversation will be initialized when chat is opened
});

// =============================================================================
// CHAT TOGGLE FUNCTIONS
// =============================================================================
function toggleChat() {
    if (chatState.isOpen) {
        closeChat();
    } else {
        openChat();
    }
}

function openChat() {
    chatState.isOpen = true;
    elements.chatContainer.classList.add('visible');
    elements.chatContainer.setAttribute('aria-hidden', 'false');
    elements.chatToggle.classList.add('active');
    elements.chatToggle.setAttribute('aria-expanded', 'true');
    
    // Initialize conversation if not started
    if (!chatState.conversationStarted) {
        initializeConversation();
    }
    
    elements.chatInput.focus();
    saveChatState();
    
    // Mark messages as read
    scrollToBottom();
}

function closeChat() {
    chatState.isOpen = false;
    elements.chatContainer.classList.remove('visible');
    elements.chatContainer.setAttribute('aria-hidden', 'true');
    elements.chatToggle.classList.remove('active');
    elements.chatToggle.setAttribute('aria-expanded', 'false');
    
    // Clear conversation and restart from beginning
    elements.chatMessages.innerHTML = '';
    clearQuickReplies();
    chatState.conversationStarted = false;
    localStorage.removeItem(CONFIG.storageKeys.conversationHistory);
    
    saveChatState();
}

// =============================================================================
// CONVERSATION INITIALIZATION
// =============================================================================
function initializeConversation() {
    const welcomeMessage = `Hello, I'm ${CONFIG.botName}, your guide at Odd Shoes.\n\nWe help founders build startups that matter — from idea to launch in as little as 5 days.\n\nHow can I help you today?`;
    
    // Add welcome message after a short delay
    setTimeout(() => {
        addMessage('bot', welcomeMessage);
        showQuickReplies(INITIAL_QUICK_REPLIES);
        chatState.conversationStarted = true;
        saveChatState();
        saveConversationHistory();
    }, 500);
}

// =============================================================================
// MESSAGE HANDLING
// =============================================================================
function addMessage(sender, text, saveToHistory = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'bot' ? CONFIG.botAvatarInitials : CONFIG.userAvatarInitials;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    
    // Convert markdown-style bold to HTML
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    bubble.innerHTML = formattedText;
    
    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = getCurrentTime();
    
    contentDiv.appendChild(bubble);
    contentDiv.appendChild(time);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    if (saveToHistory) {
        saveConversationHistory();
    }
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing-indicator-wrapper';
    typingDiv.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = CONFIG.botAvatarInitials;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const indicator = document.createElement('div');
    indicator.className = 'message-bubble';
    indicator.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    contentDiv.appendChild(indicator);
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(contentDiv);
    
    elements.chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function handleSendMessage() {
    const message = elements.chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage('user', message);
    elements.chatInput.value = '';
    
    // Clear quick replies
    clearQuickReplies();
    
    // Process message
    setTimeout(() => {
        processUserMessage(message);
    }, 300);
}

// =============================================================================
// MESSAGE PROCESSING & AI INTEGRATION POINT
// =============================================================================
/**
 * 🤖 AI INTEGRATION POINT
 * 
 * This function currently uses rule-based matching.
 * To integrate AI (e.g., OpenAI GPT):
 * 
 * 1. Replace findMatchingFAQ() with API call to your AI service
 * 2. Send conversation history for context
 * 3. Include FAQ_DATABASE as system context/knowledge base
 * 4. Handle streaming responses if desired
 * 5. Keep safety checks and contact form triggers
 * 
 * Example structure:
 * async function processUserMessage(message) {
 *     showTypingIndicator();
 *     const response = await callAIService(message, getConversationContext());
 *     removeTypingIndicator();
 *     addMessage('bot', response.text);
 *     if (response.showQuickReplies) showQuickReplies(response.quickReplies);
 * }
 */
function processUserMessage(message) {
    showTypingIndicator();
    
    // Find matching FAQ
    const match = findMatchingFAQ(message.toLowerCase());
    
    setTimeout(() => {
        removeTypingIndicator();
        
        if (match) {
            addMessage('bot', match.response);
            
            // Trigger contact form if needed
            if (match.triggerContactForm) {
                setTimeout(() => {
                    showContactForm();
                }, CONFIG.quickReplyDelay);
            } else if (match.quickReplies) {
                setTimeout(() => {
                    showQuickReplies(match.quickReplies);
                }, CONFIG.quickReplyDelay);
            }
        } else {
            // Fallback response
            addMessage('bot', FAQ_DATABASE.fallback.response);
            setTimeout(() => {
                showQuickReplies(FAQ_DATABASE.fallback.quickReplies);
            }, CONFIG.quickReplyDelay);
        }
    }, CONFIG.typingDelay);
}

function findMatchingFAQ(message) {
    // Check each FAQ category for keyword matches
    for (const category in FAQ_DATABASE) {
        const faq = FAQ_DATABASE[category];
        if (faq.keywords) {
            for (const keyword of faq.keywords) {
                if (message.includes(keyword)) {
                    return faq;
                }
            }
        }
    }
    return null;
}

// =============================================================================
// QUICK REPLIES
// =============================================================================
function showQuickReplies(replies) {
    clearQuickReplies();
    
    replies.forEach(reply => {
        const button = document.createElement('button');
        button.className = 'quick-reply-btn';
        button.textContent = reply;
        button.addEventListener('click', () => handleQuickReply(reply));
        elements.quickReplies.appendChild(button);
    });
}

function clearQuickReplies() {
    elements.quickReplies.innerHTML = '';
}

function handleQuickReply(reply) {
    // Add as user message
    addMessage('user', reply);
    clearQuickReplies();
    
    // Process the reply
    setTimeout(() => {
        processQuickReply(reply);
    }, 300);
}

function processQuickReply(reply) {
    showTypingIndicator();
    
    const lowerReply = reply.toLowerCase();
    let response = '';
    let quickReplies = [];
    let showContact = false;
    
    // Map quick replies to appropriate responses
    if (lowerReply.includes('what do you do')) {
        response = FAQ_DATABASE.services.response;
        quickReplies = FAQ_DATABASE.services.quickReplies;
    } else if (lowerReply.includes('start') || lowerReply.includes('mvp')) {
        response = FAQ_DATABASE.packages.response;
        quickReplies = FAQ_DATABASE.packages.quickReplies;
    } else if (lowerReply.includes('pricing') || lowerReply.includes('cost')) {
        response = FAQ_DATABASE.packages.response;
        quickReplies = FAQ_DATABASE.packages.quickReplies;
    } else if (lowerReply.includes('work') || lowerReply.includes('portfolio')) {
        response = FAQ_DATABASE.work.response;
        quickReplies = FAQ_DATABASE.work.quickReplies;
    } else if (lowerReply.includes('human') || lowerReply.includes('contact')) {
        response = FAQ_DATABASE.contact.response;
        showContact = true;
    } else if (lowerReply.includes('project planner') || lowerReply.includes('launch project')) {
        response = `Perfect! Our project planner helps us understand your vision and provide a custom proposal.\n\n**Launch it here**: ${CONFIG.projectPlannerUrl}\n\nOr if you'd prefer to chat with a human first, I can connect you.`;
        quickReplies = ['Talk to a human', 'What do you do?'];
    } else if (lowerReply.includes('learn more')) {
        response = `You can learn more about our "Give Him 50" commitment and faith-based approach here:\n\nwww.oddshoes.dev/give-him-50\n\nWe believe in building businesses that serve both profit and purpose.\nWant to start your MVP?`;
        quickReplies = ['Start an MVP', 'Talk to a human'];
    } else if (lowerReply.includes('visit') || lowerReply.includes('website')) {
        response = `You can visit our website at:\n\n**www.oddshoes.dev**\n\nThere you'll find our portfolio, services, and more about how we work.\n\nNeed anything else?`;
        quickReplies = ['What do you do?', 'Start an MVP', 'Talk to a human'];
    } else {
        // Default
        response = FAQ_DATABASE.fallback.response;
        quickReplies = FAQ_DATABASE.fallback.quickReplies;
    }
    
    setTimeout(() => {
        removeTypingIndicator();
        addMessage('bot', response);
        
        if (showContact) {
            setTimeout(() => {
                showContactForm();
            }, CONFIG.quickReplyDelay);
        } else if (quickReplies.length > 0) {
            setTimeout(() => {
                showQuickReplies(quickReplies);
            }, CONFIG.quickReplyDelay);
        }
    }, CONFIG.typingDelay);
}

// =============================================================================
// CONTACT FORM
// =============================================================================
function showContactForm() {
    chatState.awaitingContactType = true;
    
    elements.contactForm.innerHTML = `
        <div class="form-group">
            <label>How would you like us to reach you?</label>
            <div class="contact-type-selector">
                <button type="button" class="contact-type-btn" data-type="email">📧 Email</button>
                <button type="button" class="contact-type-btn" data-type="whatsapp">💬 WhatsApp</button>
                <button type="button" class="contact-type-btn" data-type="phone">📞 Phone</button>
            </div>
        </div>
        <div id="contact-input-group" style="display: none;">
            <div class="form-group">
                <label id="contact-label">Email address</label>
                <input type="text" id="contact-input" class="contact-input" placeholder="your@email.com" />
                <span class="error-message" id="contact-error" style="display: none;"></span>
            </div>
            <button type="button" class="submit-contact-btn" id="submit-contact">Submit</button>
        </div>
    `;
    
    elements.contactForm.style.display = 'block';
    elements.textInputWrapper.style.display = 'none';
    
    // Contact type selection
    const typeButtons = elements.contactForm.querySelectorAll('.contact-type-btn');
    typeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            typeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            chatState.contactType = btn.dataset.type;
            showContactInput(btn.dataset.type);
        });
    });
}

function showContactInput(type) {
    const inputGroup = document.getElementById('contact-input-group');
    const label = document.getElementById('contact-label');
    const input = document.getElementById('contact-input');
    const submitBtn = document.getElementById('submit-contact');
    
    // Update label and placeholder
    if (type === 'email') {
        label.textContent = 'Email address';
        input.placeholder = 'your@email.com';
        input.type = 'email';
    } else if (type === 'whatsapp') {
        label.textContent = 'WhatsApp number';
        input.placeholder = '+1 234 567 8900';
        input.type = 'tel';
    } else if (type === 'phone') {
        label.textContent = 'Phone number';
        input.placeholder = '+1 234 567 8900';
        input.type = 'tel';
    }
    
    inputGroup.style.display = 'block';
    input.focus();
    
    // Submit handler
    submitBtn.onclick = () => handleContactSubmit(type);
    input.onkeypress = (e) => {
        if (e.key === 'Enter') handleContactSubmit(type);
    };
}

function handleContactSubmit(type) {
    const input = document.getElementById('contact-input');
    const error = document.getElementById('contact-error');
    const value = input.value.trim();
    
    // Validation
    if (!value) {
        showError(input, error, 'This field is required');
        return;
    }
    
    if (type === 'email' && !isValidEmail(value)) {
        showError(input, error, 'Please enter a valid email address');
        return;
    }
    
    if ((type === 'whatsapp' || type === 'phone') && !isValidPhone(value)) {
        showError(input, error, 'Please enter a valid phone number');
        return;
    }
    
    // Clear error
    input.classList.remove('error');
    error.style.display = 'none';
    
    // Save contact info
    saveContactInfo(type, value);
    
    // Hide form
    elements.contactForm.style.display = 'none';
    elements.textInputWrapper.style.display = 'flex';
    
    // Confirmation message
    showTypingIndicator();
    setTimeout(() => {
        removeTypingIndicator();
        
        let confirmMessage = '';
        if (type === 'email') {
            confirmMessage = `Perfect! We'll reach you at **${value}**.\n\nIn the meantime, you can:\n\n**Launch our project planner**: ${CONFIG.projectPlannerUrl}\n\n**Book a call**: ${CONFIG.calendlyUrl}\n\nWe typically respond within 24 hours.\nLooking forward to building something great together.`;
        } else if (type === 'whatsapp') {
            confirmMessage = `Awesome! We'll message you on WhatsApp at **${value}**.\n\nYou can also reach us directly at ${CONFIG.whatsapp}\n\nOr get started faster:\n**Project planner**: ${CONFIG.projectPlannerUrl}\n**Book a call**: ${CONFIG.calendlyUrl}\n\nTalk soon.`;
        } else {
            confirmMessage = `Great! We'll call you at **${value}**.\n\nYou can also:\n**Launch project planner**: ${CONFIG.projectPlannerUrl}\n**Book a call**: ${CONFIG.calendlyUrl}\n\nWe'll be in touch soon.`;
        }
        
        addMessage('bot', confirmMessage);
        
        setTimeout(() => {
            showQuickReplies(['What do you do?', 'See pricing', 'View our work']);
        }, CONFIG.quickReplyDelay);
    }, CONFIG.typingDelay);
    
    chatState.awaitingContactType = false;
}

function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    input.focus();
}

// =============================================================================
// VALIDATION
// =============================================================================
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function isValidPhone(phone) {
    // Basic phone validation (allows international formats)
    const regex = /^[\d\s\+\-\(\)]{8,}$/;
    return regex.test(phone);
}

// =============================================================================
// STORAGE FUNCTIONS
// =============================================================================
function saveContactInfo(type, value) {
    const contactInfo = {
        type: type,
        value: value,
        timestamp: new Date().toISOString(),
        source: 'KicksAssistant Chatbot'
    };
    
    // Save to localStorage
    const existingContacts = JSON.parse(localStorage.getItem(CONFIG.storageKeys.contactInfo) || '[]');
    existingContacts.push(contactInfo);
    localStorage.setItem(CONFIG.storageKeys.contactInfo, JSON.stringify(existingContacts));
    
    // Log to console for testing/debugging
    console.log('📧 New Contact Captured:', contactInfo);
    console.log('📊 All Contacts:', existingContacts);
}

function saveConversationHistory() {
    const messages = [];
    const messageElements = elements.chatMessages.querySelectorAll('.message:not(.typing-indicator-wrapper)');
    
    messageElements.forEach(msg => {
        const sender = msg.classList.contains('bot') ? 'bot' : 'user';
        const text = msg.querySelector('.message-bubble').textContent;
        const time = msg.querySelector('.message-time')?.textContent || '';
        
        messages.push({ sender, text, time });
    });
    
    localStorage.setItem(CONFIG.storageKeys.conversationHistory, JSON.stringify(messages));
}

function loadConversationHistory() {
    const history = localStorage.getItem(CONFIG.storageKeys.conversationHistory);
    
    if (history) {
        const messages = JSON.parse(history);
        messages.forEach(msg => {
            addMessage(msg.sender, msg.text, false);
        });
    }
}

function saveChatState() {
    localStorage.setItem(CONFIG.storageKeys.chatState, JSON.stringify(chatState));
}

function loadChatState() {
    const savedState = localStorage.getItem(CONFIG.storageKeys.chatState);
    
    if (savedState) {
        const parsed = JSON.parse(savedState);
        chatState = { ...chatState, ...parsed, isOpen: false }; // Always start closed
    }
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================
function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

function scrollToBottom() {
    requestAnimationFrame(() => {
        elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
    });
}

// =============================================================================
// PUBLIC API (for external integration)
// =============================================================================
/**
 * Public API for programmatic control
 * Usage: window.OddShoesChat.open() or window.OddShoesChat.addMessage('bot', 'Hello!')
 */
window.OddShoesChat = {
    open: openChat,
    close: closeChat,
    toggle: toggleChat,
    addMessage: addMessage,
    clearHistory: () => {
        localStorage.removeItem(CONFIG.storageKeys.conversationHistory);
        elements.chatMessages.innerHTML = '';
        chatState.conversationStarted = false;
        initializeConversation();
    },
    getContacts: () => {
        return JSON.parse(localStorage.getItem(CONFIG.storageKeys.contactInfo) || '[]');
    }
};

// =============================================================================
// DEBUG MODE (Browser Console)
// =============================================================================
/**
 * Enable debug mode by typing in console: OddShoesChat.debug = true
 * This will log all state changes and message processing
 */
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🤖 KicksAssistant Debug Mode Available');
    console.log('Access API: OddShoesChat.open(), OddShoesChat.getContacts(), etc.');
}
