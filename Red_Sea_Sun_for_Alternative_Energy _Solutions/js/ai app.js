// Solar AI Application - Main JavaScript
class SolarAIApp {
  constructor() {
    this.currentLanguage = 'en';
    this.isDarkMode = false;
    this.isTyping = false;
    
    this.init();
  }
  
  init() {
    this.bindEvents();
    this.loadThemePreference();
    this.showWelcomeMessage();
  }
  
  bindEvents() {
    // Language selector
    const languageSelect = document.getElementById('languageSelect');
    languageSelect.addEventListener('change', (e) => {
      this.changeLanguage(e.target.value);
    });
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
      this.toggleTheme();
    });
    
    // Chat input
    const chatInput = document.getElementById('chatInput');
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });
    
    // Send button
    const sendButton = document.getElementById('sendButton');
    sendButton.addEventListener('click', () => {
      this.sendMessage();
    });
    
    // Quick topic buttons
    const topicButtons = document.querySelectorAll('.topic-button');
    topicButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const topic = e.currentTarget.dataset.topic;
        this.handleQuickTopic(topic);
      });
    });
    
    // Auto-resize chat input
    chatInput.addEventListener('input', () => {
      this.autoResizeInput(chatInput);
    });
  }
  
  loadThemePreference() {
    const savedTheme = localStorage.getItem('solarAI-theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    }
  }
  
  saveThemePreference() {
    localStorage.setItem('solarAI-theme', this.isDarkMode ? 'dark' : 'light');
  }
  
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode');
    this.saveThemePreference();
    
    // Add smooth transition effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 300);
  }
  
  changeLanguage(lang) {
    this.currentLanguage = lang;
    updateLanguage(lang);
    
    // Update welcome message in chat
    const welcomeMessage = document.querySelector('.ai-message .message-content p');
    if (welcomeMessage) {
      const t = translations[lang] || translations.en;
      welcomeMessage.textContent = t.welcomeMessage;
    }
  }
  
  showWelcomeMessage() {
    // Welcome message is already in HTML, just ensure it's visible
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message || this.isTyping) return;
    
    // Add user message
    this.addMessage(message, 'user');
    
    // Clear input
    chatInput.value = '';
    this.autoResizeInput(chatInput);
    
    // Generate AI response
    this.generateAIResponse(message);
  }
  
  handleQuickTopic(topic) {
    if (this.isTyping) return;
    
    const topicQueries = {
      'solar-panels': 'Tell me about solar panels',
      'installation': 'How does solar installation work?',
      'efficiency': 'What affects solar panel efficiency?',
      'costs': 'What are the costs of solar energy?',
      'maintenance': 'How do I maintain solar panels?',
      'battery': 'Tell me about battery storage for solar'
    };
    
    const query = topicQueries[topic] || 'Tell me about solar energy';
    
    // Add user message
    this.addMessage(query, 'user');
    
    // Generate AI response
    this.generateAIResponse(query);
  }
  
  addMessage(content, type) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    if (type === 'ai') {
      // For AI messages, support markdown-like formatting
      messageContent.innerHTML = this.formatMessage(content);
    } else {
      messageContent.textContent = content;
    }
    
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  formatMessage(content) {
    // Simple markdown-like formatting
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
      .replace(/\n\n/g, '</p><p>') // Paragraphs
      .replace(/\n/g, '<br>') // Line breaks
      .replace(/^(.*)$/, '<p>$1</p>') // Wrap in paragraph
      .replace(/<p><\/p>/g, '') // Remove empty paragraphs
      .replace(/🔹/g, '<span style="color: var(--primary-solar); font-weight: bold;">🔹</span>') // Highlight bullets
      .replace(/☀️|🔧|📊|💰|🛠️|🔋|🏠|📋|⚡|🌡️|🧹|📐|🌳|📉|💳|🎯|📈|🔍|🛡️|📏/g, '<span style="font-size: 1.2em;">$&</span>'); // Larger emojis
  }
  
  async generateAIResponse(query) {
    this.isTyping = true;
    
    // Add typing indicator
    this.addTypingIndicator();
    
    // Simulate thinking time
    await this.delay(1000 + Math.random() * 2000);
    
    // Remove typing indicator
    this.removeTypingIndicator();
    
    // Generate response using Solar AI
    const response = solarAI.generateResponse(query, this.currentLanguage);
    
    // Add AI response with typing effect
    await this.addMessageWithTyping(response, 'ai');
    
    this.isTyping = false;
  }
  
  addTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.innerHTML = '<div class="loading"></div>';
    
    typingDiv.appendChild(messageContent);
    chatMessages.appendChild(typingDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }
  
  async addMessageWithTyping(content, type) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    
    // Typing effect
    const formattedContent = this.formatMessage(content);
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = formattedContent;
    const textContent = tempDiv.textContent || tempDiv.innerText;
    
    messageContent.innerHTML = '<p></p>';
    const paragraph = messageContent.querySelector('p');
    
    for (let i = 0; i < textContent.length; i++) {
      paragraph.textContent += textContent[i];
      chatMessages.scrollTop = chatMessages.scrollHeight;
      await this.delay(20); // Typing speed
    }
    
    // Replace with formatted content
    messageContent.innerHTML = formattedContent;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  autoResizeInput(input) {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  }
  
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize the Solar AI App
  const app = new SolarAIApp();
  
  // Add some interactive enhancements
  addInteractiveEnhancements();
});

