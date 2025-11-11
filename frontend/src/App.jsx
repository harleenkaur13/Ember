import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserLayout from './components/Layout/UserLayout'
import Home from './pages/Home'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserLayout />}>
          {/* User layout */}
          <Route index element={<Home/>}/> 
          {/* when you have nested routes, index means this is the default route for this parent */}
        </Route>
        <Route>
          {/* Admin layout */}
        </Route>
      </Routes>
    </BrowserRouter> 
  )
}

export default App