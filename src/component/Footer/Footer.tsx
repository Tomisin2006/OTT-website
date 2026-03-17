import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-gray-400 px-8 md:px-16 py-12">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
        <div>
          <h3 className="text-white font-semibold mb-4">Home</h3>
          <ul className="space-y-2">
            <li>Categories</li>
            <li>Devices</li>
            <li>Pricing</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Movies</h3>
          <ul className="space-y-2">
            <li>Genres</li>
            <li>Trending</li>
            <li>New Release</li>
            <li>Popular</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Shows</h3>
          <ul className="space-y-2">
            <li>Genres</li>
            <li>Trending</li>
            <li>New Release</li>
            <li>Popular</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2">
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Subscription</h3>
          <ul className="space-y-2">
            <li>Plans</li>
            <li>Features</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Connect With Us</h3>
          <div className="flex space-x-3">
            <div className="bg-gray-800 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="bg-gray-800 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
              <FaTwitter />
            </div>
            <div className="bg-gray-800 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
              <FaLinkedinIn />
            </div>
          </div>
        </div>
</div>
      <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between text-sm">
        <p>©2023 streamvib, All Rights Reserved</p>
<div className="flex space-x-6 mt-4 md:mt-0">
          <span>Terms of Use</span>
          <span>Privacy Policy</span>
          <span>Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
}