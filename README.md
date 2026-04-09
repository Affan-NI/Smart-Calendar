# Smart Calendar

A clean and responsive frontend web application for managing calendar events, tasks, and notes. Smart Calendar includes a modern dashboard layout, scheduling tools, and email reminders powered by EmailJS.

## ✨ Description

Smart Calendar helps users organize tasks and schedule events with a simple interactive calendar interface. The app supports notes, date/time task scheduling, and email reminders, all presented in a responsive dashboard for desktop and mobile.

## ✅ Features

- Interactive calendar view for daily and monthly planning
- Task and notes management system
- Date and time-based task scheduling
- Email reminders using EmailJS
- Responsive design for mobile and desktop
- Clean, modern dashboard layout

## 🛠️ Tech Stack

- React.js
- Tailwind CSS
- EmailJS

## 🚀 Installation

1. Clone the repository

```bash
git clone https://github.com/Affan-NI/smart-calendar.git
cd smart-calendar
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

## 🔧 Environment Variables

Create a `.env` file in the project root with the required EmailJS values.

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## 📁 Folder Structure

```
src/
  main.tsx
  app/
    App.tsx
    components/
    hooks/
    pages/
    services/
    styles/
```

## 🚧 Future Improvements

- Add user authentication
- Sync events with external calendars
- Improve reminder customization
- Add recurring task support
- Add dark mode

## 👤 Author

Smart Calendar created by Affan.
