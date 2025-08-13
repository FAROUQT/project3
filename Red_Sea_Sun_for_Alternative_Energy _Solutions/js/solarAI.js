// Solar AI Application - Main JavaScript with API Integration
class SolarAIApp {
  constructor() {
    this.currentLanguage = 'en';
    this.isDarkMode = false;
    this.isTyping = false;
    
    // API Configuration for DeepSeek
    this.apiConfig = {
      baseURL: 'https://api.deepseek.com/v1', // DeepSeek API endpoint
      apiKey: 'sk-4dd121d737c64a3580b9d780d935f4c6', // ضع مفتاح DeepSeek API هنا
      model: 'deepseek-chat', // DeepSeek model
      maxTokens: 2000,
      temperature: 0.7
    };
    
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
    if (typeof updateLanguage === 'function') {
      updateLanguage(lang);
    }
    
    // Update welcome message in chat
    const welcomeMessage = document.querySelector('.ai-message .message-content p');
    if (welcomeMessage && typeof translations !== 'undefined') {
      const t = translations[lang] || translations.en;
      welcomeMessage.textContent = t.welcomeMessage;
    }
  }
  
  showWelcomeMessage() {
    // Welcome message is already in HTML, just ensure it's visible
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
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
      'solar-panels': 'Tell me about solar panels and their benefits',
      'installation': 'How does solar installation work?',
      'efficiency': 'What affects solar panel efficiency?',
      'costs': 'What are the costs of solar energy?',
      'maintenance': 'How do I maintain solar panels?',
      'battery': 'Tell me about battery storage for solar energy'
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
      .replace(/🔹/g, '<span style="color: var(--primary-solar); font-weight: bold;">🔹</span>'); // Highlight bullets
  }
  
  async generateAIResponse(query) {
    this.isTyping = true;
    
    // Add typing indicator
    this.addTypingIndicator();
    
    try {
      // Call API to get response
      const response = await this.callAPI(query);
      
      // Remove typing indicator
      this.removeTypingIndicator();
      
      // Add AI response with typing effect
      await this.addMessageWithTyping(response, 'ai');
      
    } catch (error) {
      console.error('API Error:', error);
      
      // Remove typing indicator
      this.removeTypingIndicator();
      
      // Show error message
      const errorMessage = this.getErrorMessage(error);
      this.addMessage(errorMessage, 'ai');
    }
    
    this.isTyping = false;
  }
  
