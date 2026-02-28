# KicksAssistant Chatbot - Integration Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Testing Locally](#testing-locally)
3. [Embedding on Your Website](#embedding-on-your-website)
4. [Customization Guide](#customization-guide)
5. [AI Integration Roadmap](#ai-integration-roadmap)
6. [Managing Contact Data](#managing-contact-data)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

**KicksAssistant** is a custom marketing chatbot built specifically for Odd Shoes (https://www.oddshoes.dev/). 

### Key Features:
- ✅ Lead generation with email, WhatsApp, and phone capture
- ✅ Rule-based FAQ responses based on your website content
- ✅ Floating widget (bottom-right corner)
- ✅ Mobile responsive & accessible
- ✅ Brand-consistent UI (orange, white, black)
- ✅ localStorage for conversation history
- ✅ Clean architecture ready for AI integration

### Tech Stack:
- Pure HTML, CSS, JavaScript (no framework dependencies)
- No backend required for MVP
- Works on any static or dynamic website

---

## 🧪 Testing Locally

### Option 1: Simple HTTP Server (Python)
```bash
cd /home/el/oddShoes
python3 -m http.server 8000
```
Then open: http://localhost:8000

### Option 2: Live Server (VS Code Extension)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Option 3: Double-click
Simply open `index.html` in your browser (some features may be limited)

### Testing Checklist:
- [ ] Click chat icon to open/close
- [ ] Try all quick-reply buttons
- [ ] Test FAQ responses
- [ ] Submit email/WhatsApp/phone
- [ ] Check localStorage (DevTools → Application → Local Storage)
- [ ] Test on mobile viewport (DevTools responsive mode)
- [ ] Test keyboard navigation (Tab, Enter, Escape)

---

## 🚀 Embedding on Your Website

### Method 1: Direct Embed (Recommended for Static Sites)

#### Step 1: Upload Files
Upload these three files to your web server:
- `styles.css`
- `script.js`

#### Step 2: Add Code to Your Website
Add this code **just before the closing `</body>` tag** on every page where you want the chatbot:

```html
<!-- Odd Shoes KicksAssistant Chatbot -->
<link rel="stylesheet" href="/path/to/styles.css">

<div id="kicks-chat-widget" class="chat-widget">
    <!-- Chat Toggle Button (Floating) -->
    <button id="chat-toggle" class="chat-toggle" aria-label="Toggle chat" aria-expanded="false">
        <svg class="chat-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg class="close-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    </button>

    <!-- Chat Container -->
    <div id="chat-container" class="chat-container" role="dialog" aria-labelledby="chat-header-title" aria-hidden="true">
        <!-- Chat Header -->
        <div class="chat-header">
            <div class="header-content">
                <div class="avatar">
                    <span class="avatar-text">KA</span>
                </div>
                <div class="header-text">
                    <h2 id="chat-header-title" class="header-title">KicksAssistant</h2>
                    <p class="header-status">Online • Usually replies instantly</p>
                </div>
            </div>
            <button id="minimize-chat" class="minimize-btn" aria-label="Minimize chat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 14L12 21L5 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>

        <!-- Chat Messages -->
        <div id="chat-messages" class="chat-messages" role="log" aria-live="polite" aria-atomic="false">
        </div>

        <!-- Quick Reply Buttons -->
        <div id="quick-replies" class="quick-replies" role="group" aria-label="Quick reply options">
        </div>

        <!-- Chat Input -->
        <div class="chat-input-container">
            <div id="contact-form" class="contact-form" style="display: none;">
            </div>
            <div id="text-input-wrapper" class="text-input-wrapper">
                <input 
                    type="text" 
                    id="chat-input" 
                    class="chat-input" 
                    placeholder="Type your message..."
                    aria-label="Type your message"
                    autocomplete="off"
                />
                <button id="send-btn" class="send-btn" aria-label="Send message">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Privacy Notice -->
        <div class="privacy-notice">
            <small>We respect your privacy. Contact info is stored locally and used only for follow-up.</small>
        </div>
    </div>
</div>

<script src="/path/to/script.js"></script>
```

**Important:** Update `/path/to/styles.css` and `/path/to/script.js` to match your file locations.

---

### Method 2: Component/Include (For Dynamic Sites)

If using a template system (PHP, React, Next.js, etc.), create a component:

#### For React/Next.js:
```jsx
// components/KicksAssistant.jsx
'use client'; // If using Next.js App Router

import { useEffect } from 'react';
import '/styles/kicks-assistant.css';

export default function KicksAssistant() {
  useEffect(() => {
    // Load script
    const script = document.createElement('script');
    script.src = '/scripts/kicks-assistant.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  
  return (
    <div id="kicks-chat-widget" className="chat-widget">
      {/* Paste the HTML structure from above */}
    </div>
  );
}
```

Then add to your layout:
```jsx
import KicksAssistant from '@/components/KicksAssistant';

export default function Layout({ children }) {
  return (
    <>
      {children}
      <KicksAssistant />
    </>
  );
}
```

#### For PHP:
```php
<!-- includes/chatbot.php -->
<!-- Paste the HTML structure -->

<!-- Then in your template: -->
<?php include 'includes/chatbot.php'; ?>
```

---

### Method 3: CDN/External Hosting (For Multiple Sites)

If you want to use the chatbot on multiple domains:

1. Host files on a CDN (Cloudflare, AWS S3, etc.)
2. Update CORS headers to allow cross-origin requests
3. Reference via full URL:

```html
<link rel="stylesheet" href="https://cdn.yourdomain.com/kicks-assistant.css">
<script src="https://cdn.yourdomain.com/kicks-assistant.js"></script>
```

---

## 🎨 Customization Guide

### Changing Brand Colors

Edit `styles.css` at the top (lines 5-14):

```css
:root {
    /* Update these hex values */
    --primary-orange: #FF6B35;    /* Main brand color */
    --secondary-orange: #FF8C61;  /* Hover states */
    --dark-bg: #1A1A1A;           /* Header background */
    --text-dark: #1A1A1A;         /* Text color */
    --text-muted: #6B6B6B;        /* Secondary text */
}
```

### Changing Bot Name & Avatar

Edit `script.js` (lines 9-11):

```javascript
const CONFIG = {
    botName: 'YourBotName',       // Change this
    botAvatarInitials: 'YB',      // Change this
    userAvatarInitials: 'You',
    // ...
};
```

### Updating Contact Information

Edit `script.js` (lines 14-17):

```javascript
// Contact information
email: 'youremail@yourdomain.com',
whatsapp: '+1234567890',
calendlyUrl: 'https://calendly.com/yourlink',
projectPlannerUrl: 'https://yourlink.com',
```

### Adding/Editing FAQs

Edit `script.js` in the `FAQ_DATABASE` object (lines 32-142):

```javascript
const FAQ_DATABASE = {
    // Add a new FAQ category
    yourCategory: {
        keywords: ['keyword1', 'keyword2', 'phrase'],
        response: `Your response text here`,
        quickReplies: ['Button 1', 'Button 2']  // Optional
    },
    
    // Edit existing FAQs
    services: {
        keywords: ['what do you do', 'services'],
        response: `Update this text...`,
        quickReplies: ['Learn more', 'Contact us']
    }
};
```

### Changing Welcome Message

Edit `script.js` (line 254):

```javascript
function initializeConversation() {
    const welcomeMessage = `Your custom welcome message here!`;
    // ...
}
```

### Adjusting Timing

Edit `script.js` (lines 20-21):

```javascript
// Timing (in milliseconds)
typingDelay: 1200,      // How long bot "types" (1200ms = 1.2s)
quickReplyDelay: 500,   // Delay before showing buttons
```

---

## 🤖 AI Integration Roadmap

The chatbot is **architecturally ready for AI integration**. Here's how to add it:

### Current State: Rule-Based
- Uses keyword matching in `findMatchingFAQ()`
- Predefined responses from `FAQ_DATABASE`
- Fast, predictable, no API costs

### Future State: AI-Powered

#### Option 1: OpenAI Integration

**Step 1:** Install OpenAI SDK (if using Node.js backend)
```bash
npm install openai
```

**Step 2:** Create API endpoint
```javascript
// api/chat.js (Next.js API route example)
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
    const { message, conversationHistory } = req.body;
    
    const systemPrompt = `You are KicksAssistant, a helpful chatbot for Odd Shoes...
    [Include FAQ_DATABASE as context]`;
    
    const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
            { role: "system", content: systemPrompt },
            ...conversationHistory,
            { role: "user", content: message }
        ]
    });
    
    res.json({ response: completion.choices[0].message.content });
}
```

**Step 3:** Update `script.js` (replace `processUserMessage` function)
```javascript
async function processUserMessage(message) {
    showTypingIndicator();
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: message,
                conversationHistory: getConversationContext()
            })
        });
        
        const data = await response.json();
        
        removeTypingIndicator();
        addMessage('bot', data.response);
        
    } catch (error) {
        removeTypingIndicator();
        addMessage('bot', 'Sorry, I'm having trouble connecting. Please try again.');
    }
}

function getConversationContext() {
    const messages = [];
    const messageElements = elements.chatMessages.querySelectorAll('.message');
    
    messageElements.forEach(msg => {
        const role = msg.classList.contains('bot') ? 'assistant' : 'user';
        const content = msg.querySelector('.message-bubble').textContent;
        messages.push({ role, content });
    });
    
    return messages.slice(-10); // Last 10 messages for context
}
```

#### Integration Points Marked in Code

Search for `"🤖 AI INTEGRATION POINT"` in `script.js` (around line 365) for detailed comments on where to add AI logic.

#### Recommended AI Providers:
1. **OpenAI GPT-4** - Most capable, best for complex conversations
2. **Anthropic Claude** - Great for longer context, ethical alignment
3. **Google Gemini** - Cost-effective alternative
4. **Open source models** - Self-hosted (Llama, Mistral via Ollama)

#### Hybrid Approach (Recommended):
- Keep rule-based for simple FAQs (fast, free)
- Use AI for complex/unclear questions
- Implement fallback chain: Rules → AI → Human escalation

---

## 📊 Managing Contact Data

### Viewing Captured Contacts

#### Method 1: Browser Console
```javascript
// Open DevTools (F12) and type:
OddShoesChat.getContacts()

// This returns an array of all captured contacts:
// [
//   {
//     type: "email",
//     value: "user@example.com",
//     timestamp: "2026-02-28T10:30:00.000Z",
//     source: "KicksAssistant Chatbot"
//   },
//   ...
// ]
```

#### Method 2: LocalStorage Inspector
1. Open DevTools (F12)
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Expand **Local Storage** → Your domain
4. Find key: `oddshoes_contact_info`

### Exporting Contact Data

Add this to your browser console:

```javascript
// Export as JSON
const contacts = OddShoesChat.getContacts();
console.log(JSON.stringify(contacts, null, 2));

// Or download as CSV
function exportContactsCSV() {
    const contacts = OddShoesChat.getContacts();
    const csv = [
        ['Type', 'Value', 'Timestamp', 'Source'],
        ...contacts.map(c => [c.type, c.value, c.timestamp, c.source])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'odd-shoes-contacts.csv';
    a.click();
}

exportContactsCSV();
```

### Integrating with Backend/CRM

To send contact data to your server automatically:

**Option A: Webhook (Recommended)**

Edit `script.js` in the `saveContactInfo()` function (around line 713):

```javascript
function saveContactInfo(type, value) {
    const contactInfo = {
        type: type,
        value: value,
        timestamp: new Date().toISOString(),
        source: 'KicksAssistant Chatbot'
    };
    
    // Save to localStorage (keep this)
    const existingContacts = JSON.parse(localStorage.getItem(CONFIG.storageKeys.contactInfo) || '[]');
    existingContacts.push(contactInfo);
    localStorage.setItem(CONFIG.storageKeys.contactInfo, JSON.stringify(existingContacts));
    
    // NEW: Send to your backend
    fetch('https://yourdomain.com/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactInfo)
    }).catch(err => console.error('Failed to sync contact:', err));
    
    console.log('📧 New Contact Captured:', contactInfo);
}
```

**Option B: Zapier/Make.com Integration**

1. Create a webhook in Zapier/Make
2. Add webhook URL to the fetch call above
3. Connect to Google Sheets, Airtable, HubSpot, etc.

**Option C: Email Notification**

Use a service like Formspree or EmailJS:

```javascript
// In saveContactInfo() function
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    contact_type: type,
    contact_value: value,
    timestamp: new Date().toLocaleString()
});
```

---

## 🐛 Troubleshooting

### Chatbot doesn't appear
- ✅ Check browser console for JavaScript errors
- ✅ Verify all file paths are correct
- ✅ Make sure script.js loads after the HTML widget
- ✅ Check z-index conflicts with other elements

### Styles look wrong
- ✅ Verify styles.css is loaded (check Network tab in DevTools)
- ✅ Check for CSS conflicts with your site's styles
- ✅ Try adding `!important` to critical styles
- ✅ Use a more specific selector (e.g., `#kicks-chat-widget .chat-toggle`)

### localStorage not working
- ✅ Check if cookies/storage are enabled in browser
- ✅ Test in non-incognito window
- ✅ Verify domain is not blocking localStorage
- ✅ Check browser console for storage quota errors

### Contact form validation issues
- ✅ Test with various email formats
- ✅ Check phone number validation regex (may need adjustment for your region)
- ✅ Verify error messages appear correctly

### Mobile display issues
- ✅ Add viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- ✅ Test on actual device (not just DevTools)
- ✅ Check for CSS overrides from your theme

### Bot doesn't respond
- ✅ Check FAQ_DATABASE keywords match user input
- ✅ Add more keywords to FAQ entries
- ✅ Verify `findMatchingFAQ()` logic is working
- ✅ Test with exact keyword phrases first

---

## 🎯 Next Steps

### Immediate (Week 1):
1. ✅ Test chatbot locally with team
2. ✅ Gather feedback on conversation flows
3. ✅ Deploy to staging site
4. ✅ Test on multiple devices/browsers

### Short-term (Month 1):
1. Monitor contact submissions
2. Refine FAQ responses based on actual questions
3. A/B test quick-reply buttons
4. Set up backend/CRM integration

### Long-term (3-6 months):
1. Add AI integration (OpenAI/Claude)
2. Implement analytics (track popular questions)
3. Add multilingual support
4. Create admin dashboard for managing responses

---

## 📞 Support

If you need help customizing or integrating this chatbot:

- **Email:** buildit@oddshoes.dev
- **Documentation:** This README
- **Code Comments:** Check script.js for detailed inline docs

---

## 📄 License & Credits

Built custom for **Odd Shoes** (https://www.oddshoes.dev/)  
Version: 1.0.0  
Created: February 2026

---

**🚀 Ready to deploy? Start with the [Testing Locally](#testing-locally) section above!**
