#!/bin/bash

# 🚀 Скрипт для швидкого деплою Mathema AI Tutor

echo "🎓 Mathema AI Tutor - Деплой прототипу"
echo "========================================"
echo ""

# Кольори для виводу
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}Виберіть спосіб деплою:${NC}"
echo ""
echo "1) 🌟 Netlify (рекомендовано - найпростіше)"
echo "2) 🚀 Vercel (швидко і надійно)"
echo "3) 📦 Створити ZIP для надсилання"
echo "4) 🔗 ngrok (тимчасове посилання)"
echo "5) 📊 GitHub Pages (потрібен Git репозиторій)"
echo ""
read -p "Ваш вибір (1-5): " choice

case $choice in
  1)
    echo ""
    echo -e "${GREEN}🌟 Деплой на Netlify${NC}"
    echo "Встановлюємо Netlify CLI..."
    
    if ! command -v netlify &> /dev/null
    then
        npm install -g netlify-cli
    else
        echo "Netlify CLI вже встановлено ✅"
    fi
    
    echo ""
    echo "Розгортаємо ваш прототип..."
    netlify deploy --prod
    
    echo ""
    echo -e "${GREEN}✅ Готово! Скопіюйте посилання вище і поділіться з друзями!${NC}"
    ;;
    
  2)
    echo ""
    echo -e "${GREEN}🚀 Деплой на Vercel${NC}"
    echo "Встановлюємо Vercel CLI..."
    
    if ! command -v vercel &> /dev/null
    then
        npm install -g vercel
    else
        echo "Vercel CLI вже встановлено ✅"
    fi
    
    echo ""
    echo "Розгортаємо ваш прототип..."
    vercel --prod
    
    echo ""
    echo -e "${GREEN}✅ Готово! Скопіюйте посилання вище і поділіться з друзями!${NC}"
    ;;
    
  3)
    echo ""
    echo -e "${GREEN}📦 Створення ZIP архіву${NC}"
    cd ..
    zip -r mathema-prototype.zip mathema/ -x "*.git*" -x "*node_modules*" -x "*.DS_Store"
    echo ""
    echo -e "${GREEN}✅ ZIP файл створено: mathema-prototype.zip${NC}"
    echo "Розташування: $(pwd)/mathema-prototype.zip"
    echo ""
    echo "Тепер ви можете надіслати цей файл через:"
    echo "  • Email"
    echo "  • Google Drive / Dropbox"
    echo "  • Telegram / WhatsApp"
    echo "  • WeTransfer (wetransfer.com)"
    ;;
    
  4)
    echo ""
    echo -e "${GREEN}🔗 Запуск ngrok${NC}"
    
    if ! command -v ngrok &> /dev/null
    then
        echo -e "${YELLOW}⚠️  ngrok не встановлено${NC}"
        echo "Встановіть його командою:"
        echo "  brew install ngrok"
        echo ""
        echo "Або завантажте з: https://ngrok.com/download"
        exit 1
    fi
    
    echo "Запускаємо локальний сервер на порті 8000..."
    cd /Users/maksymtsurkan/Documents/mathema
    
    # Перевіряємо чи порт вже зайнятий
    if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
        echo "Сервер вже запущено на порті 8000 ✅"
    else
        python3 -m http.server 8000 > /dev/null 2>&1 &
        SERVER_PID=$!
        echo "Сервер запущено (PID: $SERVER_PID) ✅"
    fi
    
    echo ""
    echo "Запускаємо ngrok..."
    echo -e "${YELLOW}Натисніть Ctrl+C щоб зупинити${NC}"
    echo ""
    ngrok http 8000
    ;;
    
  5)
    echo ""
    echo -e "${GREEN}📊 GitHub Pages${NC}"
    echo ""
    
    if [ -d ".git" ]; then
        echo "Git репозиторій вже існує ✅"
    else
        echo "Ініціалізація Git репозиторію..."
        git init
        git add .
        git commit -m "Initial commit: Mathema AI Tutor prototype"
        echo ""
    fi
    
    echo -e "${BLUE}Наступні кроки:${NC}"
    echo ""
    echo "1. Створіть новий репозиторій на GitHub:"
    echo "   https://github.com/new"
    echo ""
    echo "2. Виконайте ці команди:"
    echo -e "${YELLOW}   git remote add origin https://github.com/USERNAME/mathema-prototype.git${NC}"
    echo -e "${YELLOW}   git branch -M main${NC}"
    echo -e "${YELLOW}   git push -u origin main${NC}"
    echo ""
    echo "3. В налаштуваннях репозиторію увімкніть GitHub Pages:"
    echo "   Settings → Pages → Source: main → Save"
    echo ""
    echo "4. Ваш сайт буде доступний за адресою:"
    echo "   https://USERNAME.github.io/mathema-prototype/"
    ;;
    
  *)
    echo -e "${YELLOW}⚠️  Невірний вибір${NC}"
    exit 1
    ;;
esac

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}📱 Не забудьте створити QR код для зручності!${NC}"
echo "   https://www.qr-code-generator.com"
echo ""
echo -e "${BLUE}📖 Детальні інструкції: SHARING_GUIDE.md${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

