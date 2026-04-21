import axios from "axios";

const API = "http://localhost:8000";

export const detectDisease = async (image) => {

  const formData = new FormData();
  formData.append("file", image);

  const response = await axios.post(
    `${API}/disease/predict`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  );

  return response.data;
};