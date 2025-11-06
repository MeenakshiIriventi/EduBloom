
import React from 'react';
import { ChatMessage, STUDY_BOT_USER_ID, STUDY_BOT_USERNAME } from '../../types';
import { UserIcon } from '@heroicons/react/24/solid'; // Example icon for bot

interface ChatMessageItemProps {
  message: ChatMessage;
  currentUserId: string;
}

const ChatMessageItem: React.FC<ChatMessageItemProps> = ({ message, currentUserId }) => {
  const isCurrentUser = message.userId === currentUserId;
  const isBot = message.userId === STUDY_BOT_USER_ID;
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-2`}>
      {!isCurrentUser && !isBot && (
        <UserIcon className="h-8 w-8 text-gray-400 rounded-full mr-2 self-end" />
      )}
      {isBot && (
         <img src="https://cdn-icons-png.flaticon.com/512/1698/1698535.png" alt="Study Bot Icon" className="h-8 w-8 rounded-full mr-2 self-end bg-sky-200 p-1" />
      )}
      <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl shadow-sm ${
        isCurrentUser 
          ? 'bg-emerald-500 text-white rounded-br-none' 
          : isBot
          ? 'bg-sky-100 text-sky-800 rounded-bl-none'
          : 'bg-slate-200 text-gray-800 rounded-bl-none'
      }`}>
        {!isCurrentUser && (
          <p className={`text-xs font-semibold mb-1 ${isBot ? 'text-sky-700' : 'text-emerald-700'}`}>{message.username}</p>
        )}
        {message.text && <p className="text-sm break-words">{message.text}</p>}
        {message.imageUrl && (
          <img src={message.imageUrl} alt="User upload" className="mt-2 rounded-lg max-h-60 object-contain" />
        )}
        <p className={`text-xs mt-1 ${isCurrentUser ? 'text-emerald-100' : isBot ? 'text-sky-500' : 'text-gray-500'} text-right`}>{time}</p>
      </div>
    </div>
  );
};

export default ChatMessageItem;