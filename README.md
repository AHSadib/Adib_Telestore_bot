# 📱 Telegram Cloud Drive

Personal cloud storage powered by Telegram Bot API - Upload, browse, download, and manage files directly from your browser!

🌐 **[Live Demo](https://your-domain.vercel.app)** (Deploy করার পর link update করো)

## ✨ Features

- 📤 **Upload Files** - Drag & drop or click to upload files
- 📁 **Browse Files** - View all your files in a beautiful grid layout
- ⬇️ **Download Files** - Download any file with one click
- 🗑️ **Delete Files** - Remove unwanted files
- 📊 **Storage Stats** - See total files and storage used
- 🎨 **Beautiful UI** - Modern, responsive design
- 🔒 **Private Storage** - Files stored in your personal Telegram chat
- 🌐 **Online Access** - Access from anywhere with internet

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/telegram-drive)

### Manual Deployment

1. **Fork/Clone this repository**
2. **Connect to Vercel**
3. **Add Environment Variables:**
   - `BOT_TOKEN` - Your Telegram Bot Token
   - `CHAT_ID` - Your Telegram Chat ID
4. **Deploy!**

📖 **[Full Deployment Guide](DEPLOY.md)**

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Create .env file with:
BOT_TOKEN=your_bot_token
CHAT_ID=your_chat_id

# Run locally
npm start
```

Open http://localhost:3000

## 📝 How to Get Bot Token & Chat ID

### Get Bot Token:
1. Open Telegram and search for [@BotFather](https://t.me/BotFather)
2. Send `/newbot` command
3. Follow instructions and get your token

### Get Chat ID:
1. Send a message to your bot
2. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Find `"chat":{"id":` - that's your Chat ID

## 📦 Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Vercel Serverless Functions (Node.js)
- **Storage**: Telegram Bot API
- **Hosting**: Vercel
- **API**: Axios, Form-Data

## 📱 Supported File Types

- 📄 Documents (PDF, DOCX, TXT, etc.)
- 🖼️ Images (JPG, PNG, GIF, etc.)
- 🎥 Videos (MP4, AVI, etc.)
- 🎵 Audio (MP3, WAV, etc.)
- 📦 Archives (ZIP, RAR, etc.)
- **Max Size**: 2GB per file (Telegram limit)

## 🔒 Security

- Bot token stored as environment variable
- Private Telegram chat - only you have access
- CORS enabled for your domain only
- No database - files stored in Telegram

## 🌟 Features Coming Soon

- [ ] Search functionality
- [ ] Folder organization
- [ ] File preview (images, PDFs)
- [ ] Share links with expiry
- [ ] Multiple chat support
- [ ] User authentication
- [ ] Dark mode
- [ ] Mobile app (PWA)

## 📸 Screenshots

(Add screenshots after deployment)

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

## 📄 License

MIT License - feel free to use this project!

## 📧 Contact

Created by **Adib Hasan** ([@Theron_sky](https://t.me/Theron_sky))

---

**⭐ Star this repo if you find it useful!**

---

## 🎯 Why Telegram as Storage?

- ✅ **Free unlimited storage** (up to 2GB per file)
- ✅ **Fast CDN delivery** worldwide
- ✅ **Private & secure** - your personal chat
- ✅ **No server costs** - Telegram handles everything
- ✅ **Built-in backup** - files safe in Telegram cloud
- ✅ **Multi-device sync** - access from phone, PC, anywhere

---

**Made with ❤️ for everyone who needs free cloud storage!**

