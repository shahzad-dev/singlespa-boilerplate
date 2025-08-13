# Single-SPA Boilerplate

A clean, production-ready Single-SPA microfrontend setup with React 19 and TypeScript.

## 🚀 Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd singlespa

# Install dependencies
npm install --prefix main
npm install --prefix app

# Start both applications with one command
./start-dev.sh
```

**That's it!** Your applications will be running at:
- **Main Application**: http://localhost:9000
- **React Microfrontend**: http://localhost:9000/app  
- **React Standalone**: http://localhost:9001

## 📁 Project Structure

```
singlespa/
├── main/                           # Single-SPA root configuration
│   ├── src/
│   │   ├── index.ejs              # HTML template with SystemJS
│   │   ├── my-org-root-config.ts  # Root config logic
│   │   ├── microfrontend-layout.html # Layout definition
│   │   └── declarations.d.ts      # TypeScript declarations
│   ├── webpack.config.js          # Webpack configuration
│   ├── tsconfig.json             # TypeScript configuration
│   └── package.json              # Dependencies and scripts
├── app/                          # React 19 microfrontend
│   ├── src/
│   │   ├── my-org-app.tsx        # Single-SPA integration
│   │   ├── root.component.tsx    # React component
│   │   └── root.component.css    # Styles
│   ├── public/
│   │   └── index.html            # Standalone dev page
│   ├── webpack.config.js         # Webpack configuration
│   ├── tsconfig.json            # TypeScript configuration
│   └── package.json             # Dependencies and scripts
├── start-dev.sh                 # Development startup script
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## ✨ Features

- **🔥 React 19**: Latest React with all modern features
- **📦 Self-Contained**: No external CDN dependencies
- **⚡ Fast Development**: Hot module reloading
- **🎯 TypeScript**: Full type safety throughout
- **🛡️ Production Ready**: Optimized build configuration
- **🔧 Minimal Setup**: Clean, simplified architecture
- **🌐 SystemJS**: Proper microfrontend module loading

## 🏗️ Architecture

### Root Configuration (`main/`)
- **SystemJS-based** module loading with minimal scripts
- **Custom welcome page** with navigation
- **Layout engine** for route management
- **Single-SPA orchestration** with lifecycle management

### React Microfrontend (`app/`)
- **React 19** with modern hooks and features
- **Self-contained bundle** (includes React + ReactDOM + single-spa)
- **Single-SPA lifecycle** integration
- **Independent development** capability

## 🛠️ Development Setup

### Prerequisites
- Node.js 16+ and npm
- Git

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd singlespa

# Install dependencies for both applications
npm install --prefix main
npm install --prefix app

# Make startup script executable (if needed)
chmod +x start-dev.sh
```

### Development
```bash
# Start both applications
./start-dev.sh

# Or start manually in separate terminals:
# Terminal 1 - React App
cd app && npm start

# Terminal 2 - Root Config  
cd main && npm start
```

## 📦 Production Build

```bash
# Build React microfrontend
cd app && npm run build

# Build root configuration  
cd ../main && npm run build
```

Built files will be in respective `dist/` directories.

### Production Deployment
1. Deploy `main/dist/` to your main domain (e.g., `https://myapp.com`)
2. Deploy `app/dist/` to a subdomain or path (e.g., `https://app.myapp.com` or `https://myapp.com/app-bundle/`)
3. Update the import map URLs in `main/src/index.ejs` to point to production URLs

## 🎯 Key Benefits

- **Zero External Dependencies**: No CDN reliability issues
- **React 19 Compatible**: Uses latest React features natively
- **Clean Console**: No SystemJS or module loading errors
- **Simplified Maintenance**: Minimal configuration overhead
- **Scalable Architecture**: Easy to add more microfrontends
- **TypeScript Support**: Full type safety across all applications

## 🚀 Adding New Microfrontends

1. **Create new application directory** (copy from `app/` as template)
   ```bash
   cp -r app/ new-app/
   cd new-app/
   ```

2. **Update package.json**
   ```json
   {
     "name": "@my-org/new-app"
   }
   ```

3. **Add to import map** in `main/src/index.ejs`
   ```javascript
   "@my-org/new-app": "http://localhost:9002/my-org-new-app.js"
   ```

4. **Add route** in `main/src/microfrontend-layout.html`
   ```html
   <route path="new-app">
     <application name="@my-org/new-app"></application>
   </route>
   ```

5. **Update webpack port** in `new-app/webpack.config.js`
   ```javascript
   devServer: {
     port: 9002, // Use different port
   }
   ```

## 🔧 Customization

### Changing Organization Name
Replace `@my-org` throughout the project:
- `main/package.json` and `app/package.json` 
- `main/src/index.ejs` (import map)
- File names (e.g., `my-org-app.tsx` → `your-org-app.tsx`)

### Adding Dependencies
```bash
# Add to specific application
cd app && npm install <package-name>
cd main && npm install <package-name>
```

### Environment Variables
Create `.env` files in `main/` or `app/` directories for environment-specific configuration.

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill existing processes
   pkill -f webpack
   pkill -f "npm start"
   ```

2. **TypeScript errors**
   - Check `declarations.d.ts` files are present
   - Verify `tsconfig.json` includes all source files

3. **Module loading errors**
   - Ensure import map URLs are correct
   - Check that all applications are running
   - Verify SystemJS scripts are loaded

### Development Tips
- Use browser dev tools to inspect import map loading
- Check webpack compilation messages for errors
- Use `npm run build` to test production builds locally

## 👨‍💻 Author

**Shahzad T.**

A passionate developer focused on creating modern, scalable web applications using cutting-edge technologies like Single-SPA, React 19, and TypeScript.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 🎉 Ready for Production!

This boilerplate is production-ready and can be used as:
- **Starting point** for new Single-SPA projects
- **Reference implementation** for microfrontend architecture
- **Team template** for consistent project structure
- **Learning resource** for Single-SPA best practices