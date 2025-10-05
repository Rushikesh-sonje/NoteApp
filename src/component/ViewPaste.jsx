import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(paste.content);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  if (!paste) {
    return (
      <div className="flex justify-center items-center h-screen text-xl text-gray-300 bg-black">
        Paste not found 😕
      </div>
    );
  }

  return (
    <div className="min-h-[100px] bg-gradient-to-b from-black to-violet-900 flex items-center justify-center p-6 mt-5">
      <div className="w-full max-w-6xl bg-gray-900 shadow-2xl rounded-2xl p-8">
        {/* Title Row */}
        <div className="flex items-center justify-between mb-6">
          <input
            type="text"
            value={paste.title}
            disabled
            className="flex-1 p-3 rounded-xl border border-gray-700 text-white bg-gray-800 focus:outline-none cursor-not-allowed shadow-sm mr-4"
          />
          <button
            onClick={handleCopy}
            className={`px-6 py-2 rounded-xl font-semibold shadow-md transition duration-300 ${
              copySuccess
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-violet-600 hover:bg-violet-700 text-white"
            }`}
          >
            {copySuccess ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Content */}
        <textarea
          value={paste.content}
          disabled
          rows={10} // reduced height
          className="w-full h-auto p-4 border border-gray-700 rounded-xl bg-gray-800 text-white resize-none focus:outline-none shadow-sm"
        />
      </div>
    </div>
  );
};

export default ViewPaste;
