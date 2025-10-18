
import React, { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import DigitalIdCard from './components/DigitalIdCard';
import ChatSupport from './components/ChatSupport';
import ContactPage from './components/ContactPage';
import { UserData, DigitalIdData } from './types';
import { UserIcon, IdCardIcon, ChatIcon } from './components/icons';

enum AppView {
  Registration,
  IdCard,
  Contact,
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.Registration);
  const [idCardData, setIdCardData] = useState<DigitalIdData | null>(null);

  const handleRegistration = (userData: UserData) => {
    // Simulate creating ID card data
    const newIdData: DigitalIdData = {
      ...userData,
      idNumber: `SMIT-${Math.floor(10000 + Math.random() * 90000)}`,
      issueDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      qrCodeValue: `user_id:${userData.cnic}`,
    };
    setIdCardData(newIdData);
    setCurrentView(AppView.IdCard);
  };
  
  const handleBackToRegistration = () => {
      setIdCardData(null);
      setCurrentView(AppView.Registration);
  };
  
  const navigate = (view: AppView) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-light font-sans text-gray-800 flex flex-col">
      <header className="bg-white shadow-md">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="https://www.saylaniwelfare.com/static/media/logo.22bf709605809177256c.png" alt="Logo" className="h-12" />
            <span className="text-xl font-bold text-primary">Registration & Support Portal</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" onClick={navigate(AppView.Registration)} className="text-gray-600 hover:text-primary transition-colors">Home</a>
            <a href="#" className="text-gray-600 hover:text-primary transition-colors">Programs</a>
            <a href="#" onClick={navigate(AppView.Contact)} className="text-gray-600 hover:text-primary transition-colors">Contact</a>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12 flex-grow flex flex-col items-center justify-center">
        {currentView === AppView.Registration && <RegistrationForm onRegister={handleRegistration} />}
        {currentView === AppView.IdCard && idCardData && <DigitalIdCard idData={idCardData} onBack={handleBackToRegistration} />}
        {currentView === AppView.Contact && <ContactPage />}
      </main>

      <ChatSupport />

      <footer className="bg-gray-800 text-white py-6">
         <div className="container mx-auto text-center text-sm">
            <p>&copy; {new Date().getFullYear()} AI-Powered Portal. All Rights Reserved.</p>
            <p className="mt-1 opacity-70">A project demonstrating Gemini API integration with React.</p>
         </div>
      </footer>
    </div>
  );
};

export default App;
