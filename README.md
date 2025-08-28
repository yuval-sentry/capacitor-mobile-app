# Capacitor Mobile App

A multi-screen mobile application built with Capacitor, featuring smooth navigation, Sentry error tracking, and cross-platform compatibility (Web + iOS).

## 🚀 Features

- **Multi-screen navigation** with smooth slide transitions
- **Sentry integration** for error tracking and performance monitoring
- **Cross-platform** - runs on web browsers and iOS simulators
- **Modern development** with Vite bundler and ES6 modules
- **Real-time development** with hot module replacement
- **Responsive design** optimized for mobile devices

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v20.14.0 or higher)
- **npm** (comes with Node.js)
- **Xcode** (for iOS development)
- **CocoaPods** (for iOS dependencies)
- **iOS Simulator** (comes with Xcode)

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd capacitor-mobile-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install CocoaPods (if not already installed):**
   ```bash
   brew install cocoapods
   ```

## 🎯 Development Commands

### **Web Development**
```bash
# Start development server with hot reload
npm run dev

# Open http://localhost:8080 in your browser
```

### **iOS Development**
```bash
# Build the project
npm run build

# Sync with iOS project
npx cap sync ios

# Open in Xcode
npx cap open ios
```

### **Production Build**
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Running the App

### **Web Browser**
1. Run `npm run dev`
2. Open http://localhost:8080 in your browser
3. Test the multi-screen navigation:
   - Enter text in the input field
   - Click "Submit & Navigate" to see the second screen
   - Use "Go Back" to return to the first screen
   - Try "Show Alert" and "Device Info" buttons

### **iOS Simulator**
1. Run `npm run build`
2. Run `npx cap sync ios`
3. Run `npx cap open ios`
4. In Xcode:
   - Select an iOS Simulator device (e.g., iPhone 15)
   - Click the **Play button** (▶️) or press `Cmd + R`
   - Wait for the build to complete and simulator to launch
5. Test the same features as the web version

## 🔧 Project Structure

```
capacitor-mobile-app/
├── src/                    # Source files (development)
│   ├── index.html          # Main HTML file
│   └── main.js             # Main JavaScript with ES6 imports
├── www/                    # Built files (production)
│   ├── index.html          # Built HTML
│   └── assets/             # Built JavaScript and assets
├── ios/                    # iOS native project
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies and scripts
└── capacitor.config.json   # Capacitor configuration
```

## 🛠️ Technology Stack

- **Capacitor** - Cross-platform mobile development
- **Vite** - Fast build tool and development server
- **Sentry** - Error tracking and performance monitoring
- **ES6 Modules** - Modern JavaScript with imports
- **CSS3** - Styling with animations and transitions

## 📊 Sentry Integration

The app includes Sentry for:
- **Error tracking** - JavaScript errors and exceptions
- **Performance monitoring** - Page load times and metrics
- **Session replay** - User interaction recording
- **Device context** - Platform and browser information

### **Sentry Configuration**
- **DSN**: Configured in `src/main.js`
- **Environment**: Development
- **Release**: `gabmSentry@1.0.0`
- **Debug**: Enabled for development

## 🔄 Development Workflow

### **Making Changes**
1. **Edit files** in the `src/` directory
2. **Web**: Changes appear instantly with hot reload
3. **iOS**: Run `npm run build && npx cap sync ios`, then rebuild in Xcode

### **Adding New Features**
1. **JavaScript**: Add functions to `src/main.js`
2. **HTML**: Modify `src/index.html`
3. **Styling**: Update CSS in `src/index.html`
4. **Dependencies**: Add to `package.json` and run `npm install`

## 🐛 Troubleshooting

### **Common Issues**

**Node.js Version Issues:**
```bash
# If you see Vite version errors, use a compatible version
npm install --save-dev vite@^4.4.0
```

**iOS Build Issues:**
```bash
# Clean and rebuild
npx cap sync ios
# In Xcode: Product → Clean Build Folder
```

**CocoaPods Issues:**
```bash
# Reinstall CocoaPods
brew install cocoapods
cd ios/App && pod install
```

### **Reloading the App**

**Web Browser:**
- Changes appear automatically with hot reload
- Manual refresh: `Cmd + R`

**iOS Simulator:**
- Stop app in Xcode (⏹️ button)
- Build and run again (▶️ button or `Cmd + R`)
- Or use `Cmd + R` in simulator to reload

## 📦 Dependencies

### **Core Dependencies**
- `@capacitor/core`: 6.1.2
- `@capacitor/ios`: 6.1.2
- `@capacitor/app`: 6.0.1
- `@sentry/capacitor`: ^1.5.0

### **Development Dependencies**
- `@capacitor/cli`: 6.1.2
- `vite`: ^4.5.14
- `http-server`: ^14.1.1

## 🚀 Deployment

### **Web Deployment**
1. Run `npm run build`
2. Deploy the `www/` directory to your web server

### **iOS App Store**
1. Run `npm run build`
2. Run `npx cap sync ios`
3. Open in Xcode and archive for App Store submission

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on both web and iOS
5. Submit a pull request

## 📞 Support

For issues and questions:
- Check the troubleshooting section above
- Review Capacitor documentation: https://capacitorjs.com/
- Check Sentry documentation: https://docs.sentry.io/
