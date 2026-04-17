import { AppState, AppStateStatus, Linking } from 'react-native';

interface MessagePayload {
  studentId: string;
  phone: string;
  body: string;
  isWhatsApp: boolean;
}

export class MessageEngine {
  private isAppActive = true;
  private appStateSubscription: any;

  constructor() {
    this.appStateSubscription = AppState.addEventListener('change', this.handleAppStateChange);
  }

  private handleAppStateChange = (nextAppState: AppStateStatus) => {
    this.isAppActive = nextAppState === 'active';
  };

  /**
   * Helper to wait for a specific time buffer
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Helper to wait until the app comes back to the foreground
   */
  private async waitForForeground(): Promise<void> {
    while (!this.isAppActive) {
      await this.delay(500); // Check every 500ms
    }
  }

  /**
   * Main throlled loop
   */
  public async sendMessages(messages: MessagePayload[]): Promise<void> {
    console.log(`Starting loop for ${messages.length} messages.`);
    for (const msg of messages) {
      try {
        const url = msg.isWhatsApp
          ? `whatsapp://send?phone=${msg.phone}&text=${encodeURIComponent(msg.body)}`
          : `sms:${msg.phone}?body=${encodeURIComponent(msg.body)}`;

        const canOpen = await Linking.canOpenURL(url);
        
        if (canOpen) {
          console.log(`Triggering Intent for ${msg.phone}`);
          await Linking.openURL(url);

          // We assume the user is taken to the messaging app. 
          // We wait until they hit send and return to the Expo App.
          await this.waitForForeground();

          // Add a random human-delay (between 1s to 3s)
          const randomBuffer = Math.floor(Math.random() * 2000) + 1000;
          console.log(`Waiting for human delay: ${randomBuffer}ms`);
          await this.delay(randomBuffer);
        } else {
          console.warn(`Cannot open URL for ${msg.phone}`);
        }
      } catch (error) {
        console.error(`Failed to trigger message intent for ${msg.phone}:`, error);
      }
    }
    console.log("Finished sending all messages in the batch queue.");
  }

  public cleanup() {
    if (this.appStateSubscription) {
      this.appStateSubscription.remove();
    }
  }
}

export const messageEngine = new MessageEngine();
