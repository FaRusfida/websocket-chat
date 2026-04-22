import { useEffect, useState, useRef } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const clientRef = useRef(null);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
      reconnectDelay: 5000,

      onConnect: () => {
        console.log("Connected to WebSocket");
        client.subscribe("/topic/messages", (msg) => {
          const data = JSON.parse(msg.body);
          setMessages((prev) => [...prev, data]);
        });
      },

      onStompError: (frame) => {
        console.error("STOMP error:", frame);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => client.deactivate();
  }, []);

  const publishMessage = (message) => {
    clientRef.current?.publish({
      destination: "/app/chat",
      body: JSON.stringify(message),
    });
  };

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:8080/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`Upload failed with status ${res.status}`);
    }

    return res.text();
  };

  const ensureUsername = () => {
    if (!username) {
      alert("Enter username first");
      return false;
    }

    return true;
  };

  const sendMessage = (text) => {
    if (!ensureUsername()) return;

    publishMessage({
      sender: username,
      content: text,
      type: "TEXT",
      fileUrl: null,
    });
  };

  const sendImage = async (file) => {
    if (!ensureUsername()) return;

    try {
      const fileUrl = await uploadFile(file);

      publishMessage({
        sender: username,
        content: "Sent an image",
        type: "IMAGE",
        fileUrl,
      });
    } catch (err) {
      console.error("Image upload failed", err);
      alert("Failed to upload image");
    }
  };

  const sendAudio = async (file) => {
    if (!ensureUsername()) return;

    try {
      const fileUrl = await uploadFile(file);

      publishMessage({
        sender: username,
        content: "Sent a voice note",
        type: "AUDIO",
        fileUrl,
      });
    } catch (err) {
      console.error("Audio upload failed", err);
      alert("Failed to upload audio");
    }
  };

  return (
    <div className="chat-box">
      <div className="chat-header">
        <div>
          <p className="section-label">Live room</p>
          <h2>Realtime messaging</h2>
        </div>
        <span className="status-pill">Connected</span>
      </div>

      <label className="field-group">
        <span className="field-label">Your name</span>
        <input
          className="username"
          placeholder="Enter name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </label>

      <MessageList messages={messages} />
      <MessageInput sendMessage={sendMessage} sendImage={sendImage} sendAudio={sendAudio} />
    </div>
  );
}

export default Chat;
