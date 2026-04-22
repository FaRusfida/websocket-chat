import { useState, useRef } from "react";

function MessageInput({ sendMessage, sendImage, sendAudio }) {
  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const mediaStreamRef = useRef(null);

  const handleSend = () => {
    if (text.trim()) {
      sendMessage(text.trim());
      setText("");
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) sendImage(file);
    e.target.value = "";
  };

  const toggleVoiceRecording = async () => {
    if (!isRecording) {
      try {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
          alert("Voice recording is not supported in this browser.");
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        const preferredMimeType = MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";
        const mediaRecorder = preferredMimeType
          ? new MediaRecorder(stream, { mimeType: preferredMimeType })
          : new MediaRecorder(stream);

        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            audioChunksRef.current.push(e.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const mimeType = mediaRecorder.mimeType || "audio/webm";
          const extension = mimeType.includes("ogg") ? "ogg" : "webm";
          const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
          const audioFile = new File([audioBlob], `voice_${Date.now()}.${extension}`, {
            type: mimeType,
          });

          try {
            await sendAudio(audioFile);
          } finally {
            mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
            mediaStreamRef.current = null;
          }
        };

        mediaRecorder.start();
        setIsRecording(true);
      } catch (err) {
        console.error(err);
        alert("Microphone permission denied or not supported.");
      }
      return;
    }

    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <div className="input-area">
      <input
        value={text}
        placeholder="Type message..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />

      <button onClick={handleSend}>Send</button>

      <label className="icon-btn" title="Send Image">
        {"\uD83D\uDCF7"}
        <input type="file" accept="image/*" onChange={handleImageSelect} hidden />
      </label>

      <button
        onClick={toggleVoiceRecording}
        className={`icon-btn voice-btn ${isRecording ? "recording" : ""}`}
        title="Record Voice"
      >
        {isRecording ? "Stop" : "\uD83C\uDFA4"}
      </button>
    </div>
  );
}

export default MessageInput;
