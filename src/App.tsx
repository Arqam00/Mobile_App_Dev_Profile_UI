/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserPlus, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Profile Card Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-blue rounded-3xl shadow-xl p-8 max-w-xs w-full flex flex-col items-center text-center border border-gray-100"
      >
        {/* Profile Image */}
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-blue-500 to-purple-500">
            <img
              src="/Maelstorm.jpg"
              alt="Profile"
              className="w-full h-full rounded-full object-cover border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
        </div>

        {/* Name and Role */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Arqam Bin Adnan</h1>
          <p className="text-blue-600 font-medium text-sm uppercase tracking-wider mt-1">Computer Scientist</p>
          <p className="text-gray-500 text-sm mt-3 leading-relaxed">
            Interested in developing new softwares and leading in developing the field. Author of xyz famouse software.
          </p>
        </div>

        {/* Buttons - Flexbox Row with Space Between */}
        <div className="flex flex-row justify-between w-full gap-3">
          <button 
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-semibold transition-all active:scale-95 shadow-md shadow-blue-200"
          >
            <UserPlus size={18} />
            <span>Follow</span>
          </button>
          <button 
            className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-4 rounded-xl font-semibold transition-all active:scale-95 border border-gray-200"
          >
            <MessageSquare size={18} />
            <span>Message</span>
          </button>
        </div>

        {/* Social Stats (Optional addition for a better UI) */}
        <div className="mt-8 pt-6 border-t border-gray-100 w-full flex justify-around text-center">
          <div>
            <p className="text-lg font-bold text-gray-900">1.2k</p>
            <p className="text-xs text-gray-400 uppercase font-semibold">Followers</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">450</p>
            <p className="text-xs text-gray-400 uppercase font-semibold">Following</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">84</p>
            <p className="text-xs text-gray-400 uppercase font-semibold">Projects</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
