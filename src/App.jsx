import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Layout from './components/Layout'
import InvoiceDetailTemplate from './pages/Templates/InvoiceDetailTemplate';
import InvoiceDetailTemplateone from './pages/Templates/InvoiceDetailTemplateone';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Layout/>
     {/* <InvoiceDetailTemplate/>
     <InvoiceDetailTemplateone/> */}
    </>
  )
}

export default App
