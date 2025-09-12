import React from "react";

function About() {
  return (
    <main className="flex-grow">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="/about-hero.jpg"
          alt="Punta Cana beach"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background-dark" />
        <div className="relative z-10 px-6 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-montserrat font-black text-text-on-dark drop-shadow-md">
            About <span className="text-accent">Us</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-text-on-dark/80 font-lato">
            Creating memories, one adventure at a time.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-background-light">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-montserrat font-bold text-text-primary mb-6">
              Who We Are
            </h2>
            <p className="text-base sm:text-lg font-lato text-text-secondary leading-relaxed mb-6">
              Welcome to our slice of paradise 🌴. Since 2018, we’ve been
              passionate about crafting unforgettable experiences along the
              sunny shores of Punta Cana. Whether you're seeking peaceful
              escapes, thrilling excursions, or vibrant local culture, our team
              is here to turn your dream vacation into a lifelong memory.
            </p>
            <p className="text-base sm:text-lg font-lato text-text-secondary leading-relaxed">
              Born from a love of travel and the ocean breeze, our mission is
              simple: connect travelers with the heart and soul of the
              Caribbean. From hidden beaches to authentic tastes and sights,
              we’ll show you the magic that makes every visit unforgettable.
            </p>
          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/about-team.jpg"
              alt="Our team in Punta Cana"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Mission / CTA */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-background-dark text-center text-text-on-dark">
        <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-4">
          Our Mission
        </h2>
        <p className="max-w-3xl mx-auto font-lato text-lg text-text-on-dark/80 leading-relaxed mb-8">
          We believe every journey should be more than just a trip. It should be
          an experience that lives in your heart forever — a story to share, a
          memory to cherish, and a reason to return.
        </p>
        <a
          href="/tours"
          className="inline-block bg-primary text-text-on-dark font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-primary/90 transition-all duration-300"
        >
          Discover Our Tours
        </a>
      </section>
    </main>
  );
}

export default About;