function addInteractiveEnhancements() {
  // Add hover effects to topic buttons
  const topicButtons = document.querySelectorAll('.topic-button');
  topicButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'translateY(-3px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Add floating animation to logos
  const logos = document.querySelectorAll('.company-logo, .ai-logo');
  logos.forEach(logo => {
    logo.addEventListener('mouseenter', () => {
      logo.style.animation = 'float 2s ease-in-out infinite';
    });
    
    logo.addEventListener('mouseleave', () => {
      logo.style.animation = '';
    });
  });
  
  // Add CSS for floating animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-10px) scale(1.05); }
    }
    
    .topic-button {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .company-logo, .ai-logo {
      transition: all 0.3s ease;
    }
    
    /* Custom scrollbar for chat messages */
    .chat-messages::-webkit-scrollbar {
      width: 8px;
    }
    
    .chat-messages::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.1);
      border-radius: 4px;
    }
    
    .chat-messages::-webkit-scrollbar-thumb {
      background: var(--primary-solar);
      border-radius: 4px;
    }
    
    .chat-messages::-webkit-scrollbar-thumb:hover {
      background: var(--secondary-solar);
    }
    
    .dark-mode .chat-messages::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.1);
    }
    
    /* Smooth transitions for all interactive elements */
    button, select, input, .topic-button, .theme-toggle {
      transition: all 0.3s ease;
    }
    
    /* Focus styles for accessibility */
    button:focus, select:focus, input:focus {
      outline: 2px solid var(--primary-solar);
      outline-offset: 2px;
    }
    
    /* Loading animation improvements */
    .loading {
      animation: spin 1s linear infinite;
    }
    
    /* Message animations */
    .message {
      animation: slideInUp 0.5s ease-out;
    }
    
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
  
  // Add keyboard navigation support
  document.addEventListener('keydown', (e) => {
    // Escape key to clear chat input
    if (e.key === 'Escape') {
      const chatInput = document.getElementById('chatInput');
      if (chatInput === document.activeElement) {
        chatInput.blur();
      }
    }
    
    // Ctrl/Cmd + L to focus on language selector
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
      e.preventDefault();
      document.getElementById('languageSelect').focus();
    }
    
    // Ctrl/Cmd + T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
      e.preventDefault();
      document.getElementById('themeToggle').click();
    }
  });
  
  // Add touch support for mobile
  if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // Add touch-specific styles
    const touchStyle = document.createElement('style');
    touchStyle.textContent = `
      .touch-device .topic-button:hover {
        transform: none;
      }
      
      .touch-device .topic-button:active {
        transform: scale(0.95);
        background: var(--primary-solar);
        color: white;
      }
    `;
    document.head.appendChild(touchStyle);
  }
}

