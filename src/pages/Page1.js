
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  MapPin,
  Calendar,
  Users,
  Heart,
  Phone,
} from "lucide-react";

export default function Page1({ upiId, committeeName }) {
  const programs = [
    {
      time: "08:30 AM",
      title: "Murti Pran Pratishtha",
      desc: "Vedic mantron ke saath puja ki shuruat",
    },
    {
      time: "10:30 AM",
      title: "Pushpanjali & Vidyarambham",
      desc: "Students aur bachhon ke liye vishesh prarthna",
    },
    {
      time: "12:00 PM",
      title: "Parsad Vitaran",
      desc: "Sabhi bhakton ke liye Khichdi aur Boondi prasad",
    },
    {
      time: "06:00 PM",
      title: "Sandhya Aarti & Cultural Program",
      desc: "Bachhon ka dance, singing aur quiz competition",
    },
    {
      time: "13 Feb, 02:00 PM",
      title: "Shobha Yatra & Visarjan",
      desc: "Disc Jockey ke saath Maa Saraswati ki vidai",
    },
  ];

  const teamMembers = [
    {
      name: "Banti Kumar",
      role: "Adhyaksh (President)",
      phone: "+91 7700066657",
    },
    { name: "Sajan Kumar" },
    { name: "Deepak kumar" },
    { name: "Chhotu Kumar" },
    { name: "Siva kumar" },
    { name: "Diawana Kumar" },
    { name: "Parsahnt kumar" },
    { name: "Prince Kumar" },
  ];

  // Donation Form State
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Email Submission
  const handleDonationSubmit = async (e) => {
    e.preventDefault();

    if (!donorName.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid name and amount.");
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          donor_name: donorName,
          amount: amount,
          to_email: "pribhaytech@gmail.com",
        },
        {
          publicKey: "YOUR_PUBLIC_KEY",
        }
      );

      setSubmitted(true);
      setShowDonationForm(false);
      setDonorName("");
      setAmount("");
    } catch (error) {
      console.error("Email sending error:", error);
      alert("Email send nahi hua. Please dobara try karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full max-w-5xl mx-auto px-3 sm:px-4 md:px-6 py-5 sm:py-8 space-y-7 sm:space-y-10 overflow-x-clip">

      {/* 1. Pandal Details */}
      <section
        id="pandal"
        className="w-full min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 md:p-8 border-t-4 border-amber-500 scroll-mt-24"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-amber-800 flex flex-wrap items-center gap-2 mb-5">
          <MapPin className="text-amber-600 shrink-0" size={23} />
          <span>Pandal Details & Location</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">

          <div className="space-y-4 min-w-0 text-sm sm:text-base">

            <p className="break-words">
              <strong className="text-gray-900">Theme:</strong>{" "}
              Traditional Mithila & Shantiniketan Art Pandal
            </p>

            <p>
              <strong className="text-gray-900">Date:</strong>{" "}
              11 February – 13 February 2027
            </p>

            <p className="break-words">
              <strong className="text-gray-900">Address:</strong>{" "}
              Prachin Shiv Mandir Laugain - 813108
            </p>

            <p className="break-words">
              <strong className="text-gray-900">
                Special Attraction:
              </strong>{" "}
              12-feet Eco-friendly Maa Saraswati Murti & Live Classical Music
            </p>

          </div>

          {/* Google Maps */}
          <div className="w-full min-w-0 bg-amber-100 rounded-xl p-5 flex flex-col justify-center items-center text-center border border-amber-200">

            <MapPin size={36} className="text-amber-600 mb-2" />

            <p className="font-semibold text-amber-900 text-base sm:text-lg">
              Google Maps Location
            </p>

            <p className="text-sm text-amber-700 my-3">
              Aasani se pandal tak pahunchne ke liye map dekhein
            </p>

            <a
              href="https://maps.app.goo.gl/nxayCsogXjbV3ZzKA"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 active:scale-95 text-white px-5 py-3 rounded-lg text-sm font-semibold transition"
            >
              Open in Google Maps
            </a>

          </div>
        </div>
      </section>

      {/* 2. Program Schedule */}
      <section
        id="program"
        className="w-full min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 md:p-8 border-t-4 border-orange-500 scroll-mt-24"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-amber-800 flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
          <Calendar className="text-orange-600 shrink-0" size={23} />
          <span>Pura Program List (Schedule)</span>
        </h2>

        <div className="space-y-3 sm:space-y-4">

          {programs.map((item, index) => (
            <div
              key={index}
              className="w-full min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 sm:p-5 rounded-xl bg-amber-50/70 border border-amber-200 hover:bg-amber-100/70 transition"
            >
              <div className="min-w-0">

                <span className="inline-block bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                  {item.time}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mt-1 break-words">
                  {item.desc}
                </p>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* 3. Donation / QR Image */}
      <section
        id="chanda"
        className="w-full min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 md:p-8 border-t-4 border-green-600 scroll-mt-24"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-amber-800 flex flex-wrap items-center gap-2 mb-3">
          <Heart className="text-red-500 shrink-0" size={23} />
          <span>Online Chanda / Sahyog</span>
        </h2>

        <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">
          QR Code scan karke payment karein. Payment complete hone ke baad
          Payment Done button par click karein.
        </p>

        <div className="w-full max-w-md mx-auto min-w-0">

          {/* QR Image Card */}
          <div className="w-full min-w-0 bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 flex flex-col items-center text-center">

            <div className="bg-white p-3 sm:p-4 rounded-xl shadow-sm border mb-4 w-full max-w-[230px] flex items-center justify-center">

              <img
                src="/images/125518.png"
                alt="UPI Payment QR Code"
                className="w-full max-w-[190px] h-auto object-contain block"
                onError={(e) => {
                  e.currentTarget.alt = "QR image not found. Check image path.";
                }}
              />

            </div>

            <p className="font-bold text-gray-900 text-base sm:text-lg break-words max-w-full">
              {committeeName}
            </p>

            <p className="max-w-full break-all text-xs sm:text-sm text-gray-600 bg-gray-200 px-3 py-2 rounded-md mt-2 font-mono">
              7479572862@ybl: {upiId}
            </p>

            <p className="text-xs sm:text-sm text-green-700 mt-3 font-medium">
              GPay, PhonePe, Paytm, BHIM supported
            </p>

            {!showDonationForm && !submitted && (
              <button
                type="button"
                onClick={() => setShowDonationForm(true)}
                className="w-full mt-6 bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold py-3 rounded-lg shadow transition"
              >
                Payment Done
              </button>
            )}

          </div>

          {/* Donation Form */}
          {showDonationForm && !submitted && (
            <form
              onSubmit={handleDonationSubmit}
              className="w-full min-w-0 mt-5 space-y-4 bg-amber-50/50 p-4 sm:p-6 rounded-xl border border-amber-200"
            >

              <h3 className="font-bold text-lg text-gray-900">
                Payment Details
              </h3>

              {/* Name */}
              <div className="w-full min-w-0">

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Full Name *
                </label>

                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Enter your name"
                  className="block w-full min-w-0 box-border px-4 py-3 rounded-lg border border-gray-300 bg-white text-base focus:ring-2 focus:ring-green-500 outline-none"
                />

              </div>

              {/* Amount */}
              <div className="w-full min-w-0">

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Amount (₹) *
                </label>

                <input
                  type="number"
                  required
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="block w-full min-w-0 box-border px-4 py-3 rounded-lg border border-gray-300 bg-white text-base focus:ring-2 focus:ring-green-500 outline-none"
                />

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-12 bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-50 text-white font-bold py-3 rounded-lg shadow transition"
              >
                {loading ? "Submitting..." : "Submit Details"}
              </button>

              <button
                type="button"
                onClick={() => setShowDonationForm(false)}
                className="w-full min-h-10 text-gray-600 hover:text-red-600 text-sm font-semibold py-2"
              >
                Cancel
              </button>

            </form>
          )}

          {/* Success Message */}
          {submitted && (
            <div className="w-full mt-5 bg-green-100 border border-green-300 text-green-800 p-5 rounded-xl text-center">

              <h3 className="font-bold text-xl mb-2">
                Thank You! 🙏
              </h3>

              <p className="text-sm leading-relaxed">
                Aapki details successfully submit ho gayi hain.
                Dhanyawad!
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-semibold underline"
              >
                Done
              </button>

            </div>
          )}

        </div>
      </section>

      {/* 4. Team Members */}
      <section
        id="team"
        className="w-full min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 md:p-8 border-t-4 border-amber-600 scroll-mt-24"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-amber-800 flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
          <Users className="text-amber-600 shrink-0" size={23} />
          <span>Organizing Committee (Team Details)</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">

          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="min-w-0 p-3 sm:p-4 rounded-xl bg-amber-50 border border-amber-200 text-center flex flex-col items-center justify-center"
            >

              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500 text-white font-bold text-lg sm:text-xl rounded-full flex items-center justify-center mb-3 shrink-0">
                {member.name.charAt(0)}
              </div>

              <h3 className="font-bold text-gray-900 text-sm sm:text-base break-words">
                {member.name}
              </h3>

              <p className="text-[10px] sm:text-xs text-amber-700 font-semibold mt-1 mb-2 break-words">
                {member.role || ""}
              </p>

              {member.phone && (
                <a
                  href={`tel:${member.phone}`}
                  className="inline-flex flex-wrap justify-center items-center gap-1 text-[10px] sm:text-xs text-gray-600 hover:text-amber-700 break-all"
                >
                  <Phone size={12} className="shrink-0" />
                  {member.phone}
                </a>
              )}

            </div>
          ))}

        </div>
      </section>

    </main>
  );
}
