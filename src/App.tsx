import Child from "./Child";
import { TransactionProvider } from "./TransContext";
import {configureNotification} from"./services/firebaseService";
import { useEffect } from "react";
import "./App.css"

configureNotification()

const App: React.FC = () => {
   useEffect(() => {
    configureNotification();
  }, []);
  return (
    <TransactionProvider>
      <Child />
    </TransactionProvider>
  )
}

export default App