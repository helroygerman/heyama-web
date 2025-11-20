# Heyama Objects 🗃️

A modern, real-time object management dashboard built with Next.js. Create, view, and manage objects with images in a beautifully designed interface with live updates.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8.1-black)

## ✨ Features

- **📦 Real-time Object Management**: Create, read, and delete objects with instant synchronization across all clients
- **🖼️ Image Upload & Preview**: Upload images with live preview and automatic storage
- **⚡ Live Updates**: Socket.IO integration for real-time updates without page refresh
- **🗑️ Safe Deletion**: Confirmation modal prevents accidental deletions
- **📱 Responsive Design**: Modern UI that works seamlessly on desktop and mobile
- **🎨 Beautiful UI**: Clean design using Radix UI primitives and Tailwind CSS
- **🔒 TypeScript**: Full type safety throughout the application
- **⚡ Fast Development**: Hot reload and optimized build with Next.js

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- A backend API server (MongoDB + Socket.IO backend)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/heyama-web.git
   cd heyama-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
heyama-web/
├── src/
│   ├── app/
│   │   ├── page.tsx             # Main dashboard page
│   │   ├── objects/[id]/page.tsx # Object detail view
│   │   ├── globals.css          # Global styles
│   │   └── layout.tsx           # Root layout
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   ├── object-card.tsx      # Object display card
│   │   ├── object-form.tsx      # Object creation form
│   │   └── loading-spinner.tsx  # Loading indicator
│   └── lib/
│       ├── api.ts               # API functions and types
│       └── utils.ts             # Utility functions
├── documentation.md             # Full technical documentation
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Real-time**: [Socket.IO Client](https://socket.io/)
- **State Management**: React hooks

## 📖 Usage

### Creating Objects
1. Click the "Nouvel Object" button
2. Fill in the title, description, and upload an image
3. Preview your image before submitting
4. Watch it appear instantly in the list

### Viewing Objects
- Click the eye icon on any object card to view full details
- Image, title, description, and creation date are displayed

### Deleting Objects
- Click the trash icon to open the confirmation modal
- Confirm deletion to permanently remove the object

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

This project uses:
- TypeScript for type safety
- Tailwind CSS for styling with custom classes
- ESLint for code linting
- Prettier equivalent through editor configuration

### API Integration

The app expects a backend API with the following endpoints:
- `GET /objects` - Fetch all objects
- `GET /objects/:id` - Fetch single object
- `POST /objects` - Create new object (FormData with title, description, image)
- `DELETE /objects/:id` - Delete object

## 🚀 Deployment

### Vercel (Recommended)

Deploy instantly with Vercel:

1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Other Platforms

Works with any hosting supporting Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted with Docker

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📚 Documentation

For detailed technical documentation, see [documentation.md](./documentation.md).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for consistent iconography
- [Tailwind CSS](https://tailwindcss.com/) for rapid styling
