import { useRef,useEffect} from 'react';
import {ChatMessage} from './ChatMessage';
import './ChatMessages.css'


 function ChatMessages({ chatMessages, isTyping }) {
        const ref = useRef(null);

        useEffect(() => {
          if (ref.current) {
            ref.current.scrollTop = ref.current.scrollHeight;
          }
        }, [chatMessages, isTyping]);

        return (
          <div className="chat-messages-container" ref={ref}>

            {chatMessages.length === 0 && (
              <div className="empty-text">Start chatting 👋</div>
            )}

            {chatMessages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg.message}
                sender={msg.sender}
              />
            ))}

            {isTyping && (
              <div className="chat-message-robot">
                <img src="robot.png" className="chat-message-profile"/>
                <div className="chat-message-text">
                  Bot is typing...
                </div>
              </div>
            )}

          </div>
        );
      }


      export default ChatMessages;