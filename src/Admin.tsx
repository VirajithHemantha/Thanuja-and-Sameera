import React, { useState } from 'react';

const Admin = () => {
  const [prefix, setPrefix] = useState('Mr.');
  const [guestName, setGuestName] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [salutation, setSalutation] = useState('ඔබට / ඔබ දෙපළට / ඔබ සැමට');

  const generatedLink = `${window.location.origin}?s=${encodeURIComponent(salutation)}&p=${encodeURIComponent(prefix)}&n=${encodeURIComponent(guestName)}`;

  const getMessage = () => {
    return `Dear ${prefix} ${guestName} ❤️

With joyful hearts, we warmly invite you and your family to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${generatedLink}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Sameera & Thanuja`;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(getMessage());
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  return (
    <div className="h-screen overflow-y-auto bg-green-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-gray-900">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-[#166534] px-8 py-6">
          <h1 className="text-2xl font-bold text-white text-center">
            Wedding Invitation Link Generator
          </h1>
        </div>
        
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Prefix
              </label>
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#15803d] focus:border-[#15803d] transition-colors"
              >
                <option value="Mr.">Mr.</option>
                <option value="Mrs.">Mrs.</option>
                <option value="Mr. & Mrs.">Mr. & Mrs.</option>
                <option value="Family">Family</option>
                <option value="Dear">Dear</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Guest Name
              </label>
              <input
                type="text"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#15803d] focus:border-[#15803d] transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Salutation (ඔබට / ඔබ දෙපළට / ඔබ සැමට)
              </label>
              <select
                value={salutation}
                onChange={(e) => setSalutation(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#15803d] focus:border-[#15803d] transition-colors font-sans"
              >
                <option value="ඔබට / ඔබ දෙපළට / ඔබ සැමට">ඔබට / ඔබ දෙපළට / ඔබ සැමට</option>
                <option value="ඔබට">ඔබට</option>
                <option value="ඔබ දෙපළට">ඔබ දෙපළට</option>
                <option value="ඔබ සැමට">ඔබ සැමට</option>
              </select>
            </div>
          </div>

          <div className="bg-green-50 rounded-xl p-6 border border-green-100">
            <h3 className="text-sm font-bold text-green-900 mb-4 uppercase tracking-wider">
              Generated Message Preview
            </h3>
            <div className="whitespace-pre-wrap text-sm text-gray-800 font-medium leading-relaxed bg-white p-4 rounded-lg border border-green-200">
              {getMessage()}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={handleCopyLink}
              className="px-6 py-3 bg-green-100 text-[#166534] font-semibold rounded-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2"
            >
              {copiedLink ? "✓ Copied!" : "Copy Link Only"}
            </button>
            <button
              onClick={handleCopyMessage}
              className="px-6 py-3 bg-[#166534] text-white font-semibold rounded-lg hover:bg-[#9d174d] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
            >
              {copiedMessage ? "✓ Copied Message!" : "Copy Full Message"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;

