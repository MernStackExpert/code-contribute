import React from "react";
import { HiOutlineCode } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-white/30 backdrop-blur-2xl border-t border-gray-200/50 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-100/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-200">
                <HiOutlineCode size={28} />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-gray-900">
                Code<span className="text-blue-600">Squad</span>
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-sm">
              Build your digital presence with precision. CodeSquad offers elite
              web solutions and modern development resources.
            </p>
            <div className="flex gap-4">
              {[FaGithub, FaLinkedin, FaTwitter, FaYoutube].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                  >
                    <Icon size={20} />
                  </a>
                ),
              )}
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-7 relative inline-block">
              Solutions
              <span className="absolute -bottom-1 left-0 w-8 h-1 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                "UI/UX Design",
                "Web Development",
                "MERN Stack",
                "Consultancy",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-7 relative inline-block">
              Support
              <span className="absolute -bottom-1 left-0 w-8 h-1 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                "Documentation",
                "Privacy Policy",
                "Terms of Service",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/50 border border-white/60 p-6 rounded-3xl shadow-sm">
            <h4 className="text-gray-900 font-bold mb-4 text-lg">
              Weekly Updates
            </h4>
            <p className="text-xs text-gray-500 mb-5 leading-relaxed">
              Subscribe to get the latest tech news and resources directly.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <button className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95 cursor-pointer">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200/60 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} CodeSquad Digital
          </p>
          <div className="flex gap-8">
            <span className="text-xs font-semibold text-gray-400 hover:text-blue-600 cursor-pointer transition-colors">
              STATUS: ONLINE
            </span>
            <span className="text-xs font-semibold text-gray-400 hover:text-blue-600 cursor-pointer transition-colors">
              VERSION: 2.0.4
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
