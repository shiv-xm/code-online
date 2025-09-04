import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-12">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Stay connected with us!</h2>
        <p className="mb-6">Abhishek Tiwari <br /> <span className="text-sm text-gray-400">Software Developer</span></p>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-6">
          <a href="https://github.com/abhi9720" className="bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center hover:bg-gray-200">
            <FaGithub className="mr-2" /> Github
          </a>
          <a href="https://twitter.com/ishutiw85007243" className="bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center hover:bg-gray-200">
            <FaTwitter className="mr-2" /> Twitter
          </a>
          <a href="https://instagram.com/ishutiwari75" className="bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center hover:bg-gray-200">
            <FaInstagram className="mr-2" /> Instagram
          </a>
          <a href="https://linkedin.com/in/abhi9720" className="bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center hover:bg-gray-200">
            <FaLinkedinIn className="mr-2" /> LinkedIn
          </a>
        </div>

        <hr className="border-gray-700 my-6" />

        {/* Projects */}
        <p className="text-gray-400 text-sm">
          Checkout Other Project :
          <a href="#" className="ml-2 hover:text-white font-semibold">DailyApps</a>
          <a href="#" className="ml-2 hover:text-white font-semibold">Postgram</a>
          <a href="#" className="ml-2 hover:text-white font-semibold">DevConnector</a>
        </p>

        {/* Copyright */}
        <p className="mt-6 text-gray-500 text-sm">© {new Date().getFullYear()} CoderTab</p>
      </div>
    </footer>
  );
}

export default Footer;
