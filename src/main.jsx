import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import Contextshare from './context/Contextshare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId='182627506119-j7433jpu517kcp37ouf87hnaqu1o01vl.apps.googleusercontent.com' > 

     <Contextshare> 
      <App /> 
     </Contextshare>


    </GoogleOAuthProvider>
    </BrowserRouter>
   
  </StrictMode>,
)
