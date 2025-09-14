import React, { useEffect, useState } from "react";
import { tours } from "../Tours/tours";
import { Link } from "react-router-dom";

const whatsappLink = `https://wa.me/+18299696036?text=${encodeURIComponent(
  "Hello! I'm interested in booking a tour. Could you please provide more details?"
)}`;

const images = Array.from({ length: 11 }, (_, i) => `/${i + 1}.jpg`);

function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Slide ${i + 1}`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {/* Overlay to keep text readable */}
      <div className="absolute inset-0 bg-black/80" />
    </div>
  );
}

// ✅ Hero Section

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Carousel background */}
      <HeroCarousel />

      {/* Hero text content */}
      <div className="relative z-10 max-w-4xl px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-text-on-dark drop-shadow-lg font-montserrat">
          Explore <span className="text-primary">Punta Cana</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-text-secondary leading-relaxed font-lato drop-shadow">
          From thrilling adventures to laid-back escapes, we craft unforgettable
          experiences since 2018
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          {/* buttons remain same */}
        </div>
      </div>
    </section>
  );
}

// ✅ Featured Tours Section
function FeaturedTours() {
  const featured = tours.slice(0, 3);

  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-background-light">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-text-primary mb-10 font-montserrat">
        Featured Experiences ✨
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((tour) => (
          <div
            key={tour.slug}
            className="bg-background-card rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={tour.featuredImage}
              alt={tour.title}
              loading="lazy"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-text-primary mb-2 font-montserrat">
                {tour.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                {tour.details.description}
              </p>
              <Link
                to={`/tours/${tour.slug}`}
                className="inline-block mt-4 text-accent font-semibold hover:underline"
              >
                View Tour →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ✅ Filterable Tours Section
function FilterableTours() {
  const [activeTag, setActiveTag] = useState("All");
  const tags = ["All", ...new Set(tours.flatMap((t) => t.tags || []))];

  const filteredTours =
    activeTag === "All" ? tours : tours.filter((t) => t.tags?.includes(activeTag));

  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-text-primary mb-10 font-montserrat">
        Find Your Perfect Tour 🏝️
      </h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 font-lato ${
              activeTag === tag
                ? "bg-primary text-text-on-dark shadow-lg"
                : "bg-neutral-light text-text-secondary hover:bg-primary hover:text-text-on-dark"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Tours Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTours.map((tour) => (
          <div
            key={tour.slug}
            className="bg-background-card rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={tour.featuredImage}
              alt={tour.title}
              loading="lazy"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-text-primary mb-2 font-montserrat">
                {tour.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                {tour.details.description}
              </p>
              <Link
                to={`/tours/${tour.slug}`}
                className="inline-block mt-4 text-accent font-semibold hover:underline"
              >
                View Tour →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ✅ CTA Section
function CTA() {
  return (
    <section className="py-20 px-6 bg-background-dark text-text-on-dark text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 font-montserrat">
        Ready to Start Your Adventure?
      </h2>
      <p className="text-text-on-dark/80 mb-8 max-w-xl mx-auto font-lato">
        Let us plan a stress-free trip filled with unforgettable memories 🌊
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-success hover:brightness-95 text-text-on-dark font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          <img src="/whatsapp.svg" alt="WhatsApp" className="w-5 h-5" />
          Chat with an Expert
        </a>
        <Link
          to="/tours"
          className="bg-background-card text-primary-dark hover:bg-neutral-light font-bold px-8 py-3 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          See All Tours
        </Link>
      </div>
    </section>
  );
}

// ✅ Main Home Component
export default function Home() {
  return (
    <main className="flex-grow">
      <Hero />
      <FeaturedTours />
      <FilterableTours />
      <CTA />
    </main>
  );
}