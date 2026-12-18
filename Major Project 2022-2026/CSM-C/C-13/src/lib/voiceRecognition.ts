import { EstimateInputs } from '@/types/insurance';

export class VoiceRecognition {
  private recognition: any;
  private synthesis: SpeechSynthesis;
  private onTranscript: (text: string) => void;
  private onStatusChange: (status: string) => void;
  
  constructor(
    onTranscript: (text: string) => void,
    onStatusChange: (status: string) => void
  ) {
    this.onTranscript = onTranscript;
    this.onStatusChange = onStatusChange;
    this.synthesis = window.speechSynthesis;
    
    // Check for browser support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-IN';
      
      this.recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join(' ');
        this.onTranscript(transcript);
      };
      
      this.recognition.onend = () => {
        this.onStatusChange('Stopped');
      };
      
      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        this.onStatusChange('Error: ' + event.error);
      };
    }
  }
  
  isSupported(): boolean {
    return !!this.recognition;
  }
  
  start(): void {
    if (this.recognition) {
      this.recognition.start();
      this.onStatusChange('Listening');
    }
  }
  
  stop(): void {
    if (this.recognition) {
      this.recognition.stop();
      this.onStatusChange('Stopped');
    }
  }
  
  parseCommands(transcript: string, currentInputs: EstimateInputs): Partial<EstimateInputs> | null {
    const lower = transcript.toLowerCase();
    const updates: Partial<EstimateInputs> = {};
    
    // Age
    const ageMatch = lower.match(/age.*?(\d+)/);
    if (ageMatch) updates.age = parseInt(ageMatch[1]);
    
    // BMI
    const bmiMatch = lower.match(/bmi.*?(\d+\.?\d*)/);
    if (bmiMatch) updates.bmi = parseFloat(bmiMatch[1]);
    
    // Children
    const childrenMatch = lower.match(/(\d+)\s*child/);
    if (childrenMatch) updates.children = parseInt(childrenMatch[1]);
    
    // Hospitalization
    const hospMatch = lower.match(/hospitalization.*?(\d+)/);
    if (hospMatch) updates.hospitalizationDays = parseInt(hospMatch[1]);
    
    // Smoker
    if (lower.includes('i am a smoker') || lower.includes('i smoke')) {
      updates.smoker = true;
    }
    if (lower.includes('non smoker') || lower.includes('not a smoker')) {
      updates.smoker = false;
    }
    
    // Accident severity
    if (lower.includes('accident')) {
      if (lower.includes('severe')) updates.accidentSeverity = 'severe';
      else if (lower.includes('moderate')) updates.accidentSeverity = 'moderate';
      else if (lower.includes('minor')) updates.accidentSeverity = 'minor';
      else if (lower.includes('none') || lower.includes('no accident')) updates.accidentSeverity = 'none';
    }
    
    // Treatment type
    if (lower.includes('icu')) updates.treatmentType = 'icu';
    else if (lower.includes('surgery')) updates.treatmentType = 'surgery';
    else if (lower.includes('outpatient')) updates.treatmentType = 'outpatient';
    
    // Location
    if (lower.includes('metro')) updates.location = 'metro';
    else if (lower.includes('urban')) updates.location = 'urban';
    else if (lower.includes('rural')) updates.location = 'rural';
    
    // Sex
    if (lower.includes('male') && !lower.includes('female')) updates.sex = 'male';
    if (lower.includes('female')) updates.sex = 'female';
    
    return Object.keys(updates).length > 0 ? updates : null;
  }
  
  speak(text: string): void {
    this.synthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;
    this.synthesis.speak(utterance);
  }
}
