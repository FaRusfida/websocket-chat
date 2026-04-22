function MessageList({ messages }) {
  return (
    <div className="messages">
      {messages.length === 0 ? (
        <div className="empty-state">
          <p>No messages yet.</p>
          <span>Start the conversation and your chat history will appear here.</span>
        </div>
      ) : (
        messages.map((msg, i) => (
          <div key={i} className="message">
            <span className="message-sender">{msg.sender}</span>

            {msg.type === "TEXT" && (
              <p className="message-content">{msg.content}</p>
            )}

            {msg.type === "IMAGE" && msg.fileUrl && (
              <img 
                src={msg.fileUrl} 
                alt="uploaded" 
                className="chat-image"
              />
            )}

            {msg.type === "AUDIO" && msg.fileUrl && (
              <audio controls src={msg.fileUrl} className="chat-audio" />
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MessageList;