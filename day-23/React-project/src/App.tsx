// import React from 'react'
import Image from "./assets/image/premium_photo-1664474619075-644dd191935f.avif";
import { FaFacebook } from "react-icons/fa";
//rafc
const App = () => {
  return (

    <div className="h-screen flex justify-center items-center">
      <div className="h-[300px] w-[350px] bg-pink-300 px-5 py-5 rounded-2xl">
        <img src={Image} alt="image" className="w-25 rounded-2xl"/>
        <p className="text-justify lowercase">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet iure 
          molestiae temporibus eligendi. Nobis sint, unde corporis, aperiam ea 
          earum delectus voluptatem repellat illum vitae fuga esse mollitia omnis cum.
        </p>
        <button className="bg-blue-300 px-5 rounded-2xl hover:bg-blue-500 hover:scale-110 duration-500">
          <FaFacebook/>
        </button>
      </div>
    </div>
  );
};
export default App;
