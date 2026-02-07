import { useEffect, useState } from "react";
import { fetchChatsApi, sendMessageApi } from "../api";

export default function Chat({ token }) {
  const [friendId, setFriendId] = useState("");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const loadChats = async () => {
    if (!friendId) return;
    const data = await fetchChatsApi(token, friendId);
    setMessages(data);
  };

  const sendMessage = async () => {
    await sendMessageApi(token, friendId, text);
    setText("");
    loadChats();
  };

  useEffect(() => {
    const interval = setInterval(loadChats, 3000); // polling
    return () => clearInterval(interval);
  }, [friendId]);

  return (
    <div className="h-screen bg-gray-100 flex flex-col items-center p-4">
      <div className="bg-white w-full max-w-md rounded shadow p-4 flex flex-col h-full">
        <input
          className="border p-2 mb-2"
          placeholder="Friend ID"
          value={friendId}
          onChange={(e) => setFriendId(e.target.value)}
        />

        <div className="flex-1 overflow-y-auto mb-2 space-y-2">
          {messages.map((m) => (
            <div key={m._id} className="bg-gray-200 p-2 rounded">
              {m.text}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="border p-2 flex-1"
            placeholder="Type message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={sendMessage}
            className="bg-green-500 text-white px-4 rounded"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
