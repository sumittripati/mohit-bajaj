// import React from 'react'
// import { useState } from 'react'

// const pages = [
//   {
//     left: null,
//     right: <div className="flex flex-col justify-center items-center h-full p-10">
//       <h1 className="text-4xl font-bold text-orange-700 mb-2">Flip Book</h1>
//       <p className="text-lg italic">A lil dive into 3D CSS</p>
//     </div>,
//   },
//   {
//     left: <img src="/images/stadium.jpg" className="object-cover h-full w-full rounded-md" alt="Stadium" />, // placeholder
//     right: (
//       <div className="p-8">
//         <h2 className="font-bold text-2xl mb-4">Contents</h2>
//         <p>Cat Ipsum....................1</p>
//         <p>Lorum Ipsum..................3</p>
//       </div>
//     ),
//   },
//   {
//     left: (
//       <div className="p-8">
//         <h2 className="font-bold text-2xl mb-4">Cat Ipsum</h2>
//         <p>
//           Attack like a vicious monster fight an alligator and win. Catty ipsum chew the plant and love to play with owner’s
//           hair tie kick up litter open the door, let me out, let me out, let me out, let meow, meaow!
//         </p>
//       </div>
//     ),
//     right: (
//       <div className="p-8">
//         <p>
//           i meant to do that now i shall wash myself intently play riveting piece on synthesizer keyboard see brother cat
//           receive pets, attack out of jealousy. Sit and stare. Sleep on my human's head cereal boxes make for five star
//           accommodation but whenever a door is opened, rush in before the human, so chew foot.
//         </p>
//       </div>
//     ),
//   },
// ];

//  const App = () => {
   
//    const [pageIndex, setPageIndex] = useState(0);

//   const prevPage = () => {
//     setPageIndex((prev) => Math.max(0, prev - 1));
//   };

//   const nextPage = () => {
//     setPageIndex((prev) => Math.min(pages.length - 1, prev + 1));
//   };


//   return (
//       <div className="flex flex-col items-center min-h-screen bg-black text-white">
//      <h1>My sister Wedding Photos</h1>
//       <h2 className="text-2xl mb-6">3D Flip Book</h2>

//       <div className="relative w-[700px] h-[400px] bg-[#0a0a23] rounded-lg flex items-center justify-center perspective">
//         <div className="w-full h-full flex overflow-hidden rounded-lg shadow-xl">
//           <div className="w-1/2 h-full bg-orange-200 text-black p-4">
//             {pages[pageIndex].left || <div className="h-full" />}
//           </div>
//           <div className="w-1/2 h-full bg-green-200 text-black p-4">
//             {pages[pageIndex].right || <div className="h-full" />}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4">
//         <button
//           onClick={prevPage}
//           className="px-4 py-2 bg-gray-200 text-black rounded-l hover:bg-gray-300"
//           disabled={pageIndex === 0}
//         >
//           &lt; Previous
//         </button>
//         <button
//           onClick={nextPage}
//           className="px-4 py-2 bg-gray-200 text-black rounded-r hover:bg-gray-300 ml-1"
//           disabled={pageIndex === pages.length - 1}
//         >
//           Next &gt;
//         </button>
//       </div>
//     </div>
//   )
// }

// export default App









// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const App = () => {
//   const [pages, setPages] = useState([]);
//   const [pageIndex, setPageIndex] = useState(0);

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/pages')
//       .then(res => setPages(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   const prevPage = () => setPageIndex((prev) => Math.max(0, prev - 1));
//   const nextPage = () => setPageIndex((prev) => Math.min(pages.length - 1, prev + 1));

//   const renderContent = (data) => {
//     if (!data) return <div className="h-full" />;

//     if (data.type === 'image') {
//       return <img src={data.src} className="object-cover h-full w-full rounded-md" alt="" />;
//     }

//     if (data.type === 'text') {
//       return (
//         <div className="p-8">
//           {data.title && <h2 className="font-bold text-2xl mb-4">{data.title}</h2>}
//           {Array.isArray(data.content)
//             ? data.content.map((line, idx) => <p key={idx}>{line}</p>)
//             : <p>{data.description}</p>}
//         </div>
//       );
//     }

//     return <div>Unsupported content</div>;
//   };

//   const current = pages[pageIndex];

//   return (
//     <div className="flex flex-col items-center min-h-screen bg-black text-white">
//       <h1 className="text-4xl text-blue-400 font-bold my-6">Sister Wedding photos <span className="text-blue-600">♥️</span></h1>
//       <h2 className="text-2xl mb-6">3D Flip Book</h2>

//       <div className="relative w-[700px] h-[400px] bg-[#0a0a23] rounded-lg flex items-center justify-center">
//         <div className="w-full h-full flex overflow-hidden rounded-lg shadow-xl">
//           <div className="w-1/2 h-full bg-orange-200 text-black p-4">
//             {renderContent(current?.left)}
//           </div>
//           <div className="w-1/2 h-full bg-green-200 text-black p-4">
//             {renderContent(current?.right)}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4">
//         <button onClick={prevPage} className="px-4 py-2 bg-gray-200 text-black rounded-l hover:bg-gray-300" disabled={pageIndex === 0}>
//           &lt; Previous
//         </button>
//         <button onClick={nextPage} className="px-4 py-2 bg-gray-200 text-black rounded-r hover:bg-gray-300 ml-1" disabled={pageIndex === pages.length - 1}>
//           Next &gt;
//         </button>
//       </div>
//     </div>
//   );
// }
// export default App







import { useState, useEffect } from 'react';
import './App.css';

const dummyPages = [
  {
    left: null,
    right: {
      type: 'text',
      title: 'Flip Book',
      description: 'A lil dive into 3D CSS'
    }
  },
  {
    left: {
      type: 'image',
      src: 'https://placekitten.com/300/400'
    },
    right: {
      type: 'text',
      title: 'Contents',
      content: ['Cat Ipsum....................1', 'Lorum Ipsum..................3']
    }
  },
  {
    left: {
      type: 'text',
      title: 'Cat Ipsum',
      content: [
        'Attack like a vicious monster fight an alligator and win. Catty ipsum chew the plant and love to play...'
      ]
    },
    right: {
      type: 'text',
      content: [
        'I meant to do that now I shall wash myself intently play riveting piece on synthesizer keyboard...'
      ]
    }
  }
];

const App = () => {
  const [pages, setPages] = useState([]);
  const [pageIndex, setPageIndex] = useState(-1);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    setPages(dummyPages);
  }, []);

  const prevPage = () => {
    if (pageIndex > -1) {
      setFlip(true);
      setTimeout(() => {
        setPageIndex((prev) => Math.max(-1, prev - 1));
        setFlip(false);
      }, 500);
    }
  };

  const nextPage = () => {
    if (pageIndex < pages.length - 1) {
      setFlip(true);
      setTimeout(() => {
        setPageIndex((prev) => Math.min(pages.length - 1, prev + 1));
        setFlip(false);
      }, 500);
    }
  };

  const renderContent = (data) => {
    if (!data) return <div className="h-full" />;
    if (data.type === 'image') {
      return <img src={data.src} className="object-cover h-full w-full rounded-md" alt="" />;
    }
    if (data.type === 'text') {
      return (
        <div className="p-8">
          {data.title && <h2 className="font-bold text-2xl mb-4">{data.title}</h2>}
          {Array.isArray(data.content)
            ? data.content.map((line, idx) => <p key={idx}>{line}</p>)
            : <p>{data.description}</p>}
        </div>
      );
    }
    return <div>Unsupported content</div>;
  };

  const isCover = pageIndex === -1;
  const current = pages[pageIndex] || {};

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-rose-100 to-pink-200 text-black py-10">
      <h1 className="text-4xl text-pink-600 font-extrabold mb-2 drop-shadow-lg">Wedding Photo Album</h1>
      <h2 className="text-xl mb-6 italic text-gray-600">3D Flipbook Style</h2>

      <div className="relative w-[700px] h-[450px] perspective">
        <div
          className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
            flip ? 'animate-flip' : ''
          }`}
        >
          {isCover ? (
            <div className="w-full h-full bg-white flex items-center justify-center flex-col rounded-xl shadow-xl border border-pink-300">
              <h2 className="text-5xl font-bold text-pink-700 mb-4">💍 Flip Book</h2>
              <p className="text-xl italic text-gray-500">Tap next to begin the story...</p>
            </div>
          ) : (
            <div className="w-full h-full flex overflow-hidden rounded-xl shadow-xl border border-pink-300 bg-white">
              <div className="w-1/2 h-full bg-white p-4 border-r border-gray-300">
                {renderContent(current.left)}
              </div>
              <div className="w-1/2 h-full bg-white p-4">
                {renderContent(current.right)}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <button
          onClick={prevPage}
          className="px-5 py-2 bg-pink-100 text-pink-700 font-semibold rounded-lg border border-pink-300 hover:bg-pink-200 transition"
          disabled={pageIndex === -1}
        >
          ⬅ Previous
        </button>
        <button
          onClick={nextPage}
          className="px-5 py-2 bg-pink-100 text-pink-700 font-semibold rounded-lg border border-pink-300 hover:bg-pink-200 transition"
          disabled={pageIndex === pages.length - 1}
        >
          Next ➡
        </button>
      </div>

      <style>{`
        .perspective {
          perspective: 1500px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .animate-flip {
          animation: flip 0.7s ease-in-out;
        }
        @keyframes flip {
          from {
            transform: rotateY(0deg);
          }
          to {
            transform: rotateY(180deg);
          }
        }
      `}</style>
    </div>
  );
}
export default App