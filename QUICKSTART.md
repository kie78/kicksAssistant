# 🚀 Quick Start Guide - KicksAssistant

## Test Locally (2 minutes)

### 1. Open in Browser
```bash
cd /home/el/oddShoes
python3 -m http.server 8000
```
Open: http://localhost:8000

### 2. Test Features
- Click orange chat icon (bottom-right)
- Try quick replies: "What do you do?", "Start an MVP"
- Submit contact info (stored in localStorage)
- Check console for captured contacts

### 3. View Captured Data
Open browser console (F12) and type:
```javascript
OddShoesChat.getContacts()
```

---

## Deploy to Your Website

### Copy this code before `</body>` tag:

```html
<!-- KicksAssistant Chatbot -->
<link rel="stylesheet" href="/path/to/styles.css">

<!-- Copy the full HTML widget from index.html lines 15-78 -->

<script src="/path/to/script.js"></script>
```

**That's it!** 🎉

---

## Customize

**Colors**: Edit `styles.css` lines 5-14  
**Bot Name**: Edit `script.js` lines 9-11  
**FAQs**: Edit `script.js` lines 32-142  
**Contact Info**: Edit `script.js` lines 14-17  

---

📖 **Full documentation:** See [README.md](README.md)
