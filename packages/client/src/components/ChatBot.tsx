import { useRef, useState } from 'react';
import axios from 'axios';
import type { Message, ChatFormData } from './types';
import MessagesList from './MessagesList';
import ChatForm, { type ChatFormRef } from './ChatForm';
import { playMessageSentSound, playMessageReceivedSound } from '../lib/sound';

function ChatBot() {
   const [messages, setMessages] = useState<Message[]>([]);
   const [isBotTyping, setIsBotTyping] = useState(false);
   const [isSubmitting, setIsSubmitting] = useState(false);
   const conversationId = useRef(crypto.randomUUID());
   const chatFormRef = useRef<ChatFormRef>(null);

   const onSubmit = async ({ prompt }: ChatFormData) => {
      // Add user message to state
      const userMessage: Message = {
         id: crypto.randomUUID(),
         role: 'user',
         content: prompt,
         timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);
      playMessageSentSound();

      // Show typing indicator
      setIsBotTyping(true);
      setIsSubmitting(true);

      try {
         setTimeout(() => {
            chatFormRef.current?.reset();
         }, 100);
         let { data } = await axios.post('/api/chat', {
            prompt,
            conversationId: conversationId.current,
         });
         // Hide typing indicator and add bot response
         setIsBotTyping(false);
         setIsSubmitting(false);

         const botMessage: Message = {
            id: crypto.randomUUID(),
            role: 'bot',
            content: data.message,
            timestamp: new Date(),
         };
         setMessages((prev) => [...prev, botMessage]);
         playMessageReceivedSound();
      } catch (error) {
         console.error('Error submitting message:', error);
         // Hide typing indicator and add error message
         setIsBotTyping(false);
         setIsSubmitting(false);
         chatFormRef.current?.reset();
         const errorMessage: Message = {
            id: crypto.randomUUID(),
            role: 'bot',
            content: 'Sorry, I encountered an error. Please try again.',
            timestamp: new Date(),
         };
         setMessages((prev) => [...prev, errorMessage]);
      }
   };

   return (
      <div className="w-full max-w-2xl mx-auto p-4 flex flex-col h-full">
         <MessagesList messages={messages} isBotTyping={isBotTyping} />
         <ChatForm
            ref={chatFormRef}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
         />
      </div>
   );
}

export default ChatBot;
