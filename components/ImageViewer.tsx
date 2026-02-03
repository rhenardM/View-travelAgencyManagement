import React from 'react';
import { X, Download, ZoomIn } from 'lucide-react';

interface ImageViewerProps {
  imageUrl: string;
  alt: string;
  onClose: () => void;
  onDownload?: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ imageUrl, alt, onClose, onDownload }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = alt || 'image';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Notifier le parent qu'un téléchargement a eu lieu
    if (onDownload) {
      onDownload();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 rounded-full bg-white/10 backdrop-blur-sm transition-all"
      >
        <X className="w-6 h-6" />
      </button>
      
      <button 
        onClick={(e) => {
          e.stopPropagation();
          handleDownload();
        }}
        className="absolute top-4 right-20 text-white hover:text-gray-300 p-2 rounded-full bg-white/10 backdrop-blur-sm transition-all flex items-center gap-2"
      >
        <Download className="w-5 h-5" />
        <span className="text-sm font-medium">Download</span>
      </button>

      <div 
        className="relative max-w-7xl max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={imageUrl} 
          alt={alt} 
          className="w-full h-full object-contain rounded-lg shadow-2xl"
        />
      </div>
    </div>
  );
};

export default ImageViewer;
