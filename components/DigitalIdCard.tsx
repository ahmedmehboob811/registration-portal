
import React, { useRef } from 'react';
import { toPng } from 'html-to-image';
import { DigitalIdData } from '../types';
import { DownloadIcon, WhatsAppIcon, EmailIcon } from './icons';

interface DigitalIdCardProps {
  idData: DigitalIdData;
  onBack: () => void;
}

const DigitalIdCard: React.FC<DigitalIdCardProps> = ({ idData, onBack }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (cardRef.current) {
      toPng(cardRef.current, { cacheBust: true })
        .then((dataUrl) => {
          const link = document.createElement('a');
          link.download = `digital-id-card-${idData.idNumber}.png`;
          link.href = dataUrl;
          link.click();
        })
        .catch((err) => {
          console.error('Failed to generate image', err);
          alert('Sorry, could not download the ID card. Please try again.');
        });
    }
  };
  
  const handleSend = (platform: 'WhatsApp' | 'Email') => {
      // In a real application, this would trigger a backend service.
      alert(`Simulating sending ID card to ${idData.email} via ${platform}.`);
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(idData.qrCodeValue)}`;

  return (
    <div className="w-full max-w-lg mx-auto text-center">
        <div ref={cardRef} className="bg-white rounded-2xl shadow-2xl p-6 relative overflow-hidden border-2 border-primary">
            <div className="absolute top-0 left-0 w-full h-24 bg-primary transform -skew-y-6 -translate-y-12"></div>
            <div className="relative z-10 flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Student ID Card</h2>
                <img src="https://www.saylaniwelfare.com/static/media/logo.22bf709605809177256c.png" alt="Saylani Logo" className="w-20" />
            </div>
            <div className="flex flex-col md:flex-row items-center gap-6 relative z-10 text-left">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-secondary shadow-md flex-shrink-0">
                    <img src={`https://picsum.photos/seed/${idData.idNumber}/200`} alt="Student" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                    <h3 className="text-2xl font-extrabold text-primary tracking-wide">{idData.fullName}</h3>
                    <p className="text-gray-600 font-medium">{idData.program}</p>
                    <div className="mt-3 text-sm text-gray-500">
                        <p><span className="font-semibold">ID:</span> {idData.idNumber}</p>
                        <p><span className="font-semibold">Issued:</span> {idData.issueDate}</p>
                    </div>
                </div>
            </div>
            <div className="mt-6 flex justify-end">
                 <img src={qrCodeUrl} alt="QR Code" className="w-24 h-24 border-2 border-gray-300 rounded-lg" />
            </div>
        </div>
      
        <div className="mt-8 space-y-4">
            <p className="text-lg text-gray-700">Congratulations! Your registration is complete.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                    onClick={handleDownload}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-secondary text-white font-semibold rounded-lg shadow-md hover:bg-lime-600 transition-all duration-300"
                >
                    <DownloadIcon /> Download Card
                </button>
                 <button
                    onClick={() => handleSend('WhatsApp')}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-all duration-300"
                >
                    <WhatsAppIcon /> Send to WhatsApp
                </button>
                 <button
                    onClick={() => handleSend('Email')}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300"
                >
                    <EmailIcon /> Send to Email
                </button>
            </div>
             <button
                onClick={onBack}
                className="mt-4 text-primary hover:underline"
            >
                &larr; Back to Registration
            </button>
        </div>
    </div>
  );
};

export default DigitalIdCard;
