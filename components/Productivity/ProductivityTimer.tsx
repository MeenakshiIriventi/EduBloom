import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageContainer from '../common/PageContainer';
import Button from '../common/Button';
import Card from '../common/Card';
import { AppOutletContext } from '../../types';
import { PlayIcon, PauseIcon, StopIcon, VideoCameraIcon, VideoCameraSlashIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';
import { checkPlantGrowth } from '../../services/plantService';

const ProductivityTimer: React.FC = () => {
  const outletContext = useOutletContext<AppOutletContext>();
  const handleFertilizePlant = outletContext.handleFertilizePlant;
  const setPlant = outletContext.setPlant;
  const [time, setTime] = useState(0); // in seconds
  const [isActive, setIsActive] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerIntervalRef = useRef<number | null>(null);

  const formatTime = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return hours.toString().padStart(2, '0') + ':' + minutes.toString().padStart(2, '0') + ':' + seconds.toString().padStart(2, '0');
  };

  const turnOffCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsCameraOn(false);
    setCameraError(null);
  }, []);

  const startTimer = useCallback(() => {
    setIsActive(true);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = window.setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);
  }, []);

  const pauseTimer = useCallback(() => {
    setIsActive(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
  }, []);

  const stopTimer = useCallback(() => {
    pauseTimer();
    if (time > 0) {
      handleFertilizePlant();
      if (time > 1800 && isCameraOn) { // 30 minutes
        setPlant(prev => checkPlantGrowth({ ...prev, sunlightHours: prev.sunlightHours + Math.floor(time / 3600) }));
      }
      alert('Productivity session ended. Time: ' + formatTime(time) + '. Fertilizer added to plant!');
    }
    setTime(0);
    turnOffCamera();
  }, [pauseTimer, time, handleFertilizePlant, isCameraOn, setPlant, turnOffCamera]);

  const toggleCamera = async () => {
    if (isCameraOn) {
      turnOffCamera();
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setIsCameraOn(true);
        setCameraError(null);
      } catch (err) {
        console.error('Error accessing camera:', err);
        setCameraError('Could not access camera. Please check permissions and try again.');
        alert('Could not access camera. Please check permissions.');
      }
    }
  };

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      turnOffCamera();
    };
  }, [turnOffCamera]);

  return (
    <PageContainer title="Productivity Timer">
      <Card className="max-w-2xl mx-auto text-center p-6 shadow-lg rounded-lg bg-white">
        <h2 className="text-5xl font-extrabold text-emerald-600 mb-8">{formatTime(time)}</h2>

        <div className="mb-6">
          <Button
            onClick={toggleCamera}
            color={isCameraOn ? 'danger' : 'secondary'}
            variant="outline"
            className="mb-4 flex items-center justify-center space-x-2 hover:bg-emerald-100 transition"
          >
            {isCameraOn ? (
              <VideoCameraSlashIcon className="h-5 w-5 text-red-600" />
            ) : (
              <VideoCameraIcon className="h-5 w-5 text-emerald-600" />
            )}
            <span>{isCameraOn ? 'Turn Camera Off' : 'Turn Camera On (Optional)'}</span>
          </Button>
          <div
            className={`w-full aspect-video rounded-md overflow-hidden border ${
              isCameraOn ? 'border-emerald-500' : 'border-gray-300'
            } bg-gray-50 flex items-center justify-center relative`}
          >
            {isCameraOn && !cameraError ? (
              <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover rounded-md"></video>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 px-4">
                <ExclamationTriangleIcon className="h-10 w-10 mb-2 text-red-500" />
                <p className="text-center">{cameraError || 'Camera is off. Turn on for focus tracking (conceptual).'}</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          {!isActive ? (
            <Button onClick={startTimer} color="primary" size="lg" disabled={isActive} className="flex items-center space-x-2">
              <PlayIcon className="h-6 w-6" /> <span>Start</span>
            </Button>
          ) : (
            <Button onClick={pauseTimer} color="warning" size="lg" disabled={!isActive} className="flex items-center space-x-2">
              <PauseIcon className="h-6 w-6" /> <span>Pause</span>
            </Button>
          )}
          <Button onClick={stopTimer} color="danger" size="lg" disabled={time === 0 && !isActive} className="flex items-center space-x-2">
            <StopIcon className="h-6 w-6" /> <span>Stop & Save</span>
          </Button>
        </div>
        <p className="mt-6 text-sm text-gray-600">
          Using the timer adds fertilizer to your plant. Longer, focused sessions (with camera conceptually on) might yield better plant growth!
        </p>
      </Card>
    </PageContainer>
  );
};

export default ProductivityTimer;
