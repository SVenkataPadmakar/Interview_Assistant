# PlaceAI - Career Compass AI

An AI-powered placement preparation platform designed to help students ace their job interviews and secure their dream roles.

## 🚀 Features

- **AI Resume Builder** - Create ATS-optimized resumes with AI assistance
- **ATS Scanner** - Analyze your resume's ATS compatibility score
- **Resume Templates** - Pre-designed templates for different industries
- **Placement Analysis** - Identify your skills, strengths, and improvement areas
- **Mock Interview Simulator** - Practice interviews with AI feedback
- **AI Feedback** - Get personalized feedback on your interview performance
- **Personalized Roadmap** - Custom preparation plan based on your goals
- **Progress Tracking** - Monitor your preparation journey
- **User Profile** - Manage your account and preferences

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui (Radix UI)
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **State Management**: TanStack React Query
- **Testing**: Vitest + Playwright
- **Package Manager**: NPM

## 📋 Project Structure

```
src/
├── components/
│   ├── dashboard/       # Dashboard layout components
│   ├── landing/         # Landing page components
│   └── ui/             # shadcn/ui components
├── pages/
│   ├── dashboard/      # Dashboard feature pages
│   └── ...            # Auth and landing pages
├── hooks/             # Custom React hooks
└── lib/               # Utility functions
```

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build

```bash
npm run build
```

### Testing

```bash
# Run all tests
npm run test

# Watch mode
npm run test:watch
```

### Code Quality

```bash
npm run lint
```

## 📱 Usage

1. **Sign Up** - Create an account on the landing page
2. **Login** - Access your personalized dashboard
3. **Build Resume** - Use the AI Resume Builder to create your resume
4. **Scan Resume** - Check your ATS compatibility score
5. **Practice** - Do mock interviews and get feedback
6. **Track** - Monitor your progress and improvement

## 🎯 Core Workflows

### Resume Preparation
- Start with Resume Builder to create an ATS-optimized resume
- Use Resume Templates for inspiration
- Scan your resume with ATS Scanner to check compatibility

### Interview Preparation
- Use Mock Interview Simulator to practice
- Get personalized AI Feedback after each session
- Follow your Personalized Roadmap for structured practice
- Track Progress to see improvements

### Skills Analysis
- Run Placement Analysis to identify strengths and gaps
- View recommended skills to focus on
- Use Personalized Roadmap to prioritize learning

## 🔐 Authentication

The app uses form-based authentication with local session management. Future versions will integrate with Lovable Cloud auth.

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
