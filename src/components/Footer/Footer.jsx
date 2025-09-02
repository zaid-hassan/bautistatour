import React from "react";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#1f2f30] via-[#243b55] to-[#141e30] text-white w-full py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
        {/* Left: Branding */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-montserrat font-black text-teal-400 mb-2">
            Zaid Web Studio
          </h2>
          <p className="text-sm font-lato text-gray-300">
            Crafting clean, modern, and responsive web experiences.
          </p>
        </div>

        {/* Middle: Socials */}
        <div className="flex space-x-6">
          <a
            href="https://github.com/zaid-hassan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-teal-400 transition-colors duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path d="M12 .5C5.37.5 0 5.87 0 12.49c0 5.28 3.44 9.76 8.2 11.34.6.11.82-.26.82-.58 0-.28-.01-1.01-.02-1.99-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.55.12-3.24 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.67 1.69.26 2.93.13 3.24.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.47 5.93.43.38.81 1.13.81 2.28 0 1.64-.02 2.96-.02 3.36 0 .32.22.69.82.57C20.57 22.25 24 17.77 24 12.49 24 5.87 18.63.5 12 .5z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com/in/zaidhassan4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-teal-400 transition-colors duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <path d="M20.45 20.45h-3.55V15c0-1.3 0-2.97-1.81-2.97-1.81 0-2.09 1.42-2.09 2.88v5.54H9.45V9h3.41v1.56h.05c.47-.89 1.61-1.81 3.31-1.81 3.55 0 4.2 2.34 4.2 5.38v6.32zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zm1.78 13.02H3.56V9h3.56v11.45z" />
            </svg>
          </a>
          <a
            href="mailto:zaidhassan251@gmail.com"
            aria-label="Email"
            className="hover:text-teal-400 transition-colors duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"
              />
            </svg>
          </a>
        </div>

        {/* Right: Copyright */}
        <div className="text-sm font-lato text-gray-400 text-center md:text-right">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-montserrat font-semibold text-white">
            Zaid Web Studio
          </span>
          . All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
