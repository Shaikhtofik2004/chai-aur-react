import React, { useState, useCallback, useEffect, useRef } from 'react';

function PasswordGenerator() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (numberAllowed) str += '123456789';
    if (charAllowed) str += '!@#$%^&*-_=[]{}~`';

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <>
      <div className="w-full max-w-xl mx-auto mt-16 bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          🔐 Password Generator
        </h1>

        <div className="flex mb-8 overflow-hidden rounded-xl border border-gray-600">
          <input
            type="text"
            value={password}
            className="w-full bg-gray-800 text-white px-4 py-3 outline-none text-lg"
            placeholder="Generate Password..."
            readOnly
            ref={passwordRef}
          />

          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-700 px-6 text-white font-semibold transition duration-300"
          >
            Copy
          </button>
        </div>

        <div className="space-y-6">
          {/* Length */}
          <div>
            <div className="flex justify-between text-white mb-2">
              <span>Password Length</span>
              <span className="font-bold text-orange-400">{length}</span>
            </div>

            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="w-full cursor-pointer accent-orange-500"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Checkboxes */}
          <div className="flex justify-between flex-wrap gap-4">
            <label className="flex items-center gap-2 text-white cursor-pointer">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
                className="w-4 h-4 accent-blue-600"
              />
              Include Numbers
            </label>

            <label className="flex items-center gap-2 text-white cursor-pointer">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
                className="w-4 h-4 accent-blue-600"
              />
              Special Characters
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default PasswordGenerator;
