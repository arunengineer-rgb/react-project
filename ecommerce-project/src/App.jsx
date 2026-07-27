import { Route, Routes } from 'react-router';
import './App.css'
import {HomePage} from './pages/Homepage';
import {CheckOut} from './pages/Checkout';
import {Orders} from './pages/Orders';
import {Tracking} from './pages/Tracking';


function App() {
  return (
    <>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/checkout/" element={<CheckOut />} />
        <Route path="/orders/" element={<Orders />} />
        <Route path="/tracking/" element={<Tracking />} />
      </Routes>
    </>
  )
}

export default App
