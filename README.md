# SafeDrive AI - Intelligent & Secure Cloud Gateway

A modern React application that provides AI-powered file scanning and secure cloud storage integration. Built with TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Google OAuth Authentication** - Secure sign-in with Google accounts
- **AI-Powered File Scanning** - Simulated detection of sensitive data in uploaded files
- **Drag & Drop Upload** - Intuitive file upload interface
- **Real-time Progress Tracking** - Visual feedback during file processing
- **File Management Dashboard** - Grid and list views for managing uploaded files
- **Dark/Light Mode** - Toggle between themes
- **Responsive Design** - Works on desktop and mobile devices
- **AI Insights Panel** - Detailed analysis results and recommendations
- **Onboarding Flow** - Guided introduction for new users

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animation**: CSS Transitions

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd safedrive-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:5173
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
safedrive-ai/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components (shadcn/ui)
│   │   ├── LoginPage.tsx  # Authentication page
│   │   ├── UploadPage.tsx # File upload interface
│   │   ├── Dashboard.tsx  # File management dashboard
│   │   └── ...
│   ├── lib/               # Utility functions
│   ├── styles/            # Global styles
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 🎨 Design System

The application uses a clean, modern design with:
- **Typography**: Inter font family
- **Colors**: Royal blue (#2563eb) and emerald green (#059669) accents
- **Theme**: Light and dark mode support
- **Components**: Built with Radix UI primitives and styled with Tailwind CSS

## 🔒 Security Features (Simulated)

- Local file scanning before cloud upload
- End-to-end encryption options
- Sensitive data detection (PII, financial data, etc.)
- OAuth-based authentication
- File integrity verification

## 🧪 Mock Data

The application includes realistic mock data for:
- User profiles and authentication
- File uploads and scanning results
- AI analysis confidence scores
- Storage usage statistics

## 🚀 Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service (Vercel, Netlify, etc.)

## 🔧 Customization

### Adding Real Backend Integration

To integrate with real backend services:

1. Replace mock authentication in `LoginPage.tsx` with actual OAuth
2. Implement real file upload endpoints in `UploadPage.tsx`
3. Connect AI scanning services to replace simulated results
4. Add database integration for user data and file metadata

### Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_URL=your-api-endpoint
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Open an issue on GitHub
- Check the documentation
- Review the component source code

---

**Note**: This is a prototype/demo application with simulated AI features. For production use, integrate with real AI services and implement proper security measures.