# Native Module Configuration for Electron App

This project is configured to work with native modules, specifically `serialport`, in both development and production builds.

## Setup

When you first clone or set up the project, run:

```bash
npm install
```

This will automatically run the postinstall script to rebuild native modules for your platform.

## Development

To run in development mode:

```bash
npm start
```

## Building

To package your application:

```bash
npm run package
```

To create installers:

```bash
npm run make
```

## Configuration Notes

- ASAR is disabled to properly handle native modules
- Native modules are rebuilt automatically on install
- The `@electron-forge/plugin-auto-unpack-natives` plugin is used to handle native modules during packaging
- Vite configurations are set to properly handle native modules in development
- Serialport is marked as external to avoid bundling issues

## Troubleshooting

If you encounter issues with native modules:

1. Ensure you have the proper build tools installed (Visual Studio Build Tools on Windows)
2. Try running: `npm run rebuild-native`
3. Clean and reinstall: `rm -rf node_modules && npm install`

For more information about native modules in Electron, see the [Electron documentation](https://www.electronjs.org/docs/latest/tutorial/using-native-node-modules).