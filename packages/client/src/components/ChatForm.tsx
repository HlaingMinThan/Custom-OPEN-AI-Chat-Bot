import { useForm } from 'react-hook-form';
import { forwardRef, useImperativeHandle } from 'react';
import { Button } from './ui/button';
import type { ChatFormData } from './types';

const MAX_MESSAGE_LENGTH = 1000;

interface ChatFormProps {
   onSubmit: (data: ChatFormData) => void;
   isSubmitting: boolean;
}

export interface ChatFormRef {
   reset: () => void;
}

const ChatForm = forwardRef<ChatFormRef, ChatFormProps>(
   ({ onSubmit, isSubmitting }, ref) => {
      const {
         register,
         handleSubmit,
         formState: { errors, isValid },
         watch,
         reset,
      } = useForm<ChatFormData>({
         mode: 'onChange',
         defaultValues: {
            prompt: '',
         },
      });

      useImperativeHandle(ref, () => ({
         reset: () => reset(),
      }));

      const messageValue = watch('prompt');
      const currentLength = messageValue?.length || 0;

      const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
         if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (isValid && !isSubmitting) {
               handleSubmit(onSubmit)();
            }
         }
      };

      return (
         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
               <textarea
                  autoFocus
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
      );
   }
);

ChatForm.displayName = 'ChatForm';

export default ChatForm;
