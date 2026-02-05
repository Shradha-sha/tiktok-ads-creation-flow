import { useState, useEffect } from "react";

const MusicSelector = ({ objective, setMusicId }) => {
  const [option, setOption] = useState("existing");
  const [localMusicId, setLocalMusicId] = useState("");
  const [error, setError] = useState("");

  // Conditional rule for "No Music"
  useEffect(() => {
    if (option === "none" && objective === "Conversions") {
      setError("Music is required when objective is Conversions.");
      setMusicId(""); // parent ko clear
    } else {
      setError("");
    }
  }, [option, objective, setMusicId]);

  // Mock validation API
  const validateMusic = (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id === "999") {
          reject("Invalid Music ID");
        } else {
          resolve("Valid Music");
        }
      }, 800);
    });
  };

  const handleValidate = async () => {
    try {
      await validateMusic(localMusicId);
      setError("Music validated ✅");
      setMusicId(localMusicId); // parent ko bheja
    } catch (err) {
      setError(err);
      setMusicId("");
    }
  };

 const handleUpload = async () => {
  const generatedId = Math.floor(Math.random() * 1000).toString();
  setLocalMusicId(generatedId);

  try {
    await validateMusic(generatedId);
    setError("Music validated ✅");
    setMusicId(generatedId); // parent ko bheja
  } catch (err) {
    setError(err);
    setMusicId("");
  }
};


  return (
    <div className="border p-4 space-y-3">
      <h3 className="font-semibold">Music Option</h3>

      <div className="space-x-3">
        <label>
          <input
            type="radio"
            checked={option === "existing"}
            onChange={() => setOption("existing")}
          />
          Existing Music ID
        </label>

        <label>
          <input
            type="radio"
            checked={option === "upload"}
            onChange={() => setOption("upload")}
          />
          Upload Music
        </label>

        <label>
          <input
            type="radio"
            checked={option === "none"}
            onChange={() => setOption("none")}
          />
          No Music
        </label>
      </div>

      {option === "existing" && (
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Enter Music ID"
            className="border p-2 w-full"
            value={localMusicId}
            onChange={(e) => setLocalMusicId(e.target.value)}
          />
          <button
            onClick={handleValidate}
            className="bg-gray-700 text-white px-3 py-1 rounded"
          >
            Validate Music
          </button>
        </div>
      )}

      {option === "upload" && (
        <button
          onClick={handleUpload}
          className="bg-gray-700 text-white px-3 py-1 rounded"
        >
          Upload & Validate Music
        </button>
      )}

      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
};

export default MusicSelector;
