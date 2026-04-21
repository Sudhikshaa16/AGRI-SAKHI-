import axios from "axios";

const API = "http://localhost:8000";

export const getWeather = async () => {

  const response = await axios.get(
    `${API}/weather/current`
  );

  return response.data;
};