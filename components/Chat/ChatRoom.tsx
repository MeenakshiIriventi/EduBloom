
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ChatMessage, AppOutletContext, STUDY_BOT_USER_ID, STUDY_BOT_USERNAME } from '../../types';
import { mockChatMessages, addChatMessage } from '../../services/chatService';
import { generateTextWithGemini } from '../../services/geminiService';
import PageContainer from '../common/PageContainer';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';
import ChatMessageItem from './ChatMessageItem';
import LoadingSpinner from '../common/LoadingSpinner';
import { PaperAirplaneIcon, PhotoIcon } from '@heroicons/react/24/solid';

const ChatRoom: React.FC = () => {
  const { currentUser } = useOutletContext<AppOutletContext>();
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isBotTyping]);

  const fetchBotResponse = useCallback(async (userQuery: string) => {
    setIsBotTyping(true);
    try {
      const prompt = `You are a helpful and friendly Study Bot for students. Keep your answers concise and easy to understand. A student asked: "${userQuery}".`;
      const botText = await generateTextWithGemini(prompt);
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        userId: STUDY_BOT_USER_ID,
        username: STUDY_BOT_USERNAME,
        text: botText,
        timestamp: new Date().toISOString(),
        isBot: true,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error fetching bot response:", error);
      const errorMessage: ChatMessage = {
        id: `bot-error-${Date.now()}`,
        userId: STUDY_BOT_USER_ID,
        username: STUDY_BOT_USERNAME,
        text: "Sorry, I encountered an error and couldn't process your request. Please try again later.",
        timestamp: new Date().toISOString(),
        isBot: true,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsBotTyping(false);
    }
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim() === '' || !currentUser) return;

    const userMessageText = newMessage.trim();
    const userMessage = addChatMessage(currentUser.id, currentUser.username, userMessageText);
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setNewMessage('');

    if (userMessageText.toLowerCase().startsWith('@studybot ')) {
      const queryForBot = userMessageText.substring('@studybot '.length).trim();
      if (queryForBot) {
        fetchBotResponse(queryForBot);
      } else {
         const botMessage: ChatMessage = {
            id: `bot-clarify-${Date.now()}`,
            userId: STUDY_BOT_USER_ID,
            username: STUDY_BOT_USERNAME,
            text: "Hi there! If you want to ask me something, please provide a question after '@StudyBot '.",
            timestamp: new Date().toISOString(),
            isBot: true,
          };
        setMessages(prev => [...prev, botMessage]);
      }
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0] && currentUser) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        const message = addChatMessage(currentUser.id, currentUser.username, undefined, imageUrl);
        setMessages(prevMessages => [...prevMessages, message]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <PageContainer title="Student Chat Room">
      <Card className="flex flex-col h-[calc(100vh-200px)] max-h-[700px]">
        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50 rounded-t-lg">
          {messages.map(msg => (
            <ChatMessageItem key={msg.id} message={msg} currentUserId={currentUser?.id || ''} />
          ))}
          {isBotTyping && (
            <div className="flex justify-start">
              <div className="max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl bg-sky-100 text-sky-800 rounded-bl-none">
                <div className="flex items-center">
                  <LoadingSpinner size="sm" color="text-sky-600" />
                  <span className="ml-2 text-sm italic">{STUDY_BOT_USERNAME} is typing...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
          <div className="flex items-center space-x-2">
            <Button
              variant="icon"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload image"
            >
              <PhotoIcon className="h-6 w-6 text-gray-500 hover:text-emerald-500" />
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
            <Input
              id="chat-message-input"
              type="text"
              placeholder="Type your message or ask @StudyBot..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-grow"
              aria-label="Chat message input"
            />
            <Button onClick={handleSendMessage} color="primary" aria-label="Send message" disabled={isBotTyping}>
              <PaperAirplaneIcon className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Card>
    </PageContainer>
  );
};

export default ChatRoom;