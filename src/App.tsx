
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tabs from './components/Tabs'
import { tabsData } from './data/tabsData';
function App() {
  

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-900">Product Tabs </h1>
      <Tabs tabs={tabsData}/>
    </div>
  )
}

export default App
