import { useState } from 'react'
import './App.css'
import CustomerCRUD from './components/customercrud/CustomerCRUD'
import CompanyCRUD from './components/companycrud/CompanyCRUD'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<CustomerCRUD/>
<CompanyCRUD/>
    </>
  )
}

export default App
