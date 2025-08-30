# 🚀 Ollama Frontend App

> A simple Node.js frontend for interacting with your local Ollama LLM models

---

## ✨ Features

- 🎨 **Clean, responsive UI** with Tailwind CSS
- 💬 **Chat interface** with message history
- 📋 **Model selection dropdown** - automatically detects installed models
- ⚡ **Real-time communication** with Ollama
- 🛡️ **Error handling** and loading states
- 🔄 **Auto-scroll** message container
- ⌨️ **Keyboard shortcuts** (Enter to send, Shift+Enter for new line)
- 📝 **Markdown parsing** - converts LLM responses to formatted HTML
- 🎯 **Thinking indicator** - animated spinner shows when model is processing
- 📱 **Responsive design** - works on desktop, tablet, and mobile

---

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js** (v14 or higher)
- **Ollama** installed and running locally
- At least one **LLM model** downloaded (e.g., llama2, mistral, codellama)

---

## 🚀 Quick Start

### 1. Clone or Download
```bash
# Navigate to your desired directory
cd /path/to/your/projects

# If cloning from git:
git clone <repository-url>
cd ollama-fe

# Or if you downloaded/created the files:
cd ollama-fe
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Ollama (if not running)
```bash
ollama serve
```

### 4. Download a Model (if needed)
```bash
# Popular models to try:
ollama pull llama2
ollama pull mistral
ollama pull codellama
```

### 5. Start the Application
```bash
npm start
```

### 6. Open in Browser
Navigate to `http://localhost:3000` and start chatting!

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in textarea |
| `Ctrl + Enter` | Alternative send (power users) |

---

## 🎨 Markdown Support

The app automatically converts LLM responses from markdown to formatted HTML:

- **Headers**: `# ## ###` → Styled headings
- **Bold**: `**text**` → **Bold text**
- **Italic**: `*text*` → *Italic text*
- **Code**: `` `code` `` → Inline code blocks
- **Code blocks**: `` ```code``` `` → Syntax-highlighted blocks
- **Lists**: `- item` or `* item` → Bullet points
- **Numbered lists**: `1. item` → Numbered lists

---

## ⚙️ Configuration

### Environment Variables
- `PORT` - Server port (default: 3000)
- `OLLAMA_URL` - Ollama API endpoint (default: http://localhost:11434)

### Customization
- **Models**: Automatically detected from your Ollama installation
- **Styling**: Modify Tailwind classes in `public/index.html`
- **Behavior**: Update JavaScript logic in `public/script.js`

---

## 📁 Project Structure

```
ollama-fe/
├── 📄 package.json          # Dependencies and npm scripts
├── 🖥️ server.js             # Express.js backend server
├── 📖 README.md             # This documentation
├── 🚫 .gitignore            # Git ignore rules
└── 📁 public/
    ├── 🌐 index.html         # Frontend HTML with Tailwind CSS
    └── ⚡ script.js          # Client-side JavaScript for chat functionality
```

---

## 🔧 Development

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

---

## 🐛 Troubleshooting

### Common Issues

**❌ "Failed to get response from Ollama"**
- Ensure Ollama is running: `ollama serve`
- Check if Ollama is accessible: `curl http://localhost:11434/api/tags`

**❌ "No models available"**
- Install a model: `ollama pull llama2`
- List installed models: `ollama list`

**❌ Port already in use**
- Change port: `PORT=3001 npm start`
- Kill process using port 3000: `lsof -ti:3000 | xargs kill -9` (macOS/Linux)

**❌ Connection refused**
- Verify Ollama is running on port 11434
- Check firewall settings
- Try restarting Ollama service

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. 🍴 Fork the repository
2. 🌟 Create a feature branch
3. 💻 Make your changes
4. 🧪 Test thoroughly
5. 📝 Submit a pull request

---

## 📄 License

This project is licensed under the **MIT License**.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

---

## 🙏 Acknowledgments

- **Ollama** - For providing the excellent local LLM platform
- **Tailwind CSS** - For the beautiful, utility-first CSS framework
- **Express.js** - For the simple and flexible web framework

---

## 📞 Support

If you encounter any issues or have questions:

1. 📋 Check the [Troubleshooting](#-troubleshooting) section
2. 📚 Review [Ollama documentation](https://ollama.ai/)
3. 🐛 Open an issue on GitHub

---

**Made with ❤️ for the local AI community**