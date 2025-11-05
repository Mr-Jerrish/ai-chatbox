// export default function Message({ role, text }) {
//   const isUser = role === "user";
//   return (
//     <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
//       <div
//         className={`px-4 py-2 rounded-lg max-w-[80%] whitespace-pre-wrap ${
//           isUser ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
//         }`}
//       >
//         {text}
//       </div>
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import { TypeAnimation } from 'react-type-animation';
export default function Message({ text, role }) {
  const isUser = role === "user"; // determine if message is from user
  const messageRef = useRef(null);

  // Scroll into view whenever this message renders
  useEffect(() => {
    if (messageRef.current) {
      messageRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [text]);

  return (
    <div
      ref={messageRef}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`px-4 py-2 rounded-lg max-w-[80%] whitespace-pre-wrap ${
          isUser ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
        }`}
      >
          <TypeAnimation
          sequence={[text]}
          speed={60}
          repeat={0} 
          cursor={false}   
        />
        {/* {text} */}
      </div>
    </div>
  );
}







