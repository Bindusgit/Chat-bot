function ChatMessage({ message, sender, isLoading }) {
  return (
    <div className={sender === "user" ? "chat-message-user" : "chat-message-robot"}>
      {sender === "robot" && (
        <img src="./src/assets/robot.png" className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {isLoading ? (
          <div className="chat-typing-dot"></div>
        ) : (
          message
        )}
      </div>
      {sender === "user" && (
        <img src="./src/assets/user.png" className="chat-message-profile" />
      )}
    </div>
  );
}

export default ChatMessage;
