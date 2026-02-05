import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import MusicSelector from "./MusicSelector";
import ErrorBanner from "../components/ErrorBanner";
import { submitAdApi } from "../api/Ads";
import { mapErrorToMessage } from "../utils/errorMapper";

const AdForm = () => {
  const { token } = useContext(AuthContext);

  const [form, setForm] = useState({
    campaignName: "",
    objective: "Traffic",
    adText: "",
    cta: "",
  });

  const [musicId, setMusicId] = useState("");
  const [systemError, setSystemError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Validation
  const validateForm = () => {
    let errors = {};

    if (!form.campaignName || form.campaignName.length < 3) {
      errors.campaignName =
        "Campaign name must be at least 3 characters.";
    }

    if (!form.adText) {
      errors.adText = "Ad text is required.";
    }

    if (!form.cta) {
      errors.cta = "CTA is required.";
    }

    if (form.objective === "Conversions" && !musicId) {
      errors.music =
        "Music is required for Conversions objective.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    setSystemError("");
    setSuccess("");

    const isValid = validateForm();
    if (!isValid) return;

    try {
      const res = await submitAdApi(token, musicId);
      setSuccess(res);

      // ✅ Reset form after success
      setForm({
        campaignName: "",
        objective: "Traffic",
        adText: "",
        cta: "",
      });
      setMusicId("");
      setFieldErrors({});
    } catch (err) {
      const msg = mapErrorToMessage(err.code);
      setSystemError(msg);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 space-y-4">
      <ErrorBanner message={systemError} />
      {success && <p className="text-green-600">{success}</p>}

      <h2 className="text-2xl font-bold">Create TikTok Ad</h2>

      {/* Campaign Name */}
      <input
        type="text"
        name="campaignName"
        placeholder="Campaign Name"
        className="border p-2 w-full"
        value={form.campaignName}
        onChange={handleChange}
      />
      {fieldErrors.campaignName && (
        <p className="text-red-600">{fieldErrors.campaignName}</p>
      )}

      {/* Objective */}
      <select
        name="objective"
        className="border p-2 w-full"
        value={form.objective}
        onChange={handleChange}
      >
        <option value="Traffic">Traffic</option>
        <option value="Conversions">Conversions</option>
      </select>

      {/* Ad Text */}
      <textarea
        name="adText"
        placeholder="Ad Text (max 100 chars)"
        className="border p-2 w-full"
        value={form.adText}
        onChange={handleChange}
        maxLength={100}
      />
      {fieldErrors.adText && (
        <p className="text-red-600">{fieldErrors.adText}</p>
      )}

      {/* CTA */}
      <input
        type="text"
        name="cta"
        placeholder="CTA"
        className="border p-2 w-full"
        value={form.cta}
        onChange={handleChange}
      />
      {fieldErrors.cta && (
        <p className="text-red-600">{fieldErrors.cta}</p>
      )}

      {/* Music Selector */}
      <MusicSelector
        objective={form.objective}
        setMusicId={setMusicId}
      />
      {fieldErrors.music && (
        <p className="text-red-600">{fieldErrors.music}</p>
      )}

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Ad
      </button>
    </div>
  );
};

export default AdForm;
