import type { Message } from '../types/message.ts';
import MessageItem from './MessageItem.tsx';

interface MessageHistoryProps {
  list: Message[];
}

function MessageHistory({ list }: MessageHistoryProps) {
  return (
    <div className="chat-history">
      {list.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))
      }  
    </div>
  );
}

export default MessageHistory;