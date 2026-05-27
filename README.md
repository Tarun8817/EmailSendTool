# 📧 Mail Send Tool - AI-Powered Email Application

An intelligent email sending tool powered by **Mistral AI** with agent capabilities. This application allows users to compose and send emails through natural language conversation with an AI assistant.

---

## 🎯 Project Overview

**Mail Send Tool** is a Node.js application that combines:
- **Mistral AI** - For natural language conversation
- **LangChain** - For creating AI agents with tools
- **Google Gmail API** - For secure OAuth2-based email sending
- **Nodemailer** - For email transport management

The application uses an AI agent that can understand user intentions and automatically compose and send emails.

---

## 🛠️ Tools & Technologies Used

### Core Dependencies

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | Latest | JavaScript runtime |
| **@langchain/mistralai** | ^1.1.0 | Mistral AI integration |
| **langchain** | ^1.4.2 | AI agent framework |
| **nodemailer** | ^8.0.9 | Email sending service |
| **googleapis** | ^172.0.0 | Google APIs client |
| **dotenv** | ^17.4.2 | Environment variables management |
| **express** | ^5.2.1 | Web server (optional) |
| **mongoose** | ^9.6.2 | MongoDB database (optional) |
| **zod** | ^4.4.3 | Data validation |
| **readline-sync** | ^1.4.10 | CLI input handling |
| **nodemon** | ^3.1.14 | Development auto-reload |

---

## 📋 Prerequisites

Before getting started, ensure you have:

1. **Node.js** (v16+ recommended)
2. **npm** or **yarn**
3. **Google Account** with:
   - Gmail enabled
   - Google Cloud Project created
   - OAuth2 credentials configured
4. **Mistral AI API Key**

---

## 🔧 Installation & Setup

### Step 1: Clone/Initialize Repository

```bash
git clone <repository-url>
cd MailSendTool
# or if starting fresh:
git init
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`.

### Step 3: Configure Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Mistral AI Configuration
MISTRAL_API_KEY=your_mistral_api_key_here

# Google OAuth2 Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REFRESH_TOKEN=your_google_refresh_token
GOOGLE_USER=your_gmail_address@gmail.com
```

#### How to Get Google OAuth2 Credentials:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Gmail API
4. Create OAuth2 credentials (Desktop Application)
5. Download credentials and generate refresh token using Google Auth playground
6. Copy the values to `.env`

#### How to Get Mistral API Key:

1. Visit [Mistral AI Platform](https://console.mistral.ai/)
2. Sign up/Login to your account
3. Generate an API key
4. Add it to `.env`

---

## 📁 Project Structure

```
MailSendTool/
├── index.js                 # Main application entry point
├── mail.service.js          # Email sending service
├── package.json             # Project dependencies & scripts
├── .env                     # Environment variables (not committed)
├── .gitignore              # Git ignore rules
├── README.md               # This file
├── notes.txt               # Project notes
└── node_modules/           # Installed dependencies
```

### Key Files Explanation

#### `index.js`
- Main application entry point
- Initializes Mistral AI model
- Creates LangChain agent with email tool
- Manages CLI conversation loop
- Handles user input and AI responses

#### `mail.service.js`
- Configures Nodemailer transport with Gmail OAuth2
- Implements `sendEmail()` function
- Verifies email server connectivity
- Handles email sending errors

#### `package.json`
- Defines project metadata and dependencies
- Contains npm scripts for running the app

---

## 🚀 How to Use

### Running the Application

```bash
# Start the application
npm start

# Or with auto-reload during development
npm run dev

# Run CLI mode
npm run cli
```

### Example Usage

Once the application starts, you'll see a prompt:

```
You: Can you send an email to john@example.com about the meeting tomorrow?
```

The AI agent will understand your request and:
1. Parse the recipient email
2. Generate an appropriate subject
3. Compose professional email content
4. Send the email using Gmail

**Example Conversation:**

```
You: Send an email to sarah@company.com saying I'll be late for the 3pm meeting

