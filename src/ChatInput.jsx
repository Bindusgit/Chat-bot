import React from "react";

function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = React.useState("");

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {
    if (!inputText.trim()) return;

    const newUserMessage = {
      message: inputText,
      sender: "user",
      id: crypto.randomUUID(),
    };

    // Add user msg first
    const newChatMessages = [...chatMessages, newUserMessage];
    setChatMessages(newChatMessages);
    setInputText("");

    // Add loading spinner msg
    const loadingMessage = {
      message: "",
      sender: "robot",
      id: crypto.randomUUID(),
      isLoading: true,
    };
    setChatMessages([...newChatMessages, loadingMessage]);

    // Simulate response from Chatbot
    const response = Chatbot.getResponse(inputText);

    setTimeout(() => {
      setChatMessages([
        ...newChatMessages,
        {
          message: response,
          sender: "robot",
          id: crypto.randomUUID(),
        },
      ]);
    }, 1000);
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
      />
      <button onClick={sendMessage} className="send-button">
        SEND
      </button>
    </div>
  );
}

export default ChatInput;
