# Tutor Landing Page

A clean, mobile-responsive React landing page for a private tutor offering individual/group lessons in math and programming.

## Features

- ✨ React + Vite for fast development
- 🎨 Tailwind CSS for styling
- 🌍 Multilingual support (Ukrainian default, English)
- 🎭 Framer Motion animations
- 📱 Fully responsive design
- 🧪 Unit tests with Vitest

## Quick Start

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Or use the script:
```bash
# Windows
.\run_dev.bat

# Linux/Mac
./run_dev.sh
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Run Tests

```bash
npm test
```

Or with UI:
```bash
npm run test:ui
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Benefits.jsx
│   ├── CTA.jsx
│   ├── Footer.jsx
│   └── LandingPage.jsx
├── contexts/           # React contexts
│   └── LanguageContext.jsx
├── translations/       # Translation strings
│   └── index.js
├── test/              # Test setup
│   └── setup.js
└── main.jsx          # Entry point
```

## Configuration

### Update Contact Information

Edit `src/components/CTA.jsx` and replace the placeholder values:

```javascript
const CONTACT_INFO = {
  telegram: 'https://t.me/your_username', // Replace with actual Telegram
  viber: 'viber://chat?number=%2B380XXXXXXXXX', // Replace with phone
  phone: 'tel:+380XXXXXXXXX', // Replace with phone number
}
```

## Technologies

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Vitest** - Testing framework

## License

MIT
