import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black">
      <div className="container mx-auto">
        <p className="py-3 text-white text-center">
          Copyright &copy; {new Date().getFullYear()} | Designed & Developed by Daniel
        </p>
      </div>
    </footer>
  );
};

export default Footer;
