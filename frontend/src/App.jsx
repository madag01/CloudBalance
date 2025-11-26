import { Layout } from "./components/Layout"
import Test from "./components/Test"
import { LoginPage } from "./pages/LoginPage"
import {Routes,Route, Navigate} from 'react-router-dom'


function App() {

  return (
    <Routes>
      <Route path="/login" element={<Layout/>}/>

    </Routes>
  )
}

export default App
