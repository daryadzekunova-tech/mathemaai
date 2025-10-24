// Page Navigation
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function selectRole(role) {
    if (role === 'student') {
        showPage('student-page');
    } else if (role === 'parent') {
        showPage('parent-page');
    }
}

function handleLogin(event) {
    event.preventDefault();
    // For demo purposes, redirect to student page
    showPage('student-page');
}

// Student Section Navigation
function showStudentSection(sectionId) {
    const sections = document.querySelectorAll('#student-page .content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    const navItems = document.querySelectorAll('#student-page .nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    event.target.closest('.nav-item')?.classList.add('active');
}

// Parent Section Navigation
function showParentSection(sectionId) {
    const sections = document.querySelectorAll('#parent-page .content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    const navItems = document.querySelectorAll('#parent-page .nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    event.target.closest('.nav-item')?.classList.add('active');
}

// Chat Functionality
function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (message) {
        addMessageToChat(message, 'user');
        input.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            simulateAIResponse(message);
        }, 1000);
    }
}

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addMessageToChat(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'ai' ? '🤖' : '👨‍🎓';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const p = document.createElement('p');
    p.textContent = text;
    content.appendChild(p);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function simulateAIResponse(userMessage) {
    const responses = {
        'homework': 'Чудово! Давай розглянемо твоє домашнє завдання. Можеш надіслати фото задачі або описати її текстом?',
        'practice': 'Супер! Я бачу, що ти вже добре розумієш лінійні рівняння. Почнемо з кількох задач на квадратні рівняння?',
        'explain': 'Звичайно! Яку саме тему ти хочеш краще зрозуміти?',
        'default': 'Розумію! Давай крок за кроком розберемо це питання. Спочатку поясни, що саме тобі незрозуміло?'
    };
    
    let response = responses.default;
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('домаш') || lowerMessage.includes('завдан')) {
        response = responses.homework;
    } else if (lowerMessage.includes('тренува') || lowerMessage.includes('практик')) {
        response = responses.practice;
    } else if (lowerMessage.includes('поясни') || lowerMessage.includes('що таке')) {
        response = responses.explain;
    }
    
    addMessageToChat(response, 'ai');
}

function addQuickMessage(type) {
    const messages = {
        'homework': 'Допоможи мені з домашнім завданням',
        'practice': 'Хочу попрактикуватися',
        'explain': 'Поясни мені цю тему'
    };
    
    const message = messages[type];
    if (message) {
        addMessageToChat(message, 'user');
        setTimeout(() => {
            simulateAIResponse(type);
        }, 1000);
    }
}

function uploadPhoto() {
    addMessageToChat('📷 Фото задачі завантажено', 'user');
    setTimeout(() => {
        addMessageToChat('Бачу! Це задача на квадратні рівняння. Давай розв\'яжемо її разом. Спочатку, що нам потрібно зробити першим кроком?', 'ai');
    }, 1500);
}

function drawMath() {
    addMessageToChat('✏️ Відкрито інструмент для малювання', 'user');
    setTimeout(() => {
        addMessageToChat('Чудово! Намалюй свою задачу, і я допоможу тобі з нею розібратися.', 'ai');
    }, 1000);
}

// Learning Plan Functions
function addMaterials() {
    alert('📚 Відкривається вікно додавання матеріалів...\n\nТут ти зможеш:\n• Завантажити файли\n• Додати посилання\n• Створити власні нотатки');
}

function continueModule() {
    showStudentSection('chat');
    setTimeout(() => {
        addMessageToChat('Продовжуємо вивчення квадратних рівнянь! Готовий до наступної задачі?', 'ai');
    }, 500);
}

// Practice Functions
function startPractice(category) {
    const categoryNames = {
        'algebra': 'Алгебра',
        'geometry': 'Геометрія',
        'word-problems': 'Текстові задачі'
    };
    
    showStudentSection('chat');
    setTimeout(() => {
        addMessageToChat(`Почнемо тренування з категорії "${categoryNames[category]}"! Ось перша задача:\n\nРозв'яжи рівняння: 2x + 5 = 15`, 'ai');
    }, 500);
}

function startInitialTest() {
    addMessageToChat('Початковий тест допоможе визначити твій рівень. Готовий почати?', 'ai');
    
    setTimeout(() => {
        const testMessage = document.createElement('div');
        testMessage.className = 'message ai-message';
        testMessage.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <p><strong>Питання 1 з 10:</strong></p>
                <p>Розв'яжи рівняння: 3x - 7 = 14</p>
                <div class="quick-actions">
                    <button class="quick-btn" onclick="checkAnswer('7')">x = 7</button>
                    <button class="quick-btn" onclick="checkAnswer('5')">x = 5</button>
                    <button class="quick-btn" onclick="checkAnswer('21')">x = 21</button>
                </div>
            </div>
        `;
        document.getElementById('chat-messages').appendChild(testMessage);
        document.getElementById('chat-messages').scrollTop = document.getElementById('chat-messages').scrollHeight;
    }, 1000);
}

function checkAnswer(answer) {
    if (answer === '7') {
        addMessageToChat('x = 7', 'user');
        setTimeout(() => {
            addMessageToChat('✅ Правильно! Чудова робота! Переходимо до наступного питання.', 'ai');
        }, 800);
    } else {
        addMessageToChat(`x = ${answer}`, 'user');
        setTimeout(() => {
            addMessageToChat('Не зовсім. Давай подумаємо разом:\n3x - 7 = 14\n3x = 14 + 7\n3x = 21\nx = 7\n\nСпробуй ще раз!', 'ai');
        }, 800);
    }
}

// Parent Functions
function addPracticeTask() {
    showParentSection('materials');
    setTimeout(() => {
        alert('✅ Додано рекомендоване завдання:\n"Квадратні рівняння - додаткова практика (15 задач)"\n\nОлексій побачить це завдання у своєму плані навчання.');
    }, 300);
}

function uploadMaterial() {
    alert('📤 Завантаження матеріалу...\n\nВи можете додати:\n• PDF файли\n• Фотографії задач\n• Посилання на ресурси\n• Власні нотатки\n\nМатеріал буде доступний вашій дитині в розділі "План навчання"');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Show landing page by default
    showPage('landing-page');
    
    // Add demo data to chat on student page load
    const studentPage = document.getElementById('student-page');
    if (studentPage) {
        // Chat is pre-loaded with initial message in HTML
    }
});

// Handle navigation clicks
document.addEventListener('click', (e) => {
    // Prevent default only for hash links
    if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
        e.preventDefault();
    }
});

// Demo: Add some interactivity to module cards
document.addEventListener('DOMContentLoaded', () => {
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach(card => {
        if (card.classList.contains('in-progress')) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn-small')) {
                    continueModule();
                }
            });
        }
    });
});

// Smooth scrolling for chat
function scrollChatToBottom() {
    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Achievement notification (demo)
function showAchievement(title, description) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 300px;
        animation: slideIn 0.5s ease;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <div style="font-size: 32px;">🏆</div>
            <div>
                <strong style="display: block; margin-bottom: 4px;">${title}</strong>
                <span style="font-size: 14px; color: #6b7280;">${description}</span>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Demo: Trigger achievement after some time on practice
let practiceStartTime = null;

function startPracticeTimer() {
    practiceStartTime = Date.now();
}

// Optional: Add more interactive demos
console.log('🎓 Mathema AI Tutor - Інтерактивний прототип');
console.log('Натисни на будь-який елемент для взаємодії!');

