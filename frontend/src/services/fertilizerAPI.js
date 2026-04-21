import axios from "axios";

const API = "http://localhost:8000";

export const getFertilizer = async (crop, soil) => {

  const response = await axios.get(
    `${API}/fertilizer/recommend`,
    {
      params: {
        crop: crop,
        soil: soil
      }
    }
  );

  return response.data;
};