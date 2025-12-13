import { useEffect } from 'react';
import ChatBot from './components/ChatBot';

function App() {
   useEffect(() => {
      fetch('/api/hello')
         .then((res) => res.json())
         .then((data) => console.log(data));
   });
   return (
      <div className="h-screen w-screen">
         <ChatBot />
      </div>
   );
}

export default App;
