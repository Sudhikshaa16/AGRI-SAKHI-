import axios from "axios";

const API = "http://localhost:8000";

export const getCropRecommendation = async (soil, rainfall, temperature) => {

  const response = await axios.get(
    `${API}/crop/recommend`,
    {
      params: {
        soil: soil,
        rainfall: rainfall,
        temperature: temperature
      }
    }
  );

  return response.data;
};