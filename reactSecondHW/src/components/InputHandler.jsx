import { useRef } from 'react';

function InputHandler() {
 
  const inputRef = useRef(null);

  const handleClick = () => {
   
    console.log(inputRef.current.value);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-10">
      <h2 className="text-xl font-bold">Input Handler (No State)</h2>
      
      <div className="flex gap-2">
        <input 
          ref={inputRef} 
          type="text" 
          className="border-2 border-gray-300 rounded-lg p-2 outline-none focus:border-blue-500"
          placeholder="Type something..."
        />
        
        <button 
          onClick={handleClick}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Log to Console
        </button>
      </div>
    </div>
  );
}

export default InputHandler;
