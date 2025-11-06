
import { ChatMessage } from '../types';

export const mockChatMessages: ChatMessage[] = [
  { 
    id: 'msg1', 
    userId: 'teacher1', 
    username: 'Teacher1', 
    text: 'Welcome to the student chat room! Feel free to discuss topics and help each other.', 
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() // 5 mins ago
  },
  { 
    id: 'msg2', 
    userId: 'student1', 
    username: 'Student1', 
    text: 'Hi everyone! 👋 Anyone working on the Algebra homework?', 
    timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString() // 3 mins ago
  },
];

export const addChatMessage = (userId: string, username: string, text?: string, imageUrl?: string): ChatMessage => {
  const newMessage: ChatMessage = {
    id: `msg${Date.now()}`, // Simple unique ID
    userId,
    username,
    text,
    imageUrl,
    timestamp: new Date().toISOString(),
  };
  // In a real app, this would send the message to a backend.
  // For mock, we don't persist it here but App.tsx will update its local state.
  return newMessage; 
};
