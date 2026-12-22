export const ExampleComponent = `import { Component, signal } from '@angular/core';
import { VoiceCapture } from 'voicecapture-angular';

@Component({
  selector: 'app-voicecapture-example',
  imports: [VoiceCapture],
  template: \`
    <button type="button" (click)="start.set(true)">
      Start VoiceCapture
    </button>

    <voicecapture
      [start]="start"
      lang="en"
      mode="fullscreen"
      [clipboard]="true"
      (voiceTranscript)="transcript.set($event)"
    />

    @if (transcript()) {
      <p>{{ transcript() }}</p>
    }
  \`,
})
export class VoiceCaptureExampleComponent {
  start = signal(false);
  transcript = signal('');
}`;
