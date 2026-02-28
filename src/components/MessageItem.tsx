import type { Message } from '../types/message';

interface MessageItemProps {
  message: Message;
}

function MessageItem({ message }: MessageItemProps) {
    const isOwn = message.from.name === 'Виктор';
    const isTyping = message.type === 'typing';
    const className = [
        'message-item',
        isOwn ? 'message-own' : 'message-response',
        isTyping && 'message-typing',
    ].filter(Boolean).join(' ');
    
    return (
        <div className={className}>
            <div className="message-header">
            <span className="message-author">{message.from.name}</span>
            <span className="message-time">{message.time}</span>
            </div>
            {isTyping ? 
                <div className="typing-indicator">
                    <span>печатает</span>
                    <div className="typing-dots">
                        <span />
                        <span />
                        <span />
                    </div>
                </div> :
                <div className="message-bubble">{message.text}</div>   
            }   
        </div>
        
    )
}

export default MessageItem;