import './App.css';
import MessageHistory from "./components/MessageHistory";
import { messages } from './data/messages.ts';

function App() {

  return (
    <div className="chat-container">
      <MessageHistory list={messages} />
    </div>
  )
}

export default App
