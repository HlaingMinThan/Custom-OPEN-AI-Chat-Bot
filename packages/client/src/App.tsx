import { useEffect } from 'react';
import { Button } from './components/ui/button';
import ChatBot from './components/ChatBot';

function App() {
   useEffect(() => {
      fetch('/api/hello')
         .then((res) => res.json())
         .then((data) => console.log(data));
   });
   return <ChatBot />;
}

export default App;
