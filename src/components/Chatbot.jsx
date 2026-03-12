<<<<<<< HEAD
import React, { useState, useEffect, useRef } from "react";
=======
import React, { useState } from "react";
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
<<<<<<< HEAD
    { text: "Welcome to Green Home Garden Resort\n How can I help you?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);
=======
    { text: "Unsa may ika alagad nako nimo?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032

  const handleSend = () => {
    if (!input.trim()) return;

    const updated = [...messages, { text: input, sender: "user" }];
<<<<<<< HEAD
    let reply = "Sorry, I can't help with that. Please ask me about our resort amenities or tour schedules!";

    if (input.toLowerCase().includes("hi") || input.toLowerCase().includes("hey") || input.toLowerCase().includes("hello")) {
      reply = "Hi, Welcome To Green Home Garden Resort, How can I help you?";
    } else if (input.toLowerCase().includes("contact")) {
      reply = "Scroll down to the Contact section or click the Contact at the top section.";
    } else if (input.toLowerCase().includes("packages")) {
      reply = "Scroll down to the Packages section or click the Packages at the top section.";
    } else if (input.toLowerCase().includes("package")){
        reply = "Scroll down to the Package section or click the Package at the top section.";
    } else if (input.toLowerCase().includes("about")) {
        reply = "Scroll down to the About section or click the About at the top section.";
    } else if (input.toLowerCase().includes("entrance")) {
    reply = "Day Tour (10AM-3PM) = 75/HEAD\nNight Tour (3PM-9PM) = 100/HEAD\nOvernight (3PM-10AM) = Depends on package";
    }else if (input.toLowerCase().includes("food") || input.toLowerCase().includes("corkage")) {
    reply = "We allow outside food! \nNo corkage fee for food. \nNote: Corkage fee applies to alcoholic drinks only.";
    }else if (input.toLowerCase().includes("where") || input.toLowerCase().includes("location")) {
    reply = "We are located at: \nBrgy. Sto. Niño, near Mintal, Davao City. \nRight in front of Vista Mall!";
    }else if (input.toLowerCase().includes("event") || input.toLowerCase().includes("rent") || input.toLowerCase().includes("wedding")) {
    reply = "Yes! We cater to exclusive events. \nPlease contact us directly for 'Exclusive Use' rates and availability.";
    }else if (input.toLowerCase().includes("pool") || input.toLowerCase().includes("swim")) {
    reply = "Pool hours match your tour schedule. \nProper swimming attire is required for all guests.";
    }else if (input.toLowerCase().includes("room") || input.toLowerCase().includes("rooms")) {
    reply = "Kindly check for the Packages at the top side or scroll down at the Packages page.";
    }



    updated.push({ text: reply, sender: "bot" });
=======

    let reply = "Pasayloa dili ko makatabang basta dili related sa website";

    if (input.toLowerCase().includes("project")) {
      reply = "Check out the Projects section above!";
    } else if (input.toLowerCase().includes("contact")) {
      reply = "Scroll down to the Contact section!";
    } else if (input.toLowerCase().includes("rada")) {
      reply = "Alaws lagi 👋";
    } else if (input.toLowerCase().includes("buang ka")){
        reply = "Sorry Boss, wala lang ko kasabut pero ug amigo ka ani akong kinomo basig labaw pa sa libat, tarunga lang ng text nimo, mura kag si kinsa ba";
    } else if (input.toLowerCase().includes("looking")) {
        reply = "LF kuhaon dayun";
    }

    updated.push({ text: reply, sender: "bot" });

>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
    setMessages(updated);
    setInput("");
  };

  return (
    <>
<<<<<<< HEAD
      {/* Cool Floating Toggle Button */}
=======
      {/* Toggle Button */}
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
<<<<<<< HEAD
          bottom: "30px",
          right: "30px",
          backgroundColor: "#04502c", // Bright green for contrast
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 1000,
          boxShadow: "0 10px 25px rgba(0, 230, 118, 0.4)",
          transition: "transform 0.3s ease"
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {open ? "✕" : "💬"}
      </div>

      {/* Larger, Sleek Chat Window */}
=======
          bottom: "20px",
          right: "20px",
          backgroundColor: "#6a11cb",
          color: "white",
          padding: "15px",
          borderRadius: "50%",
          cursor: "pointer",
          zIndex: 999
        }}
      >
        💬 {/*Comment rani*/}
      </div>

      {/* Chat Window */}
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
      {open && (
        <div
          style={{
            position: "fixed",
<<<<<<< HEAD
            bottom: "110px",
            right: "30px",
            width: "380px", // Increased width
            height: "550px", // Increased height
            backgroundColor: "rgba(20, 44, 20, 0.95)", // Matches your DarkGreen
            backdropFilter: "blur(10px)",
            borderRadius: "25px",
            border: "1px solid rgba(0, 230, 118, 0.2)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
            overflow: "hidden",
            animation: "slideIn 0.3s ease-out",

            whiteSpace: "pre-line", 
            textAlign: "left"
          }}
        >
          {/* Header */}
          <div style={{ 
            padding: "20px", 
            backgroundColor: "rgba(0, 230, 118, 0.1)", 
            borderBottom: "1px solid rgba(0, 230, 118, 0.1)",
            textAlign: "center"
          }}>
            <h4 style={{ margin: 0, color: "#00e676", letterSpacing: "1px", textTransform: "uppercase", fontSize: "12px" }}>
              Resort Assistant
            </h4>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            style={{ 
              padding: "20px", 
              overflowY: "auto", 
              flex: 1, 
              display: "flex", 
              flexDirection: "column", 
              gap: "15px" 
            }}
          >
=======
            bottom: "80px",
            right: "20px",
            width: "300px",
            height: "400px",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
            zIndex: 999
          }}
        >
          <div style={{ padding: "10px", overflowY: "auto", flex: 1 }}>
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
<<<<<<< HEAD
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  maxWidth: "80%",
                  padding: "12px 16px",
                  borderRadius: msg.sender === "user" ? "18px 18px 0 18px" : "18px 18px 18px 0",
                  backgroundColor: msg.sender === "user" ? "#00e676" : "rgba(255,255,255,0.05)",
                  color: msg.sender === "user" ? "#000" : "#fff",
                  fontSize: "14px",
                  lineHeight: "1.5",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                }}
              >
                {msg.text}
=======
                  textAlign: msg.sender === "user" ? "right" : "left",
                  margin: "5px 0"
                }}
              >
                <span>{msg.text}</span>
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
              </div>
            ))}
          </div>

<<<<<<< HEAD
          {/* Input Area */}
          <div style={{ padding: "20px", display: "flex", gap: "10px", backgroundColor: "rgba(0,0,0,0.2)" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask something..."
              style={{ 
                flex: 1, 
                padding: "12px 15px", 
                borderRadius: "12px", 
                border: "1px solid rgba(255,255,255,0.1)", 
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "#fff",
                outline: "none"
              }}
            />
            <button 
              onClick={handleSend}
              style={{
                backgroundColor: "#00e676",
                border: "none",
                borderRadius: "12px",
                padding: "0 20px",
                cursor: "pointer",
                fontWeight: "bold",
                color: "#000"
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        ::-webkit-scrollbar {
          width: 5px;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(0, 230, 118, 0.2);
          border-radius: 10px;
        }
      `}</style>
=======
          <div style={{ display: "flex", padding: "10px" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type..."
              style={{ flex: 1 }}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
    </>
  );
}

export default Chatbot;