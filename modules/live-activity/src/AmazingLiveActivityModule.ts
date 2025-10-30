import { NativeModule, requireNativeModule } from 'expo';
import { Platform } from 'react-native';

export type AmazingLiveActivityModuleEvents = {
  onLiveActivityCancel: () => void;
};

declare class AmazingLiveActivityModule extends NativeModule<AmazingLiveActivityModuleEvents> {
  areActivitiesEnabled(): boolean;
  isActivityInProgress(): boolean;
  startActivity(name: string, emoji: string, text: string): Promise<boolean>;
  updateActivity(emoji: string, text: string): void;
  endActivity(): void;
}

let AmazingLiveActivityModuleX = null as AmazingLiveActivityModule | null;

if (Platform.OS === 'ios') {
  AmazingLiveActivityModuleX = requireNativeModule<AmazingLiveActivityModule>('AmazingLiveActivityModule');
}
// This call loads the native module object from the JSI.
export default AmazingLiveActivityModuleX;
