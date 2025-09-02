import React from "react";

function About() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-[url('/backgroundpuntacana.jpg')] bg-cover bg-center bg-no-repeat brightness-[.2] contrast-100 saturate-150"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#00000055] via-[#00000022] to-[#ffffff00]"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full w-full">
        <main className="flex-grow flex items-center justify-center px-4 text-center">
          <section className="max-w-4xl bg-[#ffffffcc] backdrop-blur-sm border border-[#f1c40f40] rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.2)] p-6 md:p-10 transition-all duration-300">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-montserrat font-black text-[#006994] mb-4 drop-shadow-md">
              About Us
            </h1>
            <h2 className="text-2xl sm:text-3xl font-pacifico text-[#f39c12] mb-6 italic">
              Creating memories, one adventure at a time.
            </h2>
            <p className="text-base sm:text-lg font-lato text-[#3a4d52] leading-relaxed mb-4">
              Welcome to our slice of paradise. We’re passionate about crafting
              unforgettable experiences along the sunny shores of Punta Cana.
              Whether you're seeking peaceful escapes, thrilling excursions, or
              vibrant local culture, our team is here to turn your dream
              vacation into a lifelong memory.
            </p>
            <p className="text-base sm:text-lg font-lato font-light text-[#3a4d52] leading-relaxed">
              Born from a love of travel and the ocean breeze, our mission is
              simple: connect travelers with the heart and soul of the
              Caribbean. From hidden beaches to authentic tastes and sights,
              we’ll show you the magic that makes every visit unforgettable.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}

export default About;
