import React, { useEffect, useState } from "react";

function Home() {
  const data = [
    {
      id: 1,
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Who wrote the play 'Romeo and Juliet'?",
      options: [
        "Charles Dickens",
        "William Shakespeare",
        "Leo Tolstoy",
        "Mark Twain",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What is the largest mammal in the world?",
      options: ["African Elephant", "Blue Whale", "Giraffe", "Orca"],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Which country is known as the Land of the Rising Sun?",
      options: ["China", "India", "Japan", "Thailand"],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "What is the capital city of Australia?",
      options: ["Sydney", "Melbourne", "Canberra", "Perth"],
      correctAnswer: 2,
    },
    {
      id: 6,
      question: "Which element has the chemical symbol 'O'?",
      options: ["Gold", "Oxygen", "Osmium", "Oxide"],
      correctAnswer: 1,
    },
    {
      id: 7,
      question: "Who was the first President of the United States?",
      options: [
        "Abraham Lincoln",
        "George Washington",
        "John Adams",
        "Thomas Jefferson",
      ],
      correctAnswer: 1,
    },
    {
      id: 8,
      question: "In which year did World War II end?",
      options: ["1942", "1945", "1948", "1950"],
      correctAnswer: 1,
    },
    {
      id: 9,
      question: "Which organ in the human body purifies blood?",
      options: ["Heart", "Kidney", "Liver", "Lungs"],
      correctAnswer: 1,
    },
    {
      id: 10,
      question: "Which is the longest river in the world?",
      options: [
        "Amazon River",
        "Nile River",
        "Yangtze River",
        "Mississippi River",
      ],
      correctAnswer: 1,
    },
  ];
  const [current, setcurrent] = useState(0);
  const [selected, setselected] = useState("");
  const [score, setscore] = useState(0);
  const [timeleft, settimeleft] = useState(15);

  useEffect(() => {
    if (timeleft === 0) {
      handlenext();
      return;
    }
    const timer = setTimeout(() => settimeleft(timeleft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeleft]);

  const handlenext = () => {
    if (current < data.length - 1) {
      setcurrent(current + 1);
      setselected("");
      settimeleft(15);
    }
  };

  const handleprev = () => {
    if (current >0) {
      setcurrent(current - 1);
      setselected("");
      settimeleft(15);
    }
  };
  const handleoptionclick = (option)=>{
    setselected(option);
    if(option === data[current].answer){
        setscore(score+1);
    }
  }


  return (
    <div>
      <div className="flex flex-col justify-center items-center h-screen bg-blue-800 ">
        <div className=" max-w-[350px] flex flex-col justify-center items-center w-full ">
          {/* Title */}
          <div className="text-lg font-bold text-white">
            <h1>Creative Upaay Assignment </h1>
          </div>
          {/* Coins and points */}
          <div className=" mt-4 flex w-full justify-between items-center ">
            <div className="flex gap-1">
              <img
                className="w-6 h-6 "
                src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsX29mZmljZV8zMV8zZF9pbGx1c3RyYXRpb25fb2ZfZ29sZGVuX2NvaW5faXNvbGF0ZWRfb25fd180MjgzOTMzOC04ZTEzLTQ1ZGEtOThlZS0xMTQ0NTA0MzU2MTVfMS5wbmc.png"
                alt=""
              />
              <h3 className="text-white font-bold">X 10</h3>
            </div>
            <div className="flex bg-white p-1 rounded-4xl px-2 gap-1 justify-a">
              <img
                className="w-6 h-6 bg-[#dd19ff] p-1 rounded-4xl "
                src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsX29mZmljZV8zMV8zZF9pbGx1c3RyYXRpb25fb2ZfZ29sZGVuX2NvaW5faXNvbGF0ZWRfb25fd180MjgzOTMzOC04ZTEzLTQ1ZGEtOThlZS0xMTQ0NTA0MzU2MTVfMS5wbmc.png"
                alt=""
              />
              <h3 className="text-[#dd19ff] font-bold">{score}</h3>
            </div>
          </div>

          {/* progressbar */}
          <div className="w-full mt-4 bg-gray-200 rounded-3xl h-4 mb-4 
          overflow-hidden">
            <div className="bg-green-500 h-4 rounded-3xl
             transition-all duration-1000 ease-linear"
             style={{width:`${(timeleft/15)*100}%`}}>

                
            </div>
          </div>
          {/* Card */}
          <div className="mt-2 bg-white text-xl font-bold rounded-4xl flex flex-col text-center p-3">
            <h1 className="">Q{current+1}</h1>
            <div className="px-7 py-3 ">
              <p>
                {data[current].question}
              </p>
            </div>
            
            {data[current].options.map((option,idx)=>(
                    <button key={idx} onClick={()=> handleoptionclick(option)}
                    className={`bg-gray-200 m-2 p-2 border-2 border-blue-300  rounded-2xl text-md font-normal hover:text-white hover:bg-blue-400 hover:scale-105 
                    
                        `}
            >
              {option}
            </button>
            ))}

            
            
          </div>
          {/* action buttons */}
          <div className="flex w-full justify-between">
            <button onClick={handleprev}
                    disabled={current ===0}
            className="w-1/2 bg-transparent m-2 p-2 border-3  text-white border-white rounded-2xl text-md font-semibold hover:scale-105 hover:bg-white hover:text-black">
              Previous
            </button>
            <button 
            onClick={handlenext}
            disabled={current=== data.length-1}
            className=" w-1/2  bg-white m-2 p-2 border-3 border-white rounded-2xl text-md font-semibold hover:scale-105">
              next
            </button>
            
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default Home;
