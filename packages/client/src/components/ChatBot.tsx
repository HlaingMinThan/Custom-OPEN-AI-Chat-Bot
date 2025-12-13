import { useForm } from 'react-hook-form';
import { Button } from './ui/button';
import axios from 'axios';
import { useRef } from 'react';

interface ChatFormData {
   prompt: string;
}

const MAX_MESSAGE_LENGTH = 1000;

function ChatBot() {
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
   const messageValue = watch('prompt');
   const currentLength = messageValue?.length || 0;

   const onSubmit = async ({ prompt }: ChatFormData) => {
      try {
         let { data } = await axios.post('/api/chat', {
            prompt,
            conversationId: conversationId.current,
         });
         console.log('Submitted message:', data);
         // Reset form after successful submission
         reset();
      } catch (error) {
         console.error('Error submitting message:', error);
      }
   };

   return (
      <div className="w-full max-w-2xl mx-auto p-4">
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
                  placeholder="Type your message here..."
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
