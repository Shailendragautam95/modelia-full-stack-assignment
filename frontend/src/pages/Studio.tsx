import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

const Studio: React.FC = () => {
  const navigate = useNavigate();

  // Redirect to login if no token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const [image, setImage] = useState<File | null>(null);
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("realistic");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const API_BASE = "http://localhost:4000";

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_BASE}/generations?limit=5`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImage(e.target.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!image || !prompt) {
      setError("Please provide both image and prompt");
      return;
    }

    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);
    formData.append("prompt", prompt);
    formData.append("style", style);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${API_BASE}/generations`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setResult(res.data.imageUrl);
      fetchHistory();
    } catch (err: any) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Generation failed — please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">
          Modelia AI Studio
        </h2>

        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-lg">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mb-4 block"
          />

          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="rounded-lg w-full h-64 object-cover mb-4"
            />
          )}

          <input
            type="text"
            placeholder="Enter your prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="border rounded-md w-full p-2 mb-4"
          />

          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="border rounded-md w-full p-2 mb-4"
          >
            <option value="realistic">Realistic</option>
            <option value="cyberpunk">Cyberpunk</option>
            <option value="vintage">Vintage</option>
            <option value="cartoon">Cartoon</option>
          </select>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-2 rounded-md text-white ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Generating..." : "Generate"}
          </button>

          {error && <p className="text-red-500 mt-3">{error}</p>}

          {result && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Result</h3>
              <img
                src={`http://localhost:4000${result}`}
                alt="Generated"
                className="rounded-lg w-full h-64 object-cover"
              />
            </div>
          )}
        </div>

        {/* History */}
        <div className="mt-10 w-full max-w-lg">
          <h3 className="text-xl font-semibold mb-4">Recent Generations</h3>
          <div className="grid grid-cols-2 gap-4">
            {history.map((g) => (
              <div
                key={g.id}
                className="border rounded-lg p-2 bg-white shadow-sm hover:shadow-md cursor-pointer"
                onClick={() => {
                  setPrompt(g.prompt);
                  setStyle(g.style);
                  setResult(g.imageUrl);
                }}
              >
                <img
                  src={`http://localhost:4000${g.imageUrl}`}
                  alt={g.prompt}
                  className="rounded-md h-32 w-full object-cover"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {g.prompt} ({g.style})
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Studio;
