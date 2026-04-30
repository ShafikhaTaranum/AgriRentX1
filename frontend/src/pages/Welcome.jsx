import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const [toolIndex, setToolIndex] = useState(0);
  const tools = ["🚜", "🌾", "🛠", "⚙", "🌱"];
  const navigate = useNavigate();
  const hasStarted = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setToolIndex((prev) => (prev + 1) % tools.length);
    }, 700);
    return () => clearInterval(interval);
  }, [tools.length]);

  const startWelcome = () => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    // Use Web Speech API as it's more reliable than external translate audio links that can be blocked by CORS
    const synth = window.speechSynthesis;
    if (!synth) {
      setTimeout(() => navigate('/login'), 3000);
      return;
    }

    const utterances = [
      new SpeechSynthesisUtterance("Welcome to AgriRentX"),
      new SpeechSynthesisUtterance("అగ్రి రెంట్ ఎక్స్ కు స్వాగతం"), // Telugu
      new SpeechSynthesisUtterance("एग्री रेंट एक्स में आपका स्वागत है") // Hindi
    ];

    utterances[0].lang = 'en-US';
    utterances[1].lang = 'te-IN';
    utterances[2].lang = 'hi-IN';

    utterances[0].onend = () => synth.speak(utterances[1]);
    utterances[1].onend = () => synth.speak(utterances[2]);
    utterances[2].onend = () => {
      setTimeout(() => navigate('/login'), 1000); // Navigate to login after intro
    };

    synth.speak(utterances[0]);
  };

  return (
    <div 
      className="flex flex-col justify-center items-center h-screen m-0 overflow-hidden font-sans text-center text-white cursor-pointer relative bg-agri-gradient"
      onClick={startWelcome}
    >
      <div className="absolute top-[15%] text-[32px] font-bold">
        🌾 Welcome to AgriRentX
      </div>
      
      <div 
        className="text-[60px] transform-gpu animate-welcome-tool"
      >
        {tools[toolIndex]}
      </div>

      {!hasStarted.current && (
        <p className="absolute bottom-10 animate-pulse text-xl font-medium tracking-wide">Click anywhere to start</p>
      )}
    </div>
  );
}
