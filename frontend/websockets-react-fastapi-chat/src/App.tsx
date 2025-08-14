import { useState } from 'react'
import './App.css'

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className='app-container'>
      <div className="login-controls">
        <div className="username-div">
          <label className="username-label">Username:</label>
          <input type="text" className="username-input" />
        </div>
        <div className="password-div">
          <label className="password-label">Password:</label>
          <input type="text" className="password-input" />
        </div>
        <button className="login-button">Login</button>
        <button disabled={loggedIn ? false : true} className="logout-button">Logout</button>
      </div>
      <div className="textarea-div">
        <textarea disabled={true} className="messages-textarea"></textarea>
      </div>
      <div className="input-controls">
        <input disabled={loggedIn ? false : true} type="text" placeholder='Message' className="text-input" />
        <button disabled={loggedIn ? false : true} className="submit-button">Submit</button>
      </div>
    </div>
  )
}

export default App
