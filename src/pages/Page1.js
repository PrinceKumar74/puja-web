import React, { useEffect, useRef, useState } from "react";
import {
  MapPin,
  CalendarDays,
  Users,
  Heart,
  Phone,
  Music2,
  Volume2,
  VolumeX,
  Sparkles,
  Clock3,
  Flower2,
  ArrowUpRight,
  IndianRupee,
  Crown,
  CheckCircle2,
} from "lucide-react";

export default function Page1({ upiId, committeeName }) {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [donations, setDonations] = useState([]);
  const [notice, setNotice] = useState("");

  const programs = [
    {
      date: "11 FEB",
      time: "08:30 AM",
      title: "Murti Pran Pratishtha",
      desc: "Vedic mantron ke saath puja ki shubh shuruaat.",
      icon: Flower2,
    },
    {
      date: "11 FEB",
      time: "10:30 AM",
      title: "Pushpanjali & Vidyarambham",
      desc: "Students aur bachhon ke liye vishesh prarthna.",
      icon: Sparkles,
    },
    {
      date: "11 FEB",
      time: "12:00 PM",
      title: "Prasad Vitaran",
      desc: "Sabhi bhakton ke liye Khichdi aur Boondi prasad.",
      icon: Heart,
    },
    {
      date: "11 FEB",
      time: "06:00 PM",
      title: "Sandhya Aarti & Cultural Program",
      desc: "Bachhon ka dance, singing aur quiz competition.",
      icon: Music2,
    },
    {
      date: "13 FEB",
      time: "02:00 PM",
      title: "Shobha Yatra & Visarjan",
      desc: "Disc Jockey ke saath Maa Saraswati ki vidai.",
      icon: Flower2,
    },
  ];

  const teamMembers = [
    {
      name: "Banti Kumar",
      role: "Adhyaksh (President)",
      phone: "+91 7700066657",
    },
    { name: "Sajan Kumar", role: "Committee Member" },
    { name: "Deepak kumar", role: "Committee Member" },
    { name: "Chhotu Kumar", role: "Committee Member" },
    { name: "Siva kumar", role: "Committee Member" },
    { name: "Diawana Kumar", role: "Committee Member" },
    { name: "Parsahnt kumar", role: "Committee Member" },
    { name: "Prince Kumar", role: "Committee Member" },
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    tryPlay();
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleDonationSubmit = (e) => {
    e.preventDefault();

    if (!donorName.trim() || !amount || Number(amount) <= 0) {
      setNotice("Please enter a valid name and amount.");
      return;
    }

    const newDonation = {
      id: Date.now(),
      name: donorName.trim(),
      amount: Number(amount),
    };

    setDonations((prev) => [newDonation, ...prev]);
    setDonorName("");
    setAmount("");
    setShowDonationForm(false);
    setNotice("Thank you! Aapka sahyog list mein add ho gaya hai.");
  };

  return (
    <main className="relative w-full overflow-hidden bg-[#fffaf0] text-[#49251f]">
      <audio
        ref={audioRef}
        src="/audio/saraswati.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <style>{`
        @keyframes floatPetal {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(12deg); }
        }
        @keyframes softGlow {
          0%, 100% { box-shadow: 0 0 15px rgba(212, 160, 70, .12); }
          50% { box-shadow: 0 0 30px rgba(212, 160, 70, .28); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .petal-float { animation: floatPetal 4s ease-in-out infinite; }
        .soft-glow { animation: softGlow 3s ease-in-out infinite; }
        .slide-in { animation: slideIn .55s ease both; }
        .gold-border {
          border: 1px solid rgba(183, 133, 52, .35);
        }
        .royal-pattern {
          background-image:
            radial-gradient(rgba(181, 131, 52, .12) 1px, transparent 1px);
          background-size: 18px 18px;
        }
      `}</style>

      {/* Music Button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#6f252b] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-[#8c3038]"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {/* <span>{isPlaying ? "Music On" : "Play Music"}</span> */}
      </button>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff3d8] via-[#fffaf0] to-[#f5dfb8] px-4 pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="absolute inset-0 royal-pattern opacity-60" />

        <div className="pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-[#e9b75e]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[#9b3c40]/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          <div className="petal-float mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#c69b52]/50 bg-white/70 text-[#9a3338] shadow-lg">
            <Flower2 size={42} strokeWidth={1.4} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#a36e27] sm:text-sm">
            ॥ या देवी सर्वभूतेषु विद्यारूपेण संस्थिता ॥
          </p>

          <div className="mx-auto mb-5 flex max-w-xs items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#c99b4c]" />
            <Sparkles size={17} className="text-[#b78235]" />
            <span className="h-px flex-1 bg-[#c99b4c]" />
          </div>

          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#8e3536] sm:text-base">
            WELCOME TO
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight text-[#70272c] sm:text-6xl md:text-7xl">
            श्री सरस्वती पूजा
            <span className="mt-2 block text-[#a8752e]">
              महोत्सव 2027
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#76554a] sm:text-lg">
            Maa Saraswati ke aashirwad, gyaan, kala aur sanskriti ka
            ek pavitra utsav. Aap sabhi ka hardik swagat hai.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#pandal"
              className="rounded-full bg-[#762b31] px-7 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#91383e]"
            >
              Explore Pandal
              <ArrowUpRight className="ml-2 inline" size={16} />
            </a>

            <a
              href="#chanda"
              className="rounded-full border border-[#a8752e] bg-white/70 px-7 py-3 text-sm font-bold text-[#762b31] transition hover:-translate-y-1 hover:bg-[#fff2d7]"
            >
              Support Us
              <Heart className="ml-2 inline" size={16} />
            </a>
          </div>

          <div className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#d8b875]/50 bg-white/60 p-4">
              <CalendarDays className="mx-auto mb-2 text-[#9b6b2d]" size={23} />
              <p className="text-xs text-[#896d55]">Festival Dates</p>
              <p className="mt-1 text-sm font-bold text-[#762b31]">
                11–13 Feb 2027
              </p>
            </div>

            <div className="rounded-2xl border border-[#d8b875]/50 bg-white/60 p-4">
              <MapPin className="mx-auto mb-2 text-[#9b6b2d]" size={23} />
              <p className="text-xs text-[#896d55]">Location</p>
              <p className="mt-1 text-sm font-bold text-[#762b31]">
                Laugain
              </p>
            </div>

            <div className="col-span-2 rounded-2xl border border-[#d8b875]/50 bg-white/60 p-4 sm:col-span-1">
              <Sparkles className="mx-auto mb-2 text-[#9b6b2d]" size={23} />
              <p className="text-xs text-[#896d55]">Special Theme</p>
              <p className="mt-1 text-sm font-bold text-[#762b31]">
                Mithila Art
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-[#9b3d3b] via-[#d8a84d] to-[#9b3d3b]" />
      </section>

      {/* Welcome Strip */}
      <section className="bg-[#70272c] px-4 py-5 text-center text-[#fff2d8]">
        <p className="text-xs font-semibold tracking-[0.22em] sm:text-sm">
          ज्ञान • संगीत • कला • संस्कृति • भक्ति
        </p>
      </section>

      {/* Pandal Details */}
      <section id="pandal" className="scroll-mt-24 px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a8752e]">
              Discover Our Celebration
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#70272c] sm:text-4xl">
              Pandal Details & Location
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#c39445]" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="gold-border rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-[#fff1d7] p-3 text-[#8e3536]">
                  <Crown size={27} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#a8752e]">
                    Festival Highlights
                  </p>
                  <h3 className="text-xl font-bold text-[#70272c]">
                    Our Celebration
                  </h3>
                </div>
              </div>

              <div className="space-y-5">
                {[
                  ["Theme", "Traditional Mithila & Shantiniketan Art Pandal"],
                  ["Date", "11 February – 13 February 2027"],
                  ["Address", "Prachin Shiv Mandir Laugain - 813108"],
                  [
                    "Special Attraction",
                    "12-feet Eco-friendly Maa Saraswati Murti & Live Classical Music",
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="border-b border-[#f0e4d0] pb-4 last:border-0">
                    <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#a8752e]">
                      {label}
                    </p>
                    <p className="text-sm font-medium leading-6 text-[#5d4038] sm:text-base">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#7a2b32] to-[#4b2028] p-8 text-center text-white shadow-xl">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
              <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-white/10" />

              <div className="relative mb-5 rounded-full border border-[#e1bd75]/60 bg-white/10 p-5">
                <MapPin size={38} className="text-[#f0ce8a]" />
              </div>

              <p className="relative text-xs font-bold uppercase tracking-[0.25em] text-[#f0ce8a]">
                Find Your Way
              </p>
              <h3 className="relative mt-3 font-serif text-2xl font-bold">
                Visit Our Pandal
              </h3>
              <p className="relative mt-3 max-w-xs text-sm leading-6 text-white/75">
                Aasani se pandal tak pahunchne ke liye Google Maps par
                location dekhein.
              </p>

              <a
                href="https://maps.app.goo.gl/nxayCsogXjbV3ZzKA"
                target="_blank"
                rel="noreferrer"
                className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-[#e5bd70] px-6 py-3 text-sm font-bold text-[#552329] transition hover:-translate-y-1 hover:bg-[#f3d394]"
              >
                Open Google Maps
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Program Schedule */}
      <section
        id="program"
        className="scroll-mt-24 bg-[#f8edda] px-4 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a8752e]">
              Join Every Moment
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#70272c] sm:text-4xl">
              Festival Program
            </h2>
            <p className="mt-3 text-sm text-[#806558]">
              Teen din ke pavitra utsav ka poora schedule.
            </p>
          </div>

          <div className="relative space-y-5">
            <div className="absolute bottom-8 left-6 top-8 hidden w-px bg-[#cda65e] sm:block" />

            {programs.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="slide-in relative grid gap-4 rounded-2xl border border-[#e5d2ad] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:grid-cols-[90px_1fr] sm:items-center sm:gap-6 sm:p-6"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 sm:flex-col sm:gap-2">
                    <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-[#f8edda] bg-[#782d34] text-[#f6d99f]">
                      <Icon size={21} />
                    </div>
                    <span className="text-xs font-bold tracking-wider text-[#a8752e]">
                      {item.date}
                    </span>
                  </div>

                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#fff2d9] px-3 py-1 text-xs font-bold text-[#8e3536]">
                      <Clock3 size={13} />
                      {item.time}
                    </div>
                    <h3 className="text-lg font-bold text-[#70272c]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#806558]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="chanda" className="scroll-mt-24 px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-9 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a8752e]">
              Be a Part of Our Celebration
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#70272c] sm:text-4xl">
              Online Chanda / Sahyog
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#806558]">
              Aapka chhota sa sahyog bhi is pavitra utsav ko aur
              khaas banata hai. QR Code scan karke sahyog karein.
            </p>
          </div>

          <div className="soft-glow mx-auto grid max-w-4xl overflow-hidden rounded-[28px] border border-[#d8b875] bg-white shadow-xl md:grid-cols-2">
            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#742a31] to-[#4b2028] p-7 text-center text-white sm:p-10">
              <div className="mb-5 rounded-full border border-[#e6c47d]/50 bg-white/10 p-4">
                <Heart size={32} className="text-[#f2d18d]" />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#edcf91]">
                Your Contribution Matters
              </p>
              <h3 className="mt-3 font-serif text-3xl font-bold">
                Support the Puja
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-white/75">
                Maa Saraswati ke is pavitra utsav mein apna yogdan
                dein aur punya ke bhagidar banein.
              </p>

              <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-[#f3d99f]">
                <Sparkles size={17} />
                Thank You for Your Support
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="mx-auto flex w-full max-w-xs flex-col items-center text-center">
                <div className="mb-4 rounded-2xl border border-[#eadfc9] bg-white p-3 shadow-sm">
                  <img
                    src="/images/125518.png"
                    alt="UPI Payment QR Code"
                    className="block h-auto w-[190px] object-contain"
                    onError={(e) => {
                      e.currentTarget.alt = "QR image not found. Check public/images/125518.png";
                    }}
                  />
                </div>

                <h3 className="text-lg font-bold text-[#70272c]">
                  {committeeName || "Saraswati Puja Committee"}
                </h3>

                <p className="mt-2 max-w-full break-all rounded-lg bg-[#fff5e4] px-4 py-2 font-mono text-xs text-[#79543c]">
                  {upiId || "7479572862@ybl"}
                </p>

                <p className="mt-3 text-xs font-medium text-[#6b8a55]">
                  GPay • PhonePe • Paytm • BHIM
                </p>

                {!showDonationForm && (
                  <button
                    onClick={() => {
                      setNotice("");
                      setShowDonationForm(true);
                    }}
                    className="mt-6 w-full rounded-xl bg-[#762b31] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#91383e] active:scale-95"
                  >
                    <Heart className="mr-2 inline" size={17} />
                    Payment Done
                  </button>
                )}
              </div>

              {showDonationForm && (
                <form
                  onSubmit={handleDonationSubmit}
                  className="slide-in mt-6 space-y-4 rounded-2xl border border-[#ead9b9] bg-[#fffaf0] p-5"
                >
                  <h3 className="font-bold text-[#70272c]">
                    Enter Your Details
                  </h3>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#76554a]">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#e3d2b5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#a8752e] focus:ring-2 focus:ring-[#e5c98f]/40"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#76554a]">
                      Donation Amount (₹)
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full rounded-xl border border-[#e3d2b5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#a8752e] focus:ring-2 focus:ring-[#e5c98f]/40"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#762b31] py-3 font-bold text-white transition hover:bg-[#91383e]"
                  >
                    Submit Details
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowDonationForm(false)}
                    className="w-full py-2 text-sm font-semibold text-[#8c6c5c] hover:text-[#762b31]"
                  >
                    Cancel
                  </button>
                </form>
              )}

              {notice && (
                <p className="mt-4 rounded-xl bg-[#fff3d8] p-3 text-center text-xs font-semibold text-[#76502c]">
                  {notice}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Donor List */}
      <section className="bg-[#f8edda] px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a8752e]">
              With Gratitude
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#70272c]">
              Our Supporters
            </h2>
            <p className="mt-2 text-sm text-[#806558]">
              Sabhi sahyogkartao ka hardik dhanyawad.
            </p>
          </div>

          {donations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d8b875] bg-white/70 p-8 text-center">
              <Heart className="mx-auto mb-3 text-[#b78235]" size={30} />
              <p className="font-semibold text-[#70272c]">
                Be the first supporter!
              </p>
              <p className="mt-1 text-sm text-[#806558]">
                Aapka naam yahan dikhai dega.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {donations.map((donor, index) => (
                <div
                  key={donor.id}
                  className="slide-in flex items-center justify-between gap-3 rounded-2xl border border-[#e5d2ad] bg-white p-4 shadow-sm"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#782d34] font-serif text-lg font-bold text-[#f6d99f]">
                      {donor.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-bold text-[#70272c]">
                        {donor.name}
                      </p>
                      <p className="text-xs text-[#96775c]">
                        Thank you for your support
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center font-bold text-[#8a642c]">
                    <IndianRupee size={15} />
                    {donor.amount}
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="mt-5 text-center text-xs text-[#927b66]">
            Supporter details are entered by visitors and are not independently
            verified as payment records.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="scroll-mt-24 px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a8752e]">
              The People Behind the Celebration
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#70272c] sm:text-4xl">
              Organizing Committee
            </h2>
            <p className="mt-3 text-sm text-[#806558]">
              Hamari puja ko safal banane wali samarpit team.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className="slide-in gold-border group rounded-2xl bg-white p-4 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-6"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d9b66f] bg-gradient-to-br from-[#7a2b32] to-[#4b2028] font-serif text-2xl font-bold text-[#f5dca7] shadow-md transition group-hover:rotate-6">
                  {member.name.charAt(0).toUpperCase()}
                </div>

                <h3 className="break-words text-sm font-bold text-[#70272c] sm:text-base">
                  {member.name}
                </h3>

                <p className="mt-2 min-h-8 text-[10px] font-semibold leading-4 text-[#a8752e] sm:text-xs">
                  {member.role}
                </p>

                {member.phone && (
                  <a
                    href={`tel:${member.phone}`}
                    className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-[#76554a] transition hover:text-[#9b333a] sm:text-xs"
                  >
                    <Phone size={12} />
                    Call
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-[#4b2028] px-4 py-12 text-center text-white">
        <div className="absolute inset-0 royal-pattern opacity-10" />

        <div className="relative mx-auto max-w-3xl">
          <Flower2 className="mx-auto mb-4 text-[#e9c47c]" size={35} />

          <h2 className="font-serif text-2xl font-bold text-[#f5dca7] sm:text-3xl">
            जय माँ सरस्वती
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/70">
            Aap sabhi ko Saraswati Puja 2027 ki hardik shubhkamnayein.
            Maa Saraswati aap sabhi ko gyaan aur safalta pradan karein.
          </p>

          <div className="mx-auto my-6 h-px max-w-xs bg-[#d5ad65]/50" />

          <p className="text-xs text-white/50">
            © 2027 Saraswati Puja Committee. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}