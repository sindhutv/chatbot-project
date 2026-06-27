import { useState} from 'react';
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'


 function App() {
        const [chatMessages, setChatMessages] = useState([]);
        const [isTyping, setIsTyping] = useState(false);

        return (
          <div className="app-container">
            <ChatMessages 
              chatMessages={chatMessages} 
              isTyping={isTyping} 
            />
            <ChatInput 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
              setIsTyping={setIsTyping}
            />
          </div>
        );
      }

export default App
