import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
    toast.success("Paste Deleted");
  };

  const handleShare = (pasteId) => {
    // Build the full URL for the paste
    const shareUrl = `${window.location.origin}/pastes/${pasteId}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success("Paste URL copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-violet-900 p-6 mt-4">
      {/* Search Input */}
      <div className="flex justify-center">
        <input
          type="search"
          placeholder="Search Here"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-3xl p-3 rounded-xl border border-gray-700 bg-gray-800 text-white focus:outline-none shadow-sm"
        />
      </div>

      {/* Paste Cards */}
      <div className="flex flex-col gap-6 mt-6 max-w-6xl mx-auto">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste?._id}
              className="bg-gray-900 text-white p-6 rounded-2xl shadow-2xl"
            >
              <div className="text-xl font-semibold mb-3">{paste.title}</div>
              <div className="bg-gray-800 p-4 rounded-xl mb-4 text-gray-100 whitespace-pre-wrap">
                {paste.content}
              </div>

              <div className="flex flex-wrap gap-4 mb-3">
                <a
                  href={`/?pasteId=${paste?._id}`}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl shadow-md transition duration-300"
                >
                  Edit
                </a>
                <a
                  href={`/pastes/${paste?._id}`}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition duration-300"
                >
                  View
                </a>
                <button
                  onClick={() => handleDelete(paste?._id)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md transition duration-300"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success("Copied to Clipboard");
                  }}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-md transition duration-300"
                >
                  Copy
                </button>
                <button
                  onClick={() => handleShare(paste?._id)}
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl shadow-md transition duration-300"
                >
                  Share
                </button>
              </div>

              <div className="text-gray-400 text-sm">
                Created At: {new Date(paste.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-300 mt-10 text-xl">
            No Pastes Found 😕
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;
