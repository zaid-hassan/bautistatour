import React from "react";

function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-[url('/backgroundpuntacana.jpg')] bg-cover bg-center bg-no-repeat brightness-[.2] contrast-100 saturate-150"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#00000055] via-[#00000022] to-[#ffffff00]"></div>

      <div className="relative z-10 flex flex-col h-full w-full">
        {/* Hero Section */}
        <main className="flex-grow flex flex-col items-center justify-center px-4 text-center">
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-2xl md:text-3xl font-montserrat text-white drop-shadow-md">
              Welcome to
            </h1>

            <div className="flex flex-col items-center justify-center my-4">
              <span className="text-transparent font-pacifico bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 text-5xl md:text-7xl font-extrabold drop-shadow-md">
                Punta Cana
              </span>
              <span className="text-transparent font-pacifico bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 text-4xl md:text-6xl -mt-2 font-extrabold drop-shadow-md">
                Rent Car
              </span>
            </div>

            <div className="font-lato text-white/40">Founded since 2018</div>

            <p className="text-white/90 font-lato leading-relaxed text-sm sm:text-base md:text-lg mt-4 drop-shadow">
              Your tropical car rental destination! 🌴
              <br />
              We offer a wide range of vehicles and provide a seamless and
              convenient experience for travelers in Punta Cana.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-11 flex gap-4 flex-col lg:flex-row">
            <a
              href="https://wa.me/+18299696036"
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
      </div>
    </div>
  );
}

export default Home;
