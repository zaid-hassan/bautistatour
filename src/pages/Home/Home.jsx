import React from "react";

const whatsappLink = `https://wa.me/+18299696036?text=${encodeURIComponent(
  "Hello! I'm interested in booking a tour. Could you please provide more details?"
  )}`;

function Home() {
  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 text-center h-screen w-screen">
      <div className="max-w-4xl">
        <h1 className="text-3xl sm:text-2xl md:text-3xl font-montserrat text-white drop-shadow-md">
          Welcome to
        </h1>

        <div className="flex flex-col items-center justify-center my-4 space-y-1">
          <span className="text-transparent font-pacifico bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 text-5xl md:text-7xl font-extrabold drop-shadow-md">
            Punta Cana
          </span>
          <span className="text-transparent font-pacifico bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 text-4xl md:text-6xl -mt-2 font-extrabold drop-shadow-md">
            Tours
          </span>
        </div>

        <div className="font-lato text-white/40">Founded since 2018</div>

        <p className="text-white/90 font-lato leading-relaxed text-sm sm:text-base md:text-lg mt-4 drop-shadow">
          Discover unforgettable experiences in Punta Cana 🌴  
          <br />
          From thrilling adventures to relaxing getaways, we craft seamless tours designed for every traveler.
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-11 flex gap-4 flex-col lg:flex-row">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-montserrat font-semibold py-2 px-6 rounded-xl shadow-lg transition-all duration-300 user-select-none"
        >
          <img src="/whatsapp.svg" className="w-4 h-4" alt="WhatsApp" />
          Chat & Rent via WhatsApp
        </a>

        <a
          href="/rent"
          className="flex items-center gap-2 bg-teal-500 w-fit px-4 py-2 mx-auto rounded-xl text-white font-montserrat font-semibold transition-all duration-300 hover:bg-teal-600 shadow"
        >
          Rent Now
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 12H5m14 0-4 4m4-4-4-4"
            />
          </svg>
        </a>
      </div>
    </main>
  );
}

export default Home;
