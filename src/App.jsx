import { useState } from "react";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <>
      <div
        className="w-full h-screen flex justify-center transition-colors ease-in-out"
        style={{ backgroundColor: color }}
      >
        <div className="fixed bottom-4 bg-amber-50 flex flex-wrap justify-center items-center px-4.5 py-2 rounded-full gap-2 mx-2 shadow-lg">
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "red" }}
            onClick={() => setColor("red")}
          >
            Red
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "green" }}
            onClick={() => setColor("green")}
          >
            Green
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "blue" }}
            onClick={() => setColor("blue")}
          >
            Blue
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "olive" }}
            onClick={() => setColor("olive")}
          >
            Olive
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "gray" }}
            onClick={() => setColor("gray")}
          >
            Gray
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-black cursor-pointer shadow-2xl"
            style={{ backgroundColor: "yellow" }}
            onClick={() => setColor("yellow")}
          >
            Yellow
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-black cursor-pointer shadow-2xl"
            style={{ backgroundColor: "pink" }}
            onClick={() => setColor("pink")}
          >
            Pink
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "purple" }}
            onClick={() => setColor("purple")}
          >
            Purple
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-black cursor-pointer shadow-2xl"
            style={{ backgroundColor: "lavender" }}
            onClick={() => setColor("lavender")}
          >
            Lavender
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-black cursor-pointer shadow-2xl"
            style={{ backgroundColor: "white" }}
            onClick={() => setColor("white")}
          >
            White
          </button>
          <button
            className="flex justify-center items-center px-3 py-1.5 rounded-full text-white cursor-pointer shadow-2xl"
            style={{ backgroundColor: "black" }}
            onClick={() => setColor("black")}
          >
            Black
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
