import { useEffect, useRef } from 'react';
import type { Message } from './types';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';

interface MessagesListProps {
   messages: Message[];
   isBotTyping: boolean;
}

function MessagesList({ messages, isBotTyping }: MessagesListProps) {
   const messagesEndRef = useRef<HTMLDivElement>(null);

   // Auto-scroll to bottom when messages change or bot is typing
   useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
   }, [messages, isBotTyping]);

   return (
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
         {messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
               No messages yet. Start a conversation!
            </div>
         ) : (
            <>
               {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
               ))}
               {isBotTyping && <TypingIndicator />}
            </>
         )}
         <div ref={messagesEndRef} />
      </div>
   );
}

export default MessagesList;
