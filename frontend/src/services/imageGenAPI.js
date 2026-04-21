import axios from "axios";

const API = "http://localhost:8000";

export const generateImage = async (prompt) => {

  const response = await axios.get(
    `${API}/image/generate`,
    {
      params: {
        prompt: prompt
      }
    }
  );

  return response.data;
};