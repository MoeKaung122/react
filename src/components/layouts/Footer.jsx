import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="container mx-auto max-w-7xl">
        <p className="py-3 text-black text-center">
          Copyright &copy; {new Date().getFullYear()} | Designed & Developed by
          Daniel
        </p>
      </div>
    </footer>
  );
};

export default Footer;
