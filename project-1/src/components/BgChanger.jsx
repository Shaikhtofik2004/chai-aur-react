import React, { useState } from 'react';

function BgChanger() {
  const [color, setColor] = useState('black');

  return (
    <div
      style={{
        backgroundColor: color,
        width: '100%',
        height: '100vh',
        transition: '0.3s',
        position: 'relative',
      }}
    >
      <h1 className="text-center text-2xl text-white pt-5">
        Project 01 Background Changer
      </h1>

      <div
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px',
          border: '1px solid white',
          borderRadius: '20px',
          padding: '10px',
          backgroundColor: 'white',
        }}
      >
        <button
          className="bg-red-500 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('red')}
        >
          Red
        </button>

        <button
          className="bg-green-700 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('green')}
        >
          Green
        </button>

        <button
          className="bg-blue-700 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('blue')}
        >
          Blue
        </button>

        <button
          className="bg-pink-300 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('pink')}
        >
          Pink
        </button>

        <button
          className="bg-gray-600 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('gray')}
        >
          Gray
        </button>

        <button
          className="bg-purple-600 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('purple')}
        >
          Purple
        </button>

        <button
          className="bg-yellow-200 text-black rounded-2xl py-3 px-3"
          onClick={() => setColor('yellow')}
        >
          Yellow
        </button>

        <button
          className="bg-orange-400 text-white rounded-2xl py-3 px-3"
          onClick={() => setColor('orange')}
        >
          Orange
        </button>
      </div>
    </div>
  );
}

export default BgChanger;
