import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">CodeTab</h1>
        <ul className="flex space-x-6 font-medium text-gray-700">
          <li>
            <a href="/" className="hover:text-indigo-600">Home</a>
          </li>
          <li>
            <a href="/codeeditor" className="hover:text-indigo-600">Code Editor</a>
          </li>
          <li>
            <a href="/jsoneditor" className="hover:text-indigo-600">JSON Editor</a>
          </li>
          <li>
            <a href="/about" className="hover:text-indigo-600">About</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
