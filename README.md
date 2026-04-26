# SupportGenie

SupportGenie is a simple customer-support chatbot demo built with React and Vite.

## Features

- Floating chat toggle button
- Guided conversation flow to collect:
  - Name
  - Email
  - Phone number
- Quick action options after onboarding:
  - About Us
  - Book Appointment
  - Contact Info

## Tech Stack

- React
- Vite
- JavaScript (ES Modules)
- CSS

## Project Structure

```text
SupportGenie/
├── index.html              # Standalone HTML prototype snippet
└── chatbot-app/            # Main React + Vite app
    ├── index.html
    ├── package.json
    ├── public/
    └── src/
        ├── app.jsx
        ├── chatbot.css
        ├── chatbot.jsx
        ├── main.jsx
        └── style.css
```

## Getting Started

### 1. Go to the app directory

```bash
cd chatbot-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in your browser.

## Available Scripts

Run these inside `chatbot-app`:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## How It Works

1. User opens the chat widget.
2. Bot asks for name, then email, then phone number.
3. Bot presents support options.
4. User clicks an option and receives a canned response.

## Notes

- The main app is in `chatbot-app`.
- The root `index.html` is a standalone prototype-style version of the chatbot UI logic.
