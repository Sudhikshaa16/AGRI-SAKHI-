import { useState } from "react";
import { sendMessage } from "../services/chatbotAPI";

export const useChat = () => {

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async (text) => {

    const userMsg = { sender: "user", text };

    setMessages((prev) => [...prev, userMsg]);

    setLoading(true);

    try {

      const res = await sendMessage(text, "farmer1");

      const botMsg = {
        sender: "bot",
        text: res.response
      };

      setMessages((prev) => [...prev, botMsg]);

    } catch (err) {

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error contacting AI server" }
      ]);

    }

    setLoading(false);
  };

  return { messages, send, loading };
};