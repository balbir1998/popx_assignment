import { Outlet } from 'react-router';
import './App.css'

function App() {

  return (
    <main className='bg-[#FAFAFA] h-screen'>
      <div className='max-w-100 bg-[#F7F8F9] h-full border-2 border-[#EBEBEB] m-auto'>
        <Outlet />
      </div>
    </main>
  )
}

export default App;