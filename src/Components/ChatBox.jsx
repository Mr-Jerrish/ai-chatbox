//  gemini
// import { useState, useRef } from "react";
// import Message from "./Message";
// import { URL } from "../../eslint.config";
// import CircularProgress from "@mui/material/CircularProgress";
// import KeyboardVoiceIcon from "@mui/icons-material/KeyboardVoice";
// import TextField from "@mui/material/TextField";

// function extractText(data) {
//   try {
//     if (data?.candidates?.[0]?.content?.parts) {
//       return data.candidates[0].content.parts.map((p) => p.text || "").join("");
//     }
//     if (data?.candidates?.[0]?.text) return data.candidates[0].text;
//   } catch (e) {
//     console.error("Parse error", e);
//   }
//   return "No response";
// }

// export default function ChatBox() {
//   const [messages, setMessages] = useState([
//     { id: 1, role: "assistant", text: "Hello 👋 Ask me something!" },
//   ]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [listening, setListening] = useState(false);
//   const idRef = useRef(1);
//   const recognitionRef = useRef(null);

//   // Speech Recognition setup
//   const initRecognition = () => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SpeechRecognition) {
//       alert("Your browser does not support Speech Recognition");
//       return null;
//     }
//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.interimResults = false;
//     recognition.maxAlternatives = 1;
//     recognition.onresult = (event) => {
//       const speechText = event.results[0][0].transcript;
//       setInput((prev) => prev + speechText);
//     };
//     recognition.onend = () => setListening(false);
//     return recognition;
//   };

//   const handleVoiceInput = () => {
//     if (!recognitionRef.current) recognitionRef.current = initRecognition();
//     if (!recognitionRef.current) return;

//     if (listening) {
//       recognitionRef.current.stop();
//       setListening(false);
//     } else {
//       recognitionRef.current.start();
//       setListening(true);
//     }
//   };

//   const sendMessage = async (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     const userMsg = { id: ++idRef.current, role: "user", text: input };
//     setMessages((prev) => [...prev, userMsg]);
//     setInput("");
//     setLoading(true);

//     try {
//       const payload = { contents: [{ parts: [{ text: input }] }] };
//       const resp = await fetch(URL, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });
//       const data = await resp.json();
//       const reply = extractText(data);
//       const botMsg = { id: ++idRef.current, role: "assistant", text: reply };
//       setMessages((prev) => [...prev, botMsg]);
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) => [
//         ...prev,
//         {
//           id: ++idRef.current,
//           role: "assistant",
//           text: "Error: " + err.message,
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-[0_35px_35px_rgba(0,0,0,0.25)] p-4 flex flex-col h-[80vh] max-w-5xl mx-auto">
//       {/* Messages container */}
//       <div className="flex-1 overflow-auto mb-4 space-y-3 px-2 sm:px-0">
//         {messages.map((m) => (
//           <Message key={m.id} role={m.role} text={m.text} />
//         ))}
//       </div>

//       {/* Input form */}
//       <form
//         onSubmit={sendMessage}
//         className="flex flex-row items-center gap-2 w-full p-2"
//       >
//         <TextField
//           variant="outlined"
//           size="small"
//           className="flex-1 w-full sm:w-auto"
//           multiline
//           maxRows={10}
//           placeholder={listening ? "Listening..." : "Type Message"}
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && !e.shiftKey) {
//               e.preventDefault(); // prevent new line
//               sendMessage(e); // send on Enter
//             }
//           }}
//           sx={{
//             "& .MuiOutlinedInput-root": {
//               borderRadius: "1rem",
//               "& fieldset": {
//                 borderRadius: "1rem",
//               },
//             },
//           }}
//         />

//         {input.trim().length > 0 ? (
//           <button
//             type="submit"
//             className="px-5 py-2 rounded-2xl text-white font-semibold
//                        bg-gradient-to-r from-blue-600 to-indigo-600
//                        hover:from-indigo-600 hover:to-purple-600
//                        transition-all duration-300 ease-in-out flex items-center justify-center"
//           >
//             {loading ? (
//               <CircularProgress size={24} color="inherit" />
//             ) : (
//               "Send"
//             )}
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={handleVoiceInput}
//             className={`px-4 py-2 rounded-2xl font-semibold ${
//               listening ? "bg-red-500 text-white" : "bg-gray-200 text-black"
//             }`}
//           >
//             {listening ? "Listening..." : <KeyboardVoiceIcon />}
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={() =>
//             setMessages([
//               {
//                 id: 1,
//                 role: "assistant",
//                 text: "Hello 👋 Ask me something!",
//               },
//             ])
//           }
//           className="px-5 py-2 rounded-2xl text-white font-semibold
//                      bg-gradient-to-r from-gray-500 to-gray-700
//                      hover:from-gray-700 hover:to-gray-900
//                      transition-all duration-300 ease-in-out flex items-center justify-center"
//         >
//           Clear
//         </button>
//       </form>
//     </div>
//   );
// }

// Deepseek

import { useState, useRef } from "react";
import Message from "./Message";
import CircularProgress from "@mui/material/CircularProgress";
import KeyboardVoiceIcon from "@mui/icons-material/KeyboardVoice";
import TextField from "@mui/material/TextField";

export const URL = "https://openrouter.ai/api/v1/chat/completions";

function extractText(data) {
  try {
    if (data?.choices?.[0]?.message?.content) {
      return data.choices[0].message.content;
    }
  } catch (e) {
    console.error("Parse error", e);
  }
  return "No response";
}

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { id: 1, role: "assistant", text: "Hello 👋 Ask me something!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const idRef = useRef(1);
  const recognitionRef = useRef(null);

  // 🎤 Speech Recognition setup
  const initRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition");
      return null;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const speechText = event.results[0][0].transcript;
      setInput((prev) => prev + speechText);
    };
    recognition.onend = () => setListening(false);
    return recognition;
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) recognitionRef.current = initRecognition();
    if (!recognitionRef.current) return;

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  // ✉️ Send message to API
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: ++idRef.current, role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const payload = {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: input }],
      };

      const resp = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            // "Bearer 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",
            // "Brarer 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"
            "Bearer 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"
        },
        body: JSON.stringify(payload),
      });

      const data = await resp.json();
      const reply = extractText(data);
      const botMsg = { id: ++idRef.current, role: "assistant", text: reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: ++idRef.current,
          role: "assistant",
          text: "Error: " + err.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-[0_35px_35px_rgba(0,0,0,0.25)] p-4 flex flex-col h-[80vh] max-w-5xl mx-auto">
      {/* Messages container */}
      <div className="flex-1 overflow-auto mb-4 space-y-3 px-2 sm:px-0">
        {messages.map((m) => (
          <Message key={m.id} role={m.role} text={m.text} />
        ))}
         {loading && (
      <div className="flex justify-center items-center">
       <CircularProgress size={24} />
      </div>
     )}
      </div>
       

      {/* Input form */}
      <form
        onSubmit={sendMessage}
        className="flex flex-row items-center gap-2 w-full p-2"
      >
        <TextField
          variant="outlined"
          size="small"
          className="flex-1 w-full sm:w-auto"
          multiline
          maxRows={10}
          placeholder={listening ? "Listening..." : "Type Message"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage(e);
            }
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "1rem",
              "& fieldset": {
                borderRadius: "1rem",
              },
            },
          }}
        />

        {input.trim().length > 0 ? (
          <button
            type="submit"
            className="px-5 py-2 rounded-2xl text-white font-semibold
                       bg-gradient-to-r from-blue-600 to-indigo-600
                       hover:from-indigo-600 hover:to-purple-600
                       transition-all duration-300 ease-in-out flex items-center justify-center"
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Send"
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleVoiceInput}
            className={`px-4 py-2 rounded-2xl font-semibold ${
              listening ? "bg-red-500 text-white" : "bg-gray-200 text-black"
            }`}
          >
            {listening ? "Listening..." : <KeyboardVoiceIcon />}
          </button>
        )}

        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                id: 1,
                role: "assistant",
                text: "Hello 👋 Ask me something!",
              },
            ])
          }
          className="px-5 py-2 rounded-2xl text-white font-semibold
                     bg-gradient-to-r from-gray-500 to-gray-700
                     hover:from-gray-700 hover:to-gray-900
                     transition-all duration-300 ease-in-out flex items-center justify-center"
        >
          Clear
        </button>
       
      </form>
    
    </div>
  );
}


