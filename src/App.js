import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Page1 from './pages/Page1';

export default function App() {
  // Pandal aur UPI ki main details yahan edit karein
  const UPI_ID = ""; // Apna asli UPI ID yahan dalein
  const COMMITTEE_NAME = "Mahadev Sthan Saraswati Puja Samiti";

  return (
    <div className="min-h-screen bg-amber-50 text-gray-800 font-sans flex flex-col justify-between">
      <Header committeeName={COMMITTEE_NAME} />
      <Page1 upiId={UPI_ID} committeeName={COMMITTEE_NAME} />
      <Footer committeeName={COMMITTEE_NAME} />
    </div>
  );
}
