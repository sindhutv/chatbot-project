import { useState}from 'react';
import {Chatbot} from 'supersimpledev';
import './ChatInput.css'

export function ChatInput({ chatMessages, setChatMessages, setIsTyping }) {
  const [inputText, setInputText] = useState('');

  function sendMessage() {
    if (!inputText.trim()) return;

    const userMessage = {
      message: inputText,
      sender: 'user',
      id: crypto.randomUUID()
    };

    const newMessages = [...chatMessages, userMessage];

    setChatMessages(newMessages);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = Chatbot.getResponse(inputText);

            setChatMessages([
              ...newMessages,
              {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID()
              }
            ]);

            setIsTyping(false);
          }, 1000);
        }

        return (
          <div className="chat-input-container">
            <input
              placeholder="Send a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="chat-input"
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendMessage();
              }}
            />
            <button onClick={sendMessage} className="send-button">
            </button>
          </div>
        );
      }

     
