import { MakerSquirrel } from '@electron-forge/maker-squirrel';
import { MakerZIP } from '@electron-forge/maker-zip';
import { MakerDeb } from '@electron-forge/maker-deb';
import { MakerRpm } from '@electron-forge/maker-rpm';
import { VitePlugin } from '@electron-forge/plugin-vite';
import { FusesPlugin } from '@electron-forge/plugin-fuses';
import { FuseV1Options, FuseVersion } from '@electron/fuses';
import { AutoUnpackNativesPlugin } from '@electron-forge/plugin-auto-unpack-natives'
import path, { join, resolve, dirname } from "path";
import { mkdirs, copy } from "fs-extra"
import { autoScope } from './src/helpers/autoScope';

const config: any = {

  packagerConfig: {
    asar: true,
    icon: path.join(__dirname, "images", "icon.ico"),
    asarUnpack: [
      'node_modules/serialport/**',
      'node_modules/@serialport/**',
      "node_modules/node-gyp-build/**",
      'node_modules/debug/**',
      'node_modules/ms/**'
    ],
  },
  hooks: {

    async packageAfterCopy(_forgeConfig: any, buildPath: any) {
      
      const baseModules = [
        "serialport",
        "node-gyp-build",
        "debug",
        "ms",
      ];
      
      console.log(`📦 Copying native modules ${baseModules.join(',')}`);

      const srcNodeModules = resolve(".", "node_modules");
      const dstNodeModules = resolve(buildPath, "node_modules");

      // 📁 Copy base modules
      for (const pkg of baseModules) {
        const src = join(srcNodeModules, pkg);
        const dst = join(dstNodeModules, pkg);
        
        await mkdirs(dirname(dst));
        await copy(src, dst, { recursive: true });
        console.log(`✅ Copied: ${pkg}`);
      }

      // 📦 Copy all submodules automatically
      await Promise.allSettled([
          autoScope(srcNodeModules, dstNodeModules, "@serialport")
      ]);

      console.log("🎉 Native modules copied successfully!");
    },
  },

  makers: [
    new MakerSquirrel({}),
    new MakerZIP({}, ['darwin']),
    new MakerRpm({}),
    new MakerDeb({}),
  ],


  plugins: [
    // Auto-unpack natives plugin to handle native modules correctly
    new AutoUnpackNativesPlugin({}),

    new VitePlugin({
      // `build` can specify multiple entry builds, which can be Main process, Preload scripts, Worker process, etc.
      // If you are familiar with Vite configuration, it will look really familiar.
      build: [
        {
          // `entry` is just an alias for `build.lib.entry` in the corresponding file of `config`.
          entry: 'src/main.ts',
          config: 'vite.main.config.mjs',
          target: 'main',
        },
        {
          entry: 'src/preload.ts',
          config: 'vite.preload.config.mjs',
          target: 'preload',
        },
      ],
      renderer: [
        {
          name: 'main_window',
          config: 'vite.renderer.config.mjs',
        },
      ],
    }),
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
