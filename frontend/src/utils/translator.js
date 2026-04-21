import axios from "axios";

export const translateText = async (text, target) => {

  const res = await axios.post(
    "https://libretranslate.de/translate",
    {
      q: text,
      source: "auto",
      target: target,
      format: "text"
    },
    {
      headers: { "Content-Type": "application/json" }
    }
  );

  return res.data.translatedText;
};