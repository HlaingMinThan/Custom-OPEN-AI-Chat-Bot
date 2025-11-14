import { useEffect } from 'react'

function App() {
  useEffect(() => {
    fetch('/api/hello').then(res => res.json())
    .then(data=> console.log(data))
  })
  return (
    <div className='text-2xl font-bold'>App</div>
  )
}

export default App