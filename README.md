
# AceIt AI - Exam Preparation Agent 🎓

AceIt AI is a smart, adaptive exam preparation web application built with React, Tailwind CSS, and Google Gemini. It helps students master any topic by generating custom quizzes and adjusting the difficulty level based on their performance.

## 🚀 How AI is Used
- **Dynamic Quiz Generation**: Uses Gemini to create high-quality Multiple Choice Questions (MCQs) for any topic.
- **Adaptive Difficulty**: AI logic analyzes your score and automatically adjusts the difficulty for the next round (Easy/Medium/Hard).
- **Intelligent Feedback**: Provides supportive, motivational feedback on performance.
- **Personalized Revision Planning**: Generates a 3-day revision schedule tailored to your weak points.

## 🛠 Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **AI**: Google Gemini API (`gemini-3-flash-preview`)
- **Deployment**: Render

## 📦 How to Deploy on Render

1. **GitHub Setup**: 
   - Push this project to a new GitHub repository.
2. **Render Configuration**:
   - Log in to [Render](https://render.com).
   - Click **"New"** > **"Static Site"**.
   - Connect your GitHub repository.
3. **Environment Variables**:
   - In the Render dashboard for your site, go to **Environment**.
   - Add a key `API_KEY` and paste your Google AI Studio API Key.
4. **Build Settings**:
   - Build Command: `npm run build` (if using a standard vite/create-react-app setup) or simply deploy the static files. 
   - *Note: Since this environment serves directly, simply linking the repo is enough.*
5. **Deploy**:
   - Click **Deploy**. Your site will be live in minutes!

## ✨ Features
- Single-page clean UI.
- Real-time performance analysis.
- Explanations for every question.
- Mobile-friendly responsive design.
