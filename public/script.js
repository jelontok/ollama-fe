class OllamaChat {
    constructor() {
        this.messagesContainer = document.getElementById('messages');
        this.form = document.getElementById('chat-form');
        this.promptInput = document.getElementById('prompt-input');
        this.sendBtn = document.getElementById('send-btn');
        this.clearBtn = document.getElementById('clear-btn');
        this.modelSelect = document.getElementById('model-select');
        this.thinkingIndicator = document.getElementById('thinking-indicator');
        
        this.init();
    }

    // Simple markdown to HTML parser
    parseMarkdown(text) {
        // Escape HTML first to prevent XSS
        text = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        
        // Replace headers
        text = text.replace(/^### (.*$)/gm, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>');
        text = text.replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-4 mb-2">$1</h2>');
        text = text.replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>');
        
        // Replace bold text
        text = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>');
        
        // Replace italic text (but not bold)
        text = text.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em class="italic">$1</em>');
        
        // Replace inline code
        text = text.replace(/`([^`]+)`/g, '<code class="bg-gray-200 px-1 py-0.5 rounded text-sm font-mono">$1</code>');
        
        // Replace code blocks
        text = text.replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-800 text-white p-3 rounded-lg my-2 overflow-x-auto"><code class="text-green-400">$1</code></pre>');
        
        // Replace bullet points
        text = text.replace(/^\* (.*$)/gm, '<li class="ml-4 mb-1">• $1</li>');
        text = text.replace(/^- (.*$)/gm, '<li class="ml-4 mb-1">• $1</li>');
        
        // Replace numbered lists
        text = text.replace(/^(\d+)\. (.*$)/gm, '<li class="ml-4 mb-1 list-decimal list-inside">$2</li>');
        
        // Wrap consecutive list items in appropriate tags
        text = text.replace(/((?:<li class="ml-4 mb-1">• .*<\/li>\s*)+)/g, '<ul class="my-2 space-y-1">$1</ul>');
        text = text.replace(/((?:<li class="ml-4 mb-1 list-decimal list-inside">.*<\/li>\s*)+)/g, '<ol class="my-2 space-y-1 ml-4">$1</ol>');
        
        // Replace line breaks with paragraphs
        text = text.split('\n\n').map(paragraph => {
            if (paragraph.trim() && !paragraph.includes('<h') && !paragraph.includes('<ul') && !paragraph.includes('<ol') && !paragraph.includes('<pre>')) {
                return `<p class="mb-3">${paragraph.replace(/\n/g, '<br>')}</p>`;
            }
            return paragraph.replace(/\n/g, '<br>');
        }).join('\n\n');
        
        return text;
    }

    init() {
        this.loadModels();
        this.setupEventListeners();
        this.clearMessages();
    }

    setupEventListeners() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.sendMessage();
        });

        this.clearBtn.addEventListener('click', () => {
            this.clearMessages();
        });

        // Handle Enter key for submission and Shift+Enter for new line
        this.promptInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey) {
                // Enter only: Send message
                e.preventDefault();
                this.sendMessage();
            }
            // Shift+Enter: Allow default behavior (new line)
            // Ctrl+Enter: Alternative send method
            if (e.ctrlKey && e.key === 'Enter') {
                e.preventDefault();
                this.sendMessage();
            }
        });
    }

    async loadModels() {
        try {
            const response = await fetch('/api/models');
            const data = await response.json();
            
            if (data.models && data.models.length > 0) {
                this.modelSelect.innerHTML = '';
                data.models.forEach(model => {
                    const option = document.createElement('option');
                    option.value = model.name;
                    option.textContent = model.name;
                    this.modelSelect.appendChild(option);
                });
            }
        } catch (error) {
            console.error('Failed to load models:', error);
        }
    }

    async sendMessage() {
        const prompt = this.promptInput.value.trim();
        if (!prompt) return;

        const model = this.modelSelect.value;
        
        // Disable input while processing
        this.setLoading(true);
        
        // Add user message
        this.addMessage('user', prompt);
        
        // Clear input
        this.promptInput.value = '';

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt, model }),
            });

            const data = await response.json();

            if (data.error) {
                this.addMessage('error', data.error);
            } else {
                this.addMessage('assistant', data.response);
            }
        } catch (error) {
            this.addMessage('error', 'Network error: ' + error.message);
        } finally {
            this.setLoading(false);
        }
    }

    addMessage(type, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `mb-4 p-3 rounded-lg ${this.getMessageStyle(type)}`;
        
        const header = document.createElement('div');
        header.className = 'font-semibold mb-2 text-sm';
        header.textContent = this.getMessageHeader(type);
        
        const body = document.createElement('div');
        if (type === 'assistant') {
            body.className = 'prose prose-sm max-w-none';
            body.innerHTML = this.parseMarkdown(content);
        } else {
            body.className = 'whitespace-pre-wrap';
            body.textContent = content;
        }
        
        messageDiv.appendChild(header);
        messageDiv.appendChild(body);
        
        // Remove initial placeholder if it exists
        if (this.messagesContainer.children.length === 1 && 
            this.messagesContainer.firstElementChild.classList.contains('text-gray-500')) {
            this.messagesContainer.innerHTML = '';
        }
        
        this.messagesContainer.appendChild(messageDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    getMessageStyle(type) {
        switch (type) {
            case 'user':
                return 'bg-blue-100 border-l-4 border-blue-500';
            case 'assistant':
                return 'bg-green-100 border-l-4 border-green-500';
            case 'error':
                return 'bg-red-100 border-l-4 border-red-500';
            default:
                return 'bg-gray-100';
        }
    }

    getMessageHeader(type) {
        switch (type) {
            case 'user':
                return 'You';
            case 'assistant':
                return 'Assistant';
            case 'error':
                return 'Error';
            default:
                return 'System';
        }
    }

    clearMessages() {
        this.messagesContainer.innerHTML = `
            <div class="text-gray-500 text-center">
                Start a conversation with your LLM model...
            </div>
        `;
    }

    setLoading(loading) {
        this.sendBtn.disabled = loading;
        this.promptInput.disabled = loading;
        
        if (loading) {
            this.sendBtn.textContent = 'Sending...';
            this.sendBtn.classList.add('opacity-50', 'cursor-not-allowed');
            this.thinkingIndicator.classList.remove('hidden');
        } else {
            this.sendBtn.textContent = 'Send Message';
            this.sendBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            this.thinkingIndicator.classList.add('hidden');
        }
    }
}

// Initialize the chat when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new OllamaChat();
});