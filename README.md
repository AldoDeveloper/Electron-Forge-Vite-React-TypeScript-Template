# Electron Forge + Vite + React + TypeScript Template

A modern template for building Electron applications with Vite, React, and TypeScript. This kit provides a solid foundation for creating cross-platform desktop applications with hot-reloading during development and optimized builds for production.

## Features

- ✅ **Electron Forge** - For packaging and distribution
- ✅ **Vite** - Fast development and build tool
- ✅ **React 19** - Modern UI library
- ✅ **TypeScript** - Type safety
- ✅ **Tailwind CSS** - Utility-first styling
- ✅ **React Router** - Client-side routing
- ✅ **Jotai** - State management
- ✅ **Native Module Support** - Special handling for native modules like serialport
- ✅ **Dark Mode Ready** - Pre-configured for dark theme

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Git**

## Installation

1. **Clone or download** this template to your local machine
2. **Navigate** to the project directory:

```bash
cd kit-electron-forge-vite-react
```

3. **Install dependencies**:

```bash
npm install
```

> **Note**: The installation will automatically trigger a postinstall script that rebuilds native modules.

## Development

### Start the Development Server

To start the application in development mode with hot-reloading:

```bash
npm run start
```

This command:
- Starts the Vite development server
- Launches the Electron application
- Watches for file changes and reloads automatically

### Understanding the Architecture

The project follows Electron's multi-process architecture:

#### Main Process (`src/main.ts`)
- Handles Electron application lifecycle
- Creates and manages browser windows
- Controls the application's native elements

#### Renderer Process (`src/renderer/`)
- Contains React application code
- Runs in the browser window context
- Handles user interface and interactions

#### Preload Script (`src/preload.ts`)
- Runs in the renderer process but with Node.js integration enabled
- Provides secure communication between main and renderer processes
- Exposes specific APIs to the renderer process

## Building for Production

### Package the Application

To package your application into distributable formats:

```bash
npm run make
```

This command:
- Builds the application for production
- Creates distributable packages for your current platform
- Output files will be in the `out/` directory

### Available Build Scripts

- `npm run package`: Packages the application without creating distributables
- `npm run make`: Packages and creates distributable files (Installer, ZIP, etc.)
- `npm run publish`: Publishes the application (requires configuration)

### Supported Platforms

The configuration supports:
- **Windows**: `.exe` installer via Squirrel
- **macOS**: `.zip` archive
- **Linux**: `.deb` and `.rpm` packages

## Project Structure

```
kit-electron-forge-vite-react/
├── src/                    # Source code
│   ├── main.ts            # Main process entry point
│   ├── preload.ts         # Preload script
│   ├── renderer/          # Renderer process (React app)
│   │   ├── assets/        # Static assets
│   │   ├── layout/        # Layout components
│   │   ├── navigate/      # Route components
│   │   ├── App.tsx        # Main React component
│   │   ├── index.html     # HTML entry point
│   │   ├── index.tsx      # React entry point
│   │   └── route.tsx      # Routing configuration
│   └── helpers/           # Utility functions
├── images/                # Application icons
├── scripts/               # Build scripts
├── .vite/                 # Vite build output
├── out/                   # Packaged application output
├── forge.config.ts        # Electron Forge configuration
├── vite.main.config.mjs   # Vite config for main process
├── vite.preload.config.mjs # Vite config for preload script
├── vite.renderer.config.mjs # Vite config for renderer process
└── package.json           # Dependencies and scripts
```

## Configuration Files

### Electron Forge Configuration (`forge.config.ts`)
- Configures packaging and distribution settings
- Defines supported platforms and their specific configurations
- Sets up plugins for Vite integration and native module handling

### Vite Configurations
- `vite.main.config.mjs` - Configuration for the main process build
- `vite.preload.config.mjs` - Configuration for the preload script build
- `vite.renderer.config.mjs` - Configuration for the renderer process build

## Special Handling: Native Modules

This template includes special configurations for handling native modules (like `serialport`) that require additional setup:

- Native modules are listed in `asarUnpack` to avoid bundling issues
- A postinstall script rebuilds native modules for the target Electron version
- The `autoUnpackNatives` plugin handles native dependencies automatically

## Styling with Tailwind CSS

This template uses Tailwind CSS for styling:

- Configure in `tailwind.config.js`
- Styles are processed through PostCSS
- Dark mode is enabled by default

## State Management

The template includes Jotai for state management:

- Simple, atomic state management
- Integrates well with React
- Good performance with minimal boilerplate

## Troubleshooting

### Common Issues

#### Native Module Issues
- If you encounter native module errors, try:
  ```bash
  npm run rebuild-native
  ```

#### Build Issues
- Clean the build cache:
  ```bash
  rm -rf .vite/ && rm -rf out/
  npm install
  ```

#### Development Server Issues
- Restart the development server:
  ```bash
  npm run start
  ```

### Platform-Specific Notes

#### Windows
- Make sure you have proper build tools installed
- Consider using Windows Build Tools if native modules fail to compile

#### macOS
- Ensure Xcode command line tools are installed:
  ```bash
  xcode-select --install
  ```

#### Linux
- Install build essentials:
  ```bash
  sudo apt-get install build-essential
  ```

## Customization

### Changing Application Metadata

Update the following in `package.json`:
- `name`: Application identifier
- `productName`: Display name
- `description`: Application description
- `version`: Current version

### Updating Icons

Replace the icon files in the `images/` directory:
- `icon.ico` - Used for Windows
- Add other formats as needed for different platforms

### Adding Dependencies

To add new dependencies:
```bash
npm install package-name
```

For development dependencies:
```bash
npm install --save-dev package-name
```

## Scripts Overview

| Script | Description |
|--------|-------------|
| `npm start` | Start development mode with hot-reload |
| `npm run package` | Package application without distributables |
| `npm run make` | Package and create distributables |
| `npm run publish` | Publish application (requires configuration) |
| `npm run lint` | Run ESLint for code quality |
| `npm run rebuild-native` | Rebuild native modules |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter issues or have questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing [Issues](https://github.com/your-username/kit-electron-forge-vite-react/issues)
3. Create a new issue with detailed information about your problem

## Acknowledgments

- [Electron](https://www.electronjs.org/) for making desktop apps with web technologies possible
- [Vite](https://vitejs.dev/) for the fast build tool
- [React](https://reactjs.org/) for the UI library
- [Electron Forge](https://www.electronforge.io/) for the packaging solution