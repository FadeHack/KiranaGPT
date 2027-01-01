'use client';

import { useState, useRef, KeyboardEvent } from 'react';

interface InputBarProps {
  onSendText: (text: string) => void;
  onSendImage: (file: File) => void;
  onSendVoice: (audioBlob: Blob) => void;
  isLoading?: boolean;
}

export default function InputBar({
  onSendText,
  onSendImage,
  onSendVoice,
  isLoading = false
}: InputBarProps) {
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleSendText = () => {
    if (inputValue.trim() && !isLoading) {
      onSendText(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onSendImage(file);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/ogg; codecs=opus' });
        onSendVoice(audioBlob);

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());

        // Reset recording state
        setIsRecording(false);
        setRecordingTime(0);
        if (recordingTimerRef.current) {
          clearInterval(recordingTimerRef.current);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please grant permission and try again.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const formatRecordingTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="whatsapp-input-bar">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Emoji Button */}
      <button
        className="whatsapp-input-button"
        disabled={isLoading || isRecording}
        title="Emoji"
      >
        <span className="text-xl">😊</span>
      </button>

      {/* Attachment Button */}
      <button
        className="whatsapp-input-button"
        onClick={handleAttachmentClick}
        disabled={isLoading || isRecording}
        title="Attach image"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/>
        </svg>
      </button>

      {/* Recording Indicator or Text Input */}
      {isRecording ? (
        <div className="flex-1 flex items-center gap-3 px-3 recording-indicator">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
          <span className="recording-timer">{formatRecordingTime(recordingTime)}</span>
          <span className="text-sm opacity-70">Recording voice message...</span>
        </div>
      ) : (
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message"
          className="whatsapp-text-input"
          disabled={isLoading}
        />
      )}

      {/* Microphone or Send Button */}
      {isRecording ? (
        <button
          className="whatsapp-input-button"
          onClick={stopRecording}
          title="Stop recording"
        >
          <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="2"/>
          </svg>
        </button>
      ) : inputValue.trim() ? (
        <button
          className="whatsapp-input-button"
          onClick={handleSendText}
          disabled={isLoading}
          title="Send message"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-[#00a884] border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-6 h-6 text-[#00a884]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          )}
        </button>
      ) : (
        <button
          className="whatsapp-input-button"
          onClick={handleMicClick}
          disabled={isLoading}
          title="Record voice message"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
          </svg>
        </button>
      )}
    </div>
  );
}
