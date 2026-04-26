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
├── README.md
├── index.html
├── package.json
├── public/
├── src/
│   ├── App.jsx
│   ├── components/
│   │   └── Chatbot/
│   │       ├── Chatbot.css
│   │       └── Chatbot.jsx
│   ├── main.jsx
│   └── styles/
│       └── global.css
└── prototypes/
  └── vanilla-chatbot.html       # Standalone HTML prototype snippet
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in your browser.

## Available Scripts

Run these from the project root:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## How It Works

1. User opens the chat widget.
2. Bot asks for name, then email, then phone number.
3. Bot presents support options.
4. User clicks an option and receives a canned response.

## Notes

- The main app runs directly from the repository root.
- The prototype HTML version is in `prototypes/vanilla-chatbot.html`.