AI: I'll send that email for you.
[Email sent successfully to sarah@company.com]

You: Thanks! Can you also send a follow-up to the team?

AI: I'd be happy to help. Could you provide the recipient emails or subject for the team follow-up?
```

### Available Commands

| Command | Usage |
|---------|-------|
| `npm start` | Run production mode |
| `npm run dev` | Run with auto-reload |
| `npm run cli` | Run CLI interface |
| `npm test` | Run tests |

---

## 🔐 Environment Variables Reference

### `.env` Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `MISTRAL_API_KEY` | ✅ | Mistral AI API key | `Lipwh4i9DNzFnC6c...` |
| `GOOGLE_CLIENT_ID` | ✅ | Google OAuth2 Client ID | `880753723664-9npsa...` |
| `GOOGLE_CLIENT_SECRET` | ✅ | Google OAuth2 Client Secret | `GOCSPX-GFxsmHd...` |
| `GOOGLE_REFRESH_TOKEN` | ✅ | Google OAuth2 Refresh Token | `1//04kQ72ePnOag...` |
| `GOOGLE_USER` | ✅ | Gmail address to send from | `your-email@gmail.com` |

⚠️ **Security Note:** Never commit `.env` file to Git. Use `.gitignore` to exclude it.

---

## 🔄 Development Process

### Architecture Flow

```
User Input (CLI)
    ↓
Mistral AI Model
    ↓
LangChain Agent
    ↓
Email Tool Function
    ↓
Nodemailer Transport
    ↓
Gmail OAuth2
    ↓
Email Sent
```

### Step-by-Step Process

1. **User Input**: User types a request in natural language
2. **AI Processing**: Mistral AI understands the intent
3. **Agent Decision**: LangChain agent decides to use the email tool
4. **Email Composition**: Tool extracts recipient, subject, and content
5. **Gmail Integration**: Nodemailer sends via Gmail using OAuth2
6. **Confirmation**: AI confirms successful delivery

---

## 📝 Workflow & Process

### Email Sending Flow

```
┌─────────────────────┐
│  User Input         │
│  "Send email to..." │
└──────────┬──────────┘
           │
           ↓
┌─────────────────────────┐
│  Mistral AI Analysis    │
│  - Parse recipient      │
│  - Understand intent    │
│  - Generate response    │
└──────────┬──────────────┘
           │
           ↓
┌─────────────────────────┐
│  Email Tool Invocation  │
│  - Extract details      │
│  - Validate email       │
│  - Create message       │
└──────────┬──────────────┘
           │
           ↓
┌─────────────────────────┐
│  Nodemailer Send        │
│  - OAuth2 Auth          │
│  - Gmail Transport      │
│  - Message Delivery     │
└──────────┬──────────────┘
           │
           ↓
┌─────────────────────────┐
│  Confirmation to User   │
│  - Success message      │
│  - Message ID           │
└─────────────────────────┘
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Invalid API Key"
- Verify `MISTRAL_API_KEY` in `.env`
- Check if the key is active in Mistral dashboard
- Ensure no extra spaces in `.env`

#### 2. "Gmail Authentication Failed"
- Verify all Google OAuth2 credentials are correct
- Check if refresh token is still valid
- Regenerate refresh token if needed

#### 3. "Email service not responding"
- Check internet connection
- Verify Gmail API is enabled in Google Cloud Console
- Check if OAuth2 app has Gmail permissions

#### 4. "Module not found"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Additional Resources

- [Mistral AI Documentation](https://docs.mistral.ai/)
- [LangChain Docs](https://js.langchain.com/)
- [Nodemailer Guide](https://nodemailer.com/)
- [Google OAuth2 Setup](https://developers.google.com/identity/protocols/oauth2)
- [Gmail API Reference](https://developers.google.com/gmail/api)

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👨‍💻 Author

Created with ❤️ for AI-powered email automation.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📞 Support

For issues or questions, please:
- Check the troubleshooting section
- Review the documentation
- Open an issue in the repository

---

**Last Updated:** May 27, 2026
