import axios from "axios";

const API_URL = "http://localhost:8000/chatbot/chat";

export const sendMessage = async (message, user_id = "farmer1") => {

  try {

    const response = await axios.post(API_URL, {
      message: message,
      user_id: user_id
    });

    return response.data;

  } catch (error) {

    console.error("Chatbot API Error:", error);

    return {
      response: "Server error. Please try again."
    };

  }

};