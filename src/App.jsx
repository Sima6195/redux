
import { use, useContext} from "react"
import AppContext from "./store/AppContext"
import Button from './components/Button'
import Products from "./components/Products"

function App() {

  const{counter} = useContext(AppContext)

  return (
    <div>
     <h1>Counter: {counter}</h1>
     <Button></Button>
     <Products></Products>
    </div>
  )
}

export default App
