import { useForm } from 'react-hook-form';
import { Button } from './ui/button';
import axios from 'axios';
import { useRef, useState, useEffect } from 'react';
import Markdown from 'react-markdown';

interface ChatFormData {
   prompt: string;
}

interface Message {
   id: string;
   role: 'user' | 'bot';
   content: string;
   timestamp: Date;
}

const MAX_MESSAGE_LENGTH = 1000;

function ChatBot() {
   const [messages, setMessages] = useState<Message[]>([]);
   const [isBotTyping, setIsBotTyping] = useState(false);
   const {
      register,
      handleSubmit,
      formState: { errors, isValid, isSubmitting },
      reset,
      watch,
   } = useForm<ChatFormData>({
      mode: 'onChange',
      defaultValues: {
         prompt: '',
      },
   });

   const conversationId = useRef(crypto.randomUUID());
   const messagesEndRef = useRef<HTMLDivElement>(null);
   const messageValue = watch('prompt');
   const currentLength = messageValue?.length || 0;

   // Auto-scroll to bottom when messages change or bot is typing
   useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
   }, [messages, isBotTyping]);

   const onSubmit = async ({ prompt }: ChatFormData) => {
      // Add user message to state
      const userMessage: Message = {
         id: crypto.randomUUID(),
         role: 'user',
         content: prompt,
         timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);

      // Show typing indicator
      setIsBotTyping(true);

      try {
         reset();
         let { data } = await axios.post('/api/chat', {
            prompt,
            conversationId: conversationId.current,
         });

         // Hide typing indicator and add bot response
         setIsBotTyping(false);
         const botMessage: Message = {
            id: crypto.randomUUID(),
            role: 'bot',
            content: data.message,
            timestamp: new Date(),
         };
         setMessages((prev) => [...prev, botMessage]);
      } catch (error) {
         console.error('Error submitting message:', error);
         // Hide typing indicator and add error message
         setIsBotTyping(false);
         const errorMessage: Message = {
            id: crypto.randomUUID(),
            role: 'bot',
            content: 'Sorry, I encountered an error. Please try again.',
            timestamp: new Date(),
         };
         setMessages((prev) => [...prev, errorMessage]);
      }
   };

   const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         if (isValid && !isSubmitting) {
            handleSubmit(onSubmit)();
         }
      }
   };

   return (
      <div className="w-full max-w-2xl mx-auto p-4 flex flex-col h-full">
         {/* Messages List */}
         <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {messages.length === 0 ? (
               <div className="text-center text-muted-foreground py-8">
                  No messages yet. Start a conversation!
               </div>
            ) : (
               <>
                  {messages.map((message) => (
                     <div
                        key={message.id}
                        className={`flex ${
                           message.role === 'user'
                              ? 'justify-end'
                              : 'justify-start'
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
                                 const selection = window
                                    .getSelection()
                                    ?.toString()
                                    .trim();
                                 if (selection) {
                                    e.preventDefault();
                                    e.clipboardData.setData(
                                       'text/plain',
                                       selection
                                    );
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
                  ))}
                  {isBotTyping && (
                     <div className="flex justify-start">
                        <div className="max-w-[80%] rounded-lg px-4 py-2 bg-muted text-muted-foreground">
                           <div className="flex items-center gap-1 py-1">
                              <div className="flex gap-1">
                                 <div className="w-2 h-2 bg-muted-foreground/70 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                 <div className="w-2 h-2 bg-muted-foreground/70 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                 <div className="w-2 h-2 bg-muted-foreground/70 rounded-full animate-bounce"></div>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}
               </>
            )}
            <div ref={messagesEndRef} />
         </div>

         {/* Chat Form */}
         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
               <textarea
                  {...register('prompt', {
                     required: 'Message is required',
                     maxLength: {
                        value: MAX_MESSAGE_LENGTH,
                        message: `Message must be less than ${MAX_MESSAGE_LENGTH} characters`,
                     },
                  })}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
                  className="w-full min-h-[120px] px-3 py-2 text-sm rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
                  maxLength={MAX_MESSAGE_LENGTH}
               />
               <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div>
                     {errors.prompt && (
                        <span className="text-destructive">
                           {errors.prompt.message}
                        </span>
                     )}
                  </div>
                  <span
                     className={
                        currentLength >= MAX_MESSAGE_LENGTH
                           ? 'text-destructive'
                           : ''
                     }
                  >
                     {currentLength} / {MAX_MESSAGE_LENGTH}
                  </span>
               </div>
            </div>
            <Button
               type="submit"
               disabled={!isValid || isSubmitting}
               className="w-full"
            >
               {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
         </form>
      </div>
   );
}

export default ChatBot;
