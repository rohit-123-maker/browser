
import React, { useRef, useEffect } from 'react';

interface WebViewProps {
  url: string;
  onTitleChange: (title: string) => void;
}

const WebView: React.FC<WebViewProps> = ({ url, onTitleChange }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      try {
        const title = iframe.contentDocument?.title || url;
        onTitleChange(title);
      } catch (e) {
        // Cross-origin error
        console.warn("Could not access iframe title due to cross-origin restrictions.");
        onTitleChange(url.split('/')[2] || 'Website'); // Use domain name as a fallback
      }
    };

    iframe.addEventListener('load', handleLoad);

    // Set src only if it's different to prevent unnecessary reloads
    if (iframe.src !== url) {
        iframe.src = url;
    }
    
    return () => {
      iframe.removeEventListener('load', handleLoad);
    };
  }, [url, onTitleChange]);

  return (
    <iframe
      ref={iframeRef}
      className="w-full h-full border-0"
      title="Web Content"
      sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
      // Note: `src` is managed by the useEffect hook to handle reloads correctly
      // The defaultSrc is just for the initial render
      // eslint-disable-next-line react/no-unknown-property
      defaultSrc={url}
    ></iframe>
  );
};

export default WebView;
   