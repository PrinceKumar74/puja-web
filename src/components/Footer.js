import React from 'react';

export default function Footer({ committeeName }) {
  return (
    <footer className="bg-amber-900 text-amber-100 text-center py-6 mt-12">
      <div className="max-w-5xl mx-auto px-4">
        <p className="font-semibold">© 2027 {committeeName}. Jai Maa Saraswati!</p>
        <p className="text-xs text-amber-300 mt-1">
          Vasant Panchami Mahotsav • 11 Feb – 13 Feb 2027
        </p>
      </div>
    </footer>
  );
}
