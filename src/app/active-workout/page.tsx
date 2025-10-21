
'use client';

import { useState, useEffect, useCallback, Suspense, useRef } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Repeat,
  Video,
  VideoOff,
  ChevronLeft,
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useRouter, useSearchParams } from 'next/navigation';
import { workoutPlans, programs } from '@/lib/workout-data';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

import * as tmImage from '@teachablemachine/image';
import * as tf from '@tensorflow/tfjs';
import { Label } from '@/components/ui/label';

const URL = "https://teachablemachine.withgoogle.com/models/W4mKdL_MT/";


const defaultWorkoutPlan = [
  { name: 'Rest', duration: 15, type: 'rest' },
  { name: 'Push-ups', duration: 45, type: 'exercise' },
  { name: 'Rest', duration: 15, type: 'rest' },
  { name: 'Squats', duration: 45, type: 'exercise' },
  { name: 'Rest', duration: 15, type: 'rest' },
  { name: 'Plank', duration: 60, type: 'exercise' },
];

type Prediction = {
  className: string;
  probability: number;
};

function ActiveWorkoutComponent() {
  const router = useRouter();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const programId = searchParams.get('program');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);

  const [repCount, setRepCount] = useState(0);
  const repStateRef = useRef<'up' | 'down'>('down');

  const [predictions, setPredictions] = useState<Prediction[]>([]);

  const modelRef = useRef<tmImage.CustomMobileNet | null>(null);
  const webcamRef = useRef<tmImage.Webcam | null>(null);
  const requestRef = useRef<number>();

  const isSparring = programId === 'sparring-session';
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const recordedChunksRef = useRef<Blob[]>([]);

  const program = programs.find(p => p.id === programId);
  const workoutPlan = workoutPlans[programId as keyof typeof workoutPlans] || defaultWorkoutPlan;

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(workoutPlan[0].duration);
  const [isPaused, setIsPaused] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isWorkoutFinished, setIsWorkoutFinished] = useState(false);

  const totalDuration = workoutPlan.reduce((acc, curr) => acc + curr.duration, 0);
  const completedDuration = workoutPlan.slice(0, currentExerciseIndex).reduce((acc, curr) => acc + curr.duration, 0) + (workoutPlan[currentExerciseIndex].duration - timeLeft);
  
  const predict = async () => {
    if (isSparring) return;
    if (modelRef.current && webcamRef.current) {
      const { canvas } = webcamRef.current;
      if(canvas){
        const prediction = await modelRef.current.predict(canvas);
        setPredictions(prediction);
        
        if (prediction.length < 2) return;

        // Use the first class as 'up' and the second as 'down'
        const upPrediction = prediction[0];
        const downPrediction = prediction[1];

        const isUp = upPrediction && upPrediction.probability >= 0.8;
        const isDown = downPrediction && downPrediction.probability >= 0.8;
        
        if (repStateRef.current === 'down' && isUp) {
          repStateRef.current = 'up';
        } else if (repStateRef.current === 'up' && isDown) {
          setRepCount(prev => prev + 1);
          repStateRef.current = 'down';
        }
      }
    }
  };

  const loop = async () => {
    if (webcamRef.current) {
        webcamRef.current.update();
        await predict();
        requestRef.current = requestAnimationFrame(loop);
    }
  };

  const initTeachableMachine = async (stream: MediaStream) => {
      const modelURL = URL + 'model.json';
      const metadataURL = URL + 'metadata.json';
      
      try {
        await tf.ready(); // Ensure TensorFlow.js is ready
        modelRef.current = await tmImage.load(modelURL, metadataURL);
        
        const maxPredictions = modelRef.current.getTotalClasses();
        setPredictions(Array.from({ length: maxPredictions }, (_, i) => ({
            className: modelRef.current.getClassLabels()[i],
            probability: 0
        })));


        const flip = true;
        // Use the stream from getCameraPermission
        webcamRef.current = new tmImage.Webcam(200, 200, flip);
        await webcamRef.current.setup({ deviceId: stream.getVideoTracks()[0].getSettings().deviceId }); // Pass deviceId
        await webcamRef.current.play();
        
        // Use the same video element for both display and prediction
        if(videoRef.current){
          videoRef.current.srcObject = webcamRef.current.webcam.srcObject;
        }

        repStateRef.current = 'down'; // Initialize state
        requestRef.current = requestAnimationFrame(loop);
      } catch (error) {
        console.error("Error initializing Teachable Machine:", error);
         toast({
          variant: 'destructive',
          title: 'Model Failed to Load',
          description: 'Could not load the gesture recognition model. Please check the URL and your connection.',
        });
      }
  };

  const handleStartRecording = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };
      mediaRecorderRef.current.onstart = () => setIsRecording(true);
      mediaRecorderRef.current.onstop = () => setIsRecording(false);
      mediaRecorderRef.current.start();
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      toast({
        title: "Recording Stopped",
        description: "Your sparring session has been recorded.",
      });
    }
  };

  const downloadRecording = () => {
    if (recordedChunksRef.current.length > 0) {
      const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sparring-session-${new Date().toISOString()}.webm`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      recordedChunksRef.current = []; // Clear chunks after download
    }
  };


  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        if (!isSparring) {
          // Clone the stream for TM to avoid conflicts if needed, or just pass it
          initTeachableMachine(stream);
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
        if(requestRef.current){
            cancelAnimationFrame(requestRef.current);
        }
        if(webcamRef.current){
            webcamRef.current.stop();
        }
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
        }
        // Stop camera stream on cleanup
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast, isSparring]);


  const playSound = useCallback((sound: 'tick' | 'end' | 'countdown') => {
    if (!isMuted) {
      let audioSrc;
      switch(sound) {
        case 'end':
          audioSrc = '/boxingbell.mp3';
          break;
        case 'countdown':
          audioSrc = '/boxingbell.mp3';
          break;
        case 'tick':
        default:
          audioSrc = '/boxingbell.mp3'; // Default tick
          break;
      }
      const audio = new Audio(audioSrc);
      audio.play().catch(e => console.error("Audio playback failed", e));
    }
  }, [isMuted]);

  const saveWorkout = useCallback(() => {
    if (!program) return;
    if (isSparring && isRecording) {
      handleStopRecording();
    }

    const newWorkout = {
      exercise: program.title,
      duration: `${Math.round(totalDuration / 60)} min`,
      intensity: 'High', // Sparring is high intensity
      date: new Date().toISOString().split('T')[0],
    };

    const existingWorkouts = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    const updatedWorkouts = [newWorkout, ...existingWorkouts];
    localStorage.setItem('workoutHistory', JSON.stringify(updatedWorkouts));
    
    toast({
      title: "Workout Saved!",
      description: `Your "${program.title}" session has been logged.`,
    });
  }, [program, totalDuration, toast, isSparring, isRecording]);

  const goToNextExercise = useCallback(() => {
    playSound('end');
    if (currentExerciseIndex < workoutPlan.length - 1) {
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      setTimeLeft(workoutPlan[nextIndex].duration);
      setRepCount(0); // Reset reps for next exercise
      repStateRef.current = 'down'; // Reset rep state
      setIsPaused(false); // Automatically start the next exercise timer
    } else {
      setIsWorkoutFinished(true);
      setIsPaused(true);
      saveWorkout();
    }
  }, [currentExerciseIndex, playSound, workoutPlan, saveWorkout]);
  
  useEffect(() => {
    if (isSparring) return; // Don't auto-advance for sparring
    
    const isRepBasedExercise = workoutPlan[currentExerciseIndex].type === 'exercise';

    if (isRepBasedExercise && repCount >= 12) {
      goToNextExercise();
    }
  }, [repCount, goToNextExercise, workoutPlan, currentExerciseIndex, isSparring]);


  useEffect(() => {
    if (isPaused || isWorkoutFinished) {
      return;
    }

    if (timeLeft <= 0) {
      goToNextExercise();
      return;
    }
    
    const isSparringRound = isSparring && workoutPlan[currentExerciseIndex].type === 'exercise';

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
      
      if (isSparringRound) {
        if (timeLeft > 1 && timeLeft <= 4) { // 3 beeps for last 3 seconds
            playSound('countdown');
        }
      } else {
        if (timeLeft > 1 && timeLeft <= 4) {
            playSound('tick');
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isPaused, isWorkoutFinished, goToNextExercise, playSound, programId, currentExerciseIndex, workoutPlan, isSparring]);

  const handleSkip = () => {
    goToNextExercise();
  };

  const handlePauseToggle = () => {
    setIsPaused(!isPaused);
  };

  const handleRestart = () => {
    setCurrentExerciseIndex(0);
    setTimeLeft(workoutPlan[0].duration);
    setIsWorkoutFinished(false);
    setIsPaused(true);
    setRepCount(0);
    repStateRef.current = 'down';
    recordedChunksRef.current = [];
    if (isRecording) {
      handleStopRecording();
    }
  };

  const currentExercise = workoutPlan[currentExerciseIndex];
  const nextExercise = currentExerciseIndex < workoutPlan.length - 1 ? workoutPlan[currentExerciseIndex + 1] : null;

  if (isWorkoutFinished) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Workout Complete!</CardTitle>
                    <CardDescription>Great job finishing your session.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>You have successfully completed the {program?.title || 'workout'}. The session has been saved to your history.</p>
                     {isSparring && recordedChunksRef.current.length > 0 && (
                        <Button onClick={downloadRecording} className="w-full">
                            Download Recording
                        </Button>
                    )}
                </CardContent>
                <CardFooter className="flex-col space-y-2">
                    <Button onClick={handleRestart} className="w-full">
                        <RotateCcw className="mr-2" />
                        Workout Again
                    </Button>
                    <Button variant="outline" onClick={() => router.push('/dashboard')} className="w-full">
                        Back to Dashboard
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Workouts
        </Button>
      </div>
      <Card>
         <CardContent className="p-4">
           <div className="relative mb-4">
            {!isSparring && (
             <div className="absolute top-2 left-2 z-10 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-white">
                <Repeat className="h-5 w-5" />
                <span className="text-lg font-bold">{repCount}</span>
              </div>
            )}
            {isSparring && (
                <Button 
                    onClick={isRecording ? handleStopRecording : handleStartRecording} 
                    size="icon" 
                    className="absolute top-2 right-2 z-10"
                    variant={isRecording ? 'destructive' : 'secondary'}
                >
                    {isRecording ? <VideoOff /> : <Video />}
                </Button>
            )}
            <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted -scale-x-100" autoPlay muted playsInline />
            {!hasCameraPermission && (
              <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/50">
                <Alert variant="destructive" className="w-auto">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access to use this feature.
                    </AlertDescription>
                </Alert>
              </div>
            )}
          </div>
          {!isSparring && predictions.length > 0 && (
            <div className="space-y-2">
                {predictions.map((prediction) => (
                    <div key={prediction.className} className="space-y-1">
                        <div className="flex justify-between text-sm">
                            <Label>{prediction.className}</Label>
                            <span className="text-muted-foreground">{(prediction.probability * 100).toFixed(0)}%</span>
                        </div>
                        <Progress value={prediction.probability * 100} />
                    </div>
                ))}
            </div>
           )}
        </CardContent>
        <CardHeader className="text-center pt-0">
           {program && (
             <CardTitle className="text-xl font-bold mb-2">{program.title}</CardTitle>
           )}
          <CardTitle className="text-3xl font-bold capitalize">{currentExercise.name.replace('-', ' ')}</CardTitle>
          <CardDescription>
            {currentExercise.type === 'rest' ? "Take a breath" : `Up next: ${nextExercise?.name || 'Finish'}`}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-6">
          <div className="relative h-64 w-64">
            <svg className="h-full w-full" viewBox="0 0 100 100">
              <circle
                className="stroke-current text-gray-200 dark:text-gray-700"
                strokeWidth="7"
                cx="50"
                cy="50"
                r="45"
                fill="transparent"
              ></circle>
              <circle
                className="stroke-current text-primary"
                strokeWidth="7"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="45"
                fill="transparent"
                strokeDasharray="283"
                strokeDashoffset={283 - (timeLeft / currentExercise.duration) * 283}
                transform="rotate(-90 50 50)"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl font-bold">{timeLeft}</span>
            </div>
          </div>
          <div className="w-full space-y-2">
            <Progress value={(completedDuration / totalDuration) * 100} />
            <div className="flex justify-between text-sm text-muted-foreground">
                <span>{new Date(completedDuration * 1000).toISOString().substr(14, 5)}</span>
                <span>{new Date(totalDuration * 1000).toISOString().substr(14, 5)}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center gap-4">
          <Button variant="outline" size="icon" onClick={() => setIsMuted(!isMuted)}>
            {isMuted ? <VolumeX /> : <Volume2 />}
          </Button>
          <Button size="lg" onClick={handlePauseToggle}>
            {isPaused ? <Play className="mr-2" /> : <Pause className="mr-2" />}
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline" size="icon" disabled={!nextExercise}>
                    <SkipForward />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to skip?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will end the current exercise and move to the next one.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSkip}>Skip</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function ActiveWorkoutPage() {
  return (
    <Suspense fallback={<div>Loading workout...</div>}>
      <ActiveWorkoutComponent />
    </Suspense>
  )
}

    