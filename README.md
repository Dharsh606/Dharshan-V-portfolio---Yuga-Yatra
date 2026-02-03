# 🎨 Dharshan V - Premium Developer Portfolio

A modern, premium portfolio website showcasing my work, skills, and experience as a Full-Stack Developer. Built with a focus on clean design, smooth animations, and professional presentation.

🌐 **Live Demo:** [https://dharshanportfolio-yugayatra.vercel.app/](https://dharshanportfolio-yugayatra.vercel.app/)

---

## ✨ Features

- **🎯 Premium UI/UX Design** - Clean, minimal interface with luxury polish
- **🎭 Smooth Animations** - Scroll-based reveals using Framer Motion
- **🖱️ Interactive Cards** - 3D tilt effects on hover for enhanced engagement
- **📱 Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- **🔍 Project Filtering** - Filter projects by category (Full-stack, Frontend, Backend, etc.)
- **📄 Resume Download** - Easy access to downloadable CV
- **💼 Experience Timeline** - Visual timeline layout for work history
- **💬 Testimonials Section** - Social proof from mentors and collaborators
- **⚡ Fast Performance** - Optimized build with Vite for lightning-fast loading
- **♿ Accessibility** - Built with accessibility best practices

---

## 🛠️ Tech Stack

- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lenis** - Smooth scrolling library

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

---

## 🚀 Getting Started

### Step 1: Clone the Repository

```bash
git clone https://github.com/Dharsh606/Dharshan-V-portfolio---Yuga-Yatra.git
cd Dharshan-V-portfolio---Yuga-Yatra
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`.

### Step 3: Run the Development Server

```bash
npm run dev
```

The portfolio will be available at: **http://localhost:5173**

Open your browser and navigate to the URL shown in the terminal. The page will automatically reload when you make changes to the code.

---

## 📦 Available Scripts

### Development

```bash
npm run dev
```
Starts the development server with hot module replacement (HMR).

### Build for Production

```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```
Preview the production build locally before deploying.

### Lint Code

```bash
npm run lint
```
Run ESLint to check for code quality issues.

---

## 📁 Project Structure

```
Dharshan-V-portfolio---Yuga-Yatra/
├── public/
│   ├── profile.png          # Profile picture
│   └── vite.svg             # Vite logo
├── src/
│   ├── components/
│   │   └── TiltCard.tsx     # Interactive 3D tilt card component
│   ├── content/
│   │   └── portfolio.ts      # Portfolio data (projects, skills, experience)
│   ├── lib/
│   │   └── useLenis.ts      # Smooth scroll hook
│   ├── App.tsx              # Main application component
│   ├── App.css              # App-specific styles
│   ├── index.css            # Global styles and Tailwind imports
│   └── main.tsx             # Application entry point
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md                # This file
```

---

## 🎨 Customization

### Update Portfolio Content

Edit `src/content/portfolio.ts` to update:
- Personal information (name, role, location)
- Contact details (email, GitHub, LinkedIn)
- Projects and their details
- Skills and experience
- Testimonials

### Update Profile Picture

Replace `public/profile.png` with your own profile picture (recommended size: 400x400px or larger).

### Add Resume PDF

Place your resume PDF in the `public` folder as `DharshanV-Resume.pdf` for the Download CV button to work.

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:
- `champagne` - Gold/beige accent colors
- `tealglow` - Teal accent colors
- `ink` - Dark background colors

---

## 🌐 Deployment

This portfolio is deployed on **Vercel**. To deploy your own version:

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "Add New Project"
5. Import your repository
6. Click "Deploy" (settings auto-detected)
7. Your site will be live in minutes!

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Sign in with GitHub
4. Click "Add new site" → "Import an existing project"
5. Select your repository
6. Build command: `npm run build`
7. Publish directory: `dist`
8. Click "Deploy site"

For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Dharshan V**

- Portfolio: [https://dharshanportfolio-yugayatra.vercel.app/](https://dharshanportfolio-yugayatra.vercel.app/)
- GitHub: [@Dharsh606](https://github.com/Dharsh606)
- LinkedIn: [dharshanvreddy](https://linkedin.com/in/dharshanvreddy)
- Email: dharshan.vreddy2819@gmail.com

---

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)
- Icons and assets from various open-source resources

---

## 📞 Contact

Feel free to reach out if you have any questions or want to collaborate!

- **Email:** dharshan.vreddy2819@gmail.com
- **LinkedIn:** [Connect with me](https://linkedin.com/in/dharshanvreddy)
- **GitHub:** [@Dharsh606](https://github.com/Dharsh606)

---

⭐ If you find this project helpful, please consider giving it a star on GitHub!
