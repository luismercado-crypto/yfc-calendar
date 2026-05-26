import React, { useState } from 'react';

interface YFCLogoProps {
  className?: string;
  size?: number | string;
}

const LOGO_SOURCES = [
  // 1. Wikipedia logo proxied through weserv.nl (extremely reliable, circumvents referer blocking, handles CORS, CDN cached)
  "https://images.weserv.nl/?url=upload.wikimedia.org/wikipedia/en/e/e0/Logo_of_Youth_for_Christ_inc.png",
  // 2. Direct Wikipedia link with no-referrer
  "https://upload.wikimedia.org/wikipedia/en/e/e0/Logo_of_Youth_for_Christ_inc.png"
];

export const YFCLogo: React.FC<YFCLogoProps> = ({ className = '', size = '100%' }) => {
  const [sourceIndex, setSourceIndex] = useState(0);

  const handleError = () => {
    if (sourceIndex < LOGO_SOURCES.length - 1) {
      setSourceIndex(prev => prev + 1);
    }
  };

  const currentSrc = LOGO_SOURCES[sourceIndex];

  return (
    <img
      src={currentSrc}
      alt="Youth for Christ Logo"
      onError={handleError}
      className={`${className} object-contain`}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
      referrerPolicy="no-referrer"
    />
  );
};

