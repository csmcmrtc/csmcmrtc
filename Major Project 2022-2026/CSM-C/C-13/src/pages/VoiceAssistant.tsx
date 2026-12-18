import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mic, Square, Play, Volume2 } from 'lucide-react';
import { EstimateInputs, EstimateResult } from '@/types/insurance';
import { VoiceRecognition } from '@/lib/voiceRecognition';
import { calculateInsuranceCost, formatINR } from '@/lib/estimator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

const VoiceAssistant = () => {
  const { toast } = useToast();
  const [status, setStatus] = useState('Ready');
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const voiceRef = useRef<VoiceRecognition | null>(null);
  
  const [inputs, setInputs] = useState<EstimateInputs>({
    age: 30,
    sex: 'male',
    bmi: 22,
    children: 0,
    smoker: false,
    medicalConditions: [],
    accidentSeverity: 'none',
    hospitalizationDays: 0,
    treatmentType: 'outpatient',
    location: 'urban'
  });

  useEffect(() => {
    voiceRef.current = new VoiceRecognition(
      (text) => {
        setTranscript(text);
        
        // Check for estimate command
        if (text.toLowerCase().includes('estimate now') || text.toLowerCase().includes('calculate now')) {
          handleEstimate();
        }
        
        // Parse commands
        const updates = voiceRef.current?.parseCommands(text, inputs);
        if (updates) {
          setInputs({ ...inputs, ...updates });
          toast({
            title: "Voice Command Recognized",
            description: `Updated: ${Object.keys(updates).join(', ')}`
          });
        }
      },
      setStatus
    );

    if (!voiceRef.current.isSupported()) {
      toast({
        title: "Voice Recognition Not Supported",
        description: "Please use Chrome browser for voice features",
        variant: "destructive"
      });
    }

    return () => {
      voiceRef.current?.stop();
    };
  }, [inputs]);

  const handleStart = () => {
    voiceRef.current?.start();
    setIsListening(true);
  };

  const handleStop = () => {
    voiceRef.current?.stop();
    setIsListening(false);
  };

  const handleEstimate = () => {
    const calculatedResult = calculateInsuranceCost(inputs);
    setResult(calculatedResult);
    toast({
      title: "Estimate Calculated",
      description: `Event cost: ${formatINR(calculatedResult.eventCost)}`
    });
  };

  const handleReadResult = () => {
    if (!result) {
      toast({
        title: "No Result Available",
        description: "Please calculate an estimate first"
      });
      return;
    }

    const text = `Your estimated event cost is ${formatINR(result.eventCost)}. 
      Basic plan has an annual premium of ${formatINR(result.plans[0].annualPremium)}. 
      Standard plan has an annual premium of ${formatINR(result.plans[1].annualPremium)}. 
      Premium plan has an annual premium of ${formatINR(result.plans[2].annualPremium)}.`;
    
    voiceRef.current?.speak(text);
    toast({
      title: "Reading Result",
      description: "Listen to your estimate"
    });
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Voice Assistant</CardTitle>
          <CardDescription>Use voice commands to input data and get estimates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Status */}
          <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
            <span className="font-medium">Status:</span>
            <Badge variant={status === 'Listening' ? 'default' : 'secondary'}>
              {status}
            </Badge>
          </div>

          {/* Controls */}
          <div className="flex gap-3 flex-wrap">
            <Button
              onClick={isListening ? handleStop : handleStart}
              variant={isListening ? 'destructive' : 'default'}
              size="lg"
            >
              {isListening ? (
                <>
                  <Square className="mr-2 h-5 w-5" />
                  Stop Listening
                </>
              ) : (
                <>
                  <Mic className="mr-2 h-5 w-5" />
                  Start Listening
                </>
              )}
            </Button>
            
            <Button onClick={handleEstimate} variant="outline" size="lg">
              <Play className="mr-2 h-5 w-5" />
              Predict from Speech
            </Button>
            
            <Button onClick={handleReadResult} variant="outline" size="lg" disabled={!result}>
              <Volume2 className="mr-2 h-5 w-5" />
              Read Result
            </Button>
          </div>

          {/* Transcript */}
          <div className="space-y-2">
            <label className="font-medium">Live Transcript:</label>
            <div className="min-h-[120px] p-4 bg-secondary/30 rounded-lg border border-border">
              <p className="text-sm whitespace-pre-wrap">
                {transcript || 'Start speaking to see transcript...'}
              </p>
            </div>
          </div>

          {/* Current Inputs Display */}
          <div className="space-y-2">
            <label className="font-medium">Current Input Values:</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Age</p>
                <p className="font-medium">{inputs.age}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">BMI</p>
                <p className="font-medium">{inputs.bmi}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Smoker</p>
                <p className="font-medium">{inputs.smoker ? 'Yes' : 'No'}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Accident</p>
                <p className="font-medium capitalize">{inputs.accidentSeverity}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Hosp. Days</p>
                <p className="font-medium">{inputs.hospitalizationDays}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Treatment</p>
                <p className="font-medium capitalize">{inputs.treatmentType}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="font-medium capitalize">{inputs.location}</p>
              </div>
              <div className="p-3 bg-secondary/20 rounded">
                <p className="text-xs text-muted-foreground">Children</p>
                <p className="font-medium">{inputs.children}</p>
              </div>
            </div>
          </div>

          {/* Voice Commands Help */}
          <div className="space-y-2">
            <label className="font-medium">Supported Commands:</label>
            <div className="p-4 bg-secondary/20 rounded-lg text-sm space-y-1">
              <p>• "Set age to 45" or "Age 45"</p>
              <p>• "BMI 24" or "Set BMI to 24"</p>
              <p>• "I am a smoker" or "Non smoker"</p>
              <p>• "Accident moderate" or "Severe accident"</p>
              <p>• "Hospitalization 5 days" or "5 days hospitalization"</p>
              <p>• "Treatment ICU" or "Surgery" or "Outpatient"</p>
              <p>• "Location metro" or "Urban" or "Rural"</p>
              <p>• "2 children"</p>
              <p>• "Estimate now" - Run calculation</p>
              <p>• "Read result" - Hear the results</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Voice Estimate Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Estimated Event Cost</p>
              <p className="text-4xl font-bold text-primary">{formatINR(result.eventCost)}</p>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Plan</TableHead>
                  <TableHead>Annual Premium</TableHead>
                  <TableHead>Expected Payout</TableHead>
                  <TableHead>Deductible</TableHead>
                  <TableHead>Coverage Cap</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.plans.map((plan) => (
                  <TableRow key={plan.name}>
                    <TableCell className="font-medium">{plan.name}</TableCell>
                    <TableCell>{formatINR(plan.annualPremium)}</TableCell>
                    <TableCell>{formatINR(plan.expectedPayout)}</TableCell>
                    <TableCell>{formatINR(plan.deductible)}</TableCell>
                    <TableCell>{formatINR(plan.coverageCap)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default VoiceAssistant;
