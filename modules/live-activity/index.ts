// Reexport the native module. On web, it will be resolved to AmazingLiveActivityModule.web.ts
// and on native platforms to AmazingLiveActivityModule.ts
export { default } from './src/AmazingLiveActivityModule';
export * from './src/AmazingLiveActivityModule.types';
