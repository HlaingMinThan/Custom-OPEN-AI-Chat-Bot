import { useEffect } from 'react';
import { Button } from './components/ui/button';

function App() {
   useEffect(() => {
      fetch('/api/hello')
         .then((res) => res.json())
         .then((data) => console.log(data));
   });
   return (
      <>
         <div className="text-2xl font-bold">App</div>
         <Button>Hello</Button>
      </>
   );
}

export default App;
