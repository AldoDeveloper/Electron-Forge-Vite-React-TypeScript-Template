import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  build: {
    rollupOptions: {
      external: [
        // Mark serialport as external to avoid bundling issues
        'serialport',
        // 'node:child_process',
        // 'node:fs',
        // 'node:path',
        // 'node:os',
        // 'node:events',
        // 'node:util'
      ]
    }
  },
  resolve: {
    // Ensure native modules can be resolved properly
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.node']
  },
  define: {
    // Define global variables for native modules
    global: 'globalThis',
  },
  // Enable native Node.js modules
  optimizeDeps: {
    include: [
      // Include any dependencies that might have native modules
    ],
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
      // Plugins for native module support would go here if needed
    }
  }
});
