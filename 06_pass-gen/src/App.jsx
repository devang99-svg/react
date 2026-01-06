import React, { useState, useEffect, useCallback, useRef } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSpecial, setIncludeSpecial] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumbers) chars += "0123456789";
    if (includeSpecial) chars += "!@#$%^&*()_+[]{}|;:,.<>?";

    let newPass = "";
    for (let i = 0; i < length; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPass);
  }, [length, includeNumbers, includeSpecial]);

  useEffect(() => {
    generatePassword();
  }, [length, includeNumbers, includeSpecial, generatePassword]);

  const copyToClipboard = () => {
    if (passwordRef.current) {
      passwordRef.current.select();
      document.execCommand("copy");
      alert("Password copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Password Generator</h1>

        <div className="mb-4">
          <input
            type="text"
            ref={passwordRef}
            value={password}
            readOnly
            className="w-full p-2 border rounded-lg bg-gray-50 text-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Password Length: {length}</label>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="mb-2 flex items-center">
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            className="mr-2"
          />
          <label>Include Numbers</label>
        </div>

        <div className="mb-4 flex items-center">
          <input
            type="checkbox"
            checked={includeSpecial}
            onChange={(e) => setIncludeSpecial(e.target.checked)}
            className="mr-2"
          />
          <label>Include Special Characters</label>
        </div>

        <div className="flex justify-between gap-2">
          <button
            onClick={generatePassword}
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg shadow hover:bg-blue-600"
          >
            Generate
          </button>
          <button
            onClick={copyToClipboard}
            className="flex-1 bg-green-500 text-white py-2 rounded-lg shadow hover:bg-green-600"
          >
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}

