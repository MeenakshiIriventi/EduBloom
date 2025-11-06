
import React, { useRef, useEffect, useState, useCallback } from 'react';
import PageContainer from '../common/PageContainer';
import Button from '../common/Button';
import { VideoCameraIcon, MicrophoneIcon, PhoneXMarkIcon, HandRaisedIcon } from '@heroicons/react/24/solid';

const LiveClassView: React.FC = () => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isMicOn, setIsMicOn] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  const stopMediaTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if(localVideoRef.current) localVideoRef.current.srcObject = null;
    setIsCameraOn(false);
    setIsMicOn(false);
  }, []);

  const startStream = useCallback(async () => {
    try {
        stopMediaTracks(); // Ensure any existing stream is stopped before starting a new one
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = mediaStream;
        if (localVideoRef.current) {
            localVideoRef.current.srcObject = mediaStream;
        }
        setIsCameraOn(true);
        setIsMicOn(true);
    } catch (err) {
        console.error("Error accessing media devices:", err);
        alert("Could not access camera/microphone. Please check permissions.");
        stopMediaTracks(); // Clean up if permission denied
    }
  }, [stopMediaTracks]);

  const toggleMedia = useCallback(async (type: 'video' | 'audio') => {
    if (!streamRef.current) { 
        await startStream(); // Attempt to get stream if not already present
        // If startStream failed, it would have alerted, so we can return here
        if(!streamRef.current) return; 
    }

    if (type === 'video') {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !isCameraOn;
        setIsCameraOn(!isCameraOn);
      }
    } else if (type === 'audio') {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !isMicOn;
        setIsMicOn(!isMicOn);
      }
    }
  }, [isCameraOn, isMicOn, startStream]);
  

  useEffect(() => {
    startStream(); // Request permissions and start stream on mount
    return () => { // Cleanup on unmount
      stopMediaTracks();
    };
  }, [startStream, stopMediaTracks]);

  const leaveCall = () => {
    stopMediaTracks();
    alert("You have left the class.");
    // Add navigation or other logic for leaving, e.g., navigate('/');
  };

  return (
    <PageContainer title="Live Class: Introduction to Algebra">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-gray-800 rounded-lg aspect-video flex items-center justify-center text-white">
          <p>Teacher's Video / Screen Share Area</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow space-y-4">
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Your Video</h3>
            <div className="bg-gray-700 rounded aspect-video relative">
              <video ref={localVideoRef} autoPlay muted playsInline className="w-full h-full object-cover rounded"></video>
              {!isCameraOn && streamRef.current && <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white">Camera Off</div>}
              {!streamRef.current && <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 text-white p-2 text-center">Enable camera/mic permissions to start video.</div>}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Participants (3)</h3>
            <ul className="text-sm space-y-1">
              <li className="text-gray-600">You</li>
              <li className="text-gray-600">Teacher Smith</li>
              <li className="text-gray-600">Student Jane</li>
            </ul>
          </div>
          <div className="border-t pt-4">
             <h3 className="font-semibold text-gray-700 mb-2">Class Chat</h3>
             <div className="h-32 border rounded p-2 overflow-y-auto text-sm bg-gray-50">
                <p><span className="font-semibold text-emerald-600">Teacher:</span> Welcome everyone!</p>
                <p><span className="font-semibold text-sky-600">You:</span> Hi!</p>
             </div>
             <input type="text" placeholder="Type message..." className="w-full p-2 border rounded mt-2"/>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg shadow flex justify-center items-center space-x-3">
        <Button onClick={() => toggleMedia('audio')} color={isMicOn ? "primary" : "default"} variant="icon" disabled={!streamRef.current}>
          <MicrophoneIcon className="h-6 w-6" /> <span className="ml-1 hidden sm:inline">{isMicOn ? 'Mute' : 'Unmute'}</span>
        </Button>
        <Button onClick={() => toggleMedia('video')} color={isCameraOn ? "primary" : "default"} variant="icon" disabled={!streamRef.current}>
          <VideoCameraIcon className="h-6 w-6" /> <span className="ml-1 hidden sm:inline">{isCameraOn ? 'Cam Off' : 'Cam On'}</span>
        </Button>
        <Button onClick={() => alert("Hand Raised!")} color="secondary" variant="icon">
            <HandRaisedIcon className="h-6 w-6" /> <span className="ml-1 hidden sm:inline">Raise Hand</span>
        </Button>
        <Button onClick={leaveCall} color="danger" variant="solid">
          <PhoneXMarkIcon className="h-6 w-6 sm:mr-2" /> <span className="hidden sm:inline">Leave Class</span>
        </Button>
      </div>
    </PageContainer>
  );
};

export default LiveClassView;