# AI Email Generator

A full-stack application that leverages Google's Gemini AI to generate professional emails based on user input. Built with a modern **Next.js** frontend and a robust **Ruby on Rails 8** API backend.

## 🚀 Features

- **AI-Powered Generation**: Uses the Gemini Pro 1.5/Flash model to craft emails with specific tones (Professional, Friendly, Formal).
- **Clean & Modern UI**: A responsive, dark-themed interface built with Next.js 14 and CSS Modules.
- **Customizable Inputs**: Tailor emails by specifying recipient type, purpose, tone, and additional context.
- **Instant Copy**: Copy generated emails to your clipboard with a single click.
- **Error Handling**: Graceful error management for API limits or missing keys.

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Styling**: CSS Modules (Glassmorphism design)
- **State Management**: React Hooks

### Backend
- **Framework**: Ruby on Rails 8 (API Mode)
- **AI Integration**: Google Gemini API
- **HTTP Client**: Faraday
- **Security**: Rack-CORS for cross-origin resource sharing

## 📦 Installation & Setup

### Prerequisites
- Ruby 3.2+
- Node.js 20+
- Google Gemini API Key

### 1. Backend Setup (Rails)

```bash
# Clone the repository
git clone https://github.com/Dheeraj1497/AI_EMAIL_GENERATOR.git
cd AI_EMAIL_GENERATOR

# Install Ruby dependencies
bundle install

# Set up environment variables
# Create a .env file in the root directory and add:
# GEMINI_API_KEY=your_api_key_here

# Start the Rails server
bin/rails server
```
The API will run on `http://localhost:3000`.

### 2. Frontend Setup (Next.js)

Open a new terminal window:

```bash
cd client

# Install Node dependencies
npm install

# Start the development server
npm run dev
```
The application will run on `http://localhost:3001`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
