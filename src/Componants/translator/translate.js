import React, { useState, useEffect, useCallback } from "react";

function Translator() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [direction, setDirection] = useState("bn-en"); // বাংলা → ইংরেজি
  const [loading, setLoading] = useState(false);



  const translateText = useCallback(async () => {
    try {
      setLoading(true);
      const targetLang = direction === "bn-en" ? "en" : "bn";
      const sourceLang = direction === "bn-en" ? "bn" : "en";

      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          inputText
        )}&langpair=${sourceLang}|${targetLang}`
      );

      const data = await res.json();
      setOutputText(data.responseData.translatedText);
    } catch (error) {
      setOutputText("Error translating text");
    } finally {
      setLoading(false);
    }
  },[inputText, direction])

  useEffect(() => {
    if (!inputText.trim()) {
      setOutputText("");
      return;
    }
    const timer = setTimeout(() => {
      translateText();
    }, 500);

    return () => clearTimeout(timer);
  }, [inputText,direction, translateText]);
  // end useEffect


  return (
    <div
      style={{
        padding: 20,
        maxWidth: 500,
        margin: "auto",
        textAlign: "center",
        fontFamily: "sans-serif",
      }}
    >
      <h2>🌐Auto Translator 🌐</h2>
      <h2>🌐 Created by Zisan Uddin 🌐</h2>

      <label style={{ display: "block", marginBottom: 10 }}>
        <input
          type="checkbox"
          checked={direction === "en-bn"}
          onChange={() =>
            setDirection(direction === "bn-en" ? "en-bn" : "bn-en")
          }
        />
        {direction === "bn-en" ? "বাংলা ➜ ইংরেজি" : "ইংরেজি ➜ বাংলা"}
      </label>

      <textarea
        rows="8"
        cols="40"
        placeholder={
          direction === "bn-en"
            ? "বাংলায় কিছু লিখুন..."
            : "Write something in English..."
        }
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
      />

      <textarea
        rows="8"
        cols="40"
        value={loading ? "Translating..." : outputText}
        readOnly
        style={{ width: "100%", padding: 8, backgroundColor: "#f0f0f0" }}
      />
    </div>
  );
}
export default Translator;