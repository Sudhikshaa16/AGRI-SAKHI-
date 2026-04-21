export const startListening = (setText) => {

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";

  recognition.onresult = (event) => {

    const transcript = event.results[0][0].transcript;

    setText(transcript);
  };

  recognition.start();
};