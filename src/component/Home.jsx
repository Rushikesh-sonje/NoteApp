import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    if (!title || !value) {
      toast.error("Title and Content cannot be empty!");
      return;
    }

    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
      toast.success("Paste Updated!");
    } else {
      dispatch(addToPastes(paste));
      toast.success("Paste Created!");
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="min-h-[100px] bg-gradient-to-b from-black to-violet-900 flex items-center justify-center p-6 mt-5">
      <div className="w-full max-w-5xl bg-gray-900 p-8 rounded-2xl shadow-2xl">
        {/* Title and Button */}
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          <input
            className="flex-1 p-4 rounded-xl border border-gray-700 bg-gray-800 text-white focus:outline-none shadow-sm"
            type="text"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            onClick={createPaste}
            className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl shadow-md transition duration-300"
          >
            {pasteId ? "Update My Paste" : "Create My Paste"}
          </button>
        </div>

        {/* Content Textarea */}
        <textarea
          className="w-full h-72 p-4 rounded-xl border border-gray-700 bg-gray-800 text-white resize-none shadow-sm focus:outline-none"
          placeholder="Enter Content Here"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Home;