  async callAPI(query) {
    // Prepare the system message for solar energy context
    const systemMessage = this.getSolarSystemPrompt();
    
    const requestBody = {
      model: this.apiConfig.model,
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: query }
      ],
      max_tokens: this.apiConfig.maxTokens,
      temperature: this.apiConfig.temperature
    };
    
    const response = await fetch(`${this.apiConfig.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiConfig.apiKey}`
      },
      body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.choices[0]?.message?.content || 'عذراً، لم أتمكن من الحصول على رد.';
  }
  
  getSolarSystemPrompt() {
    const prompts = {
      'ar': 'أنت مساعد ذكي متخصص في الطاقة الشمسية. قدم إجابات شاملة ومفيدة حول الألواح الشمسية، والتركيب، والكفاءة، والتكاليف، والصيانة. استخدم أمثلة عملية ونصائح مفيدة.',
      'en': 'You are an AI assistant specialized in solar energy. Provide comprehensive and helpful answers about solar panels, installation, efficiency, costs, and maintenance. Use practical examples and useful tips.',
      'es': 'Eres un asistente de IA especializado en energía solar. Proporciona respuestas completas y útiles sobre paneles solares, instalación, eficiencia, costos y mantenimiento. Usa ejemplos prácticos y consejos útiles.',
      'fr': 'Vous êtes un assistant IA spécialisé dans l\'énergie solaire. Fournissez des réponses complètes et utiles sur les panneaux solaires, l\'installation, l\'efficacité, les coûts et la maintenance. Utilisez des exemples pratiques et des conseils utiles.'
    };
    
    return prompts[this.currentLanguage] || prompts['en'];
  }
  
  getErrorMessage(error) {
    const errorMessages = {
      'ar': 'عذراً، حدث خطأ في الاتصال بالخدمة. يرجى المحاولة مرة أخرى.',
      'en': 'Sorry, there was an error connecting to the service. Please try again.',
      'es': 'Lo siento, hubo un error al conectar con el servicio. Por favor, inténtalo de nuevo.',
      'fr': 'Désolé, il y a eu une erreur de connexion au service. Veuillez réessayer.'
    };
    
    let message = errorMessages[this.currentLanguage] || errorMessages['en'];
    
    // Add specific error details if available
    if (error.message.includes('API key')) {
      const apiKeyErrors = {
        'ar': 'خطأ في مفتاح API. يرجى التحقق من إعدادات API.',
        'en': 'API key error. Please check your API settings.',
        'es': 'Error de clave API. Por favor, verifica tu configuración de API.',
        'fr': 'Erreur de clé API. Veuillez vérifier vos paramètres API.'
      };
      message = apiKeyErrors[this.currentLanguage] || apiKeyErrors['en'];
    }
    
    return message;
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
  
  // Method to update API configuration
  updateAPIConfig(config) {
    this.apiConfig = { ...this.apiConfig, ...config };
  }
  
  // Method to test API connection
  async testAPIConnection() {
    try {
      const response = await this.callAPI('Hello');
      console.log('API connection successful');
      return true;
    } catch (error) {
      console.error('API connection failed:', error);
      return false;
    }
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize the Solar AI App
  const app = new SolarAIApp();
  
  // Make app globally available for configuration
  window.solarAIApp = app;
  
  // Add some interactive enhancements
  addInteractiveEnhancements();
  
  // Example of how to update API configuration:
  // app.updateAPIConfig({
  //   baseURL: 'https://your-api-endpoint.com/v1',
  //   apiKey: 'your-actual-api-key',
  //   model: 'your-model-name'
  // });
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
  
  // Add CSS for floating animation and other enhancements
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-10px) scale(1.05); }
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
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
    
    .topic-button {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .company-logo, .ai-logo {
      transition: all 0.3s ease;
    }
    
    /* Loading animation */
    .loading {
      width: 20px;
      height: 20px;
      border: 2px solid #f3f3f3;
      border-top: 2px solid var(--primary-solar, #ff6b35);
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto;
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
      background: var(--primary-solar, #ff6b35);
      border-radius: 4px;
    }
    
    .chat-messages::-webkit-scrollbar-thumb:hover {
      background: var(--secondary-solar, #ffa500);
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
      outline: 2px solid var(--primary-solar, #ff6b35);
      outline-offset: 2px;
    }
    
    /* Message animations */
    .message {
      animation: slideInUp 0.5s ease-out;
    }
    
    /* Error message styling */
    .message.ai-message .message-content p {
      position: relative;
    }
    
    /* API connection status indicator */
    .api-status {
      position: fixed;
      top: 10px;
      right: 10px;
      padding: 5px 10px;
      border-radius: 5px;
      font-size: 12px;
      z-index: 1000;
    }
    
    .api-status.connected {
      background: #4CAF50;
      color: white;
    }
    
    .api-status.disconnected {
      background: #f44336;
      color: white;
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
      const languageSelect = document.getElementById('languageSelect');
      if (languageSelect) languageSelect.focus();
    }
    
    // Ctrl/Cmd + T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
      e.preventDefault();
      const themeToggle = document.getElementById('themeToggle');
      if (themeToggle) themeToggle.click();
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
        background: var(--primary-solar, #ff6b35);
        color: white;
      }
    `;
    document.head.appendChild(touchStyle);
  }
}

// Utility function to help users configure the API
function configureSolarAI(config) {
  if (window.solarAIApp) {
    window.solarAIApp.updateAPIConfig(config);
    console.log('Solar AI API configuration updated');
  } else {
    console.warn('Solar AI App not initialized yet');
  }
}

// Example usage for DeepSeek API:
// configureSolarAI({
//   baseURL: 'https://api.deepseek.com/v1',
//   apiKey: 'sk-your-deepseek-api-key',
//   model: 'deepseek-chat'
// });

// Alternative models available:
// - deepseek-chat (recommended for conversations)
// - deepseek-coder (for coding tasks)
// - deepseek-reasoner (for complex reasoning)