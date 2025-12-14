function TypingIndicator() {
   return (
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
   );
}

export default TypingIndicator;
