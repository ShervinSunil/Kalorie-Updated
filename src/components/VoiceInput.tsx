import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff } from 'lucide-react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { toast } from 'sonner';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
}

const VoiceInput = ({ onTranscript }: VoiceInputProps) => {
  const { isListening, transcript, isSupported, startListening, stopListening } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      onTranscript(transcript);
    }
  }, [transcript, onTranscript]);

  const handleToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <Button
        variant="outline"
        disabled
        onClick={() => toast.error('Speech recognition is not supported in your browser')}
      >
        <MicOff className="h-4 w-4 mr-2" />
        Voice Not Available
      </Button>
    );
  }

  return (
    <Button
      variant={isListening ? 'destructive' : 'outline'}
      onClick={handleToggle}
      className={isListening ? 'animate-pulse' : ''}
    >
      {isListening ? <MicOff className="h-4 w-4 mr-2" /> : <Mic className="h-4 w-4 mr-2" />}
      {isListening ? 'Stop Recording' : 'Voice Input'}
    </Button>
  );
};

export default VoiceInput;
