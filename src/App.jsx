import { useState } from 'react'
import Header from "./components/Header"
import UserCards from './components/UserCards';

function App() {

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);
  
  const handleSubmit = (e) =>{

    e.preventDefault();

    const user = {name, email, password};

    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword('');

    console.log(users);
  }

  return (
    <>
      <Header name={"Christine P. De Padua"} course={"BSIT3A"}/>

      <form 
        onSubmit={handleSubmit} 
        className="flex flex-col items-center justify-center mt-10 w-full"
      >
      
        <div className="p-3 w-full max-w-md"> 
            <input 
              type="text" 
              name="name" 
              className='border-2 border-gray-400 p-2 rounded w-full'
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Enter your Name"
            />

        </div>
        
        <div className="p-3 w-full max-w-md">
            <input 
              type="text" 
              name="email" 
              className='border-2 border-gray-400 p-2 rounded w-full'
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email"
            />

        </div>

        <div className="p-3 w-full max-w-md">
            <input 
              type="text" 
              name="password" 
              className='border-2 border-gray-400 p-2 rounded w-full'
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Enter your password"
            />

        </div>

        <div className="p-3 w-full max-w-md">
            <button 
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full transition duration-200"
                onClick={() => handleSubmit}
            >
                Submit
            </button>
        </div>
      </form>

      <section>
        <UserCards users={users}/>
      </section>
    </>

  )
}

export default App