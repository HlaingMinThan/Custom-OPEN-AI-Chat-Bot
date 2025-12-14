import Markdown from 'react-markdown';
import type { Message } from './types';

interface ChatMessageProps {
   message: Message;
}

function ChatMessage({ message }: ChatMessageProps) {
   return (
      <div
         className={`flex ${
            message.role === 'user' ? 'justify-end' : 'justify-start'
         }`}
      >
         <div
            className={`max-w-[80%] rounded-lg px-4 py-2 ${
               message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
            }`}
         >
            <div
               className="text-sm whitespace-pre-wrap wrap-break-word"
               onCopy={(e) => {
                  const selection = window.getSelection()?.toString().trim();
                  if (selection) {
                     e.preventDefault();
                     e.clipboardData.setData('text/plain', selection);
                  }
               }}
            >
               <Markdown>{message.content}</Markdown>
            </div>
            <div
               className={`text-xs mt-1 ${
                  message.role === 'user'
                     ? 'text-primary-foreground/70'
                     : 'text-muted-foreground/70'
               }`}
            >
               {message.timestamp.toLocaleTimeString()}
            </div>
         </div>
      </div>
   );
}

export default ChatMessage;
