import { Route, Routes } from 'react-router-dom'
import { SignInPage } from './routes/SignIn/SignInPage'
import { SignOutPage } from './routes/SignOut/SignOutPage'
import { HomePage } from './routes/Home/HomePage'

function App() {
 
  return (
    <Routes>
      <Route path='/signin' element={<SignInPage />} />,
      <Route path='/signout' element={<SignOutPage />} />,
      <Route path='/home' element={<HomePage />} />,
    </Routes>
  )
}

export default App
