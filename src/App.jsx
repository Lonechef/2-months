import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Quote, MapPin, Calendar, Music, Volume2, VolumeX } from 'lucide-react';

export default function AnniversaryWebsite() {
  const [activeTab, setActiveTab] = useState('home');
  const [hearts, setHearts] = useState([]);
  const [showContent, setShowContent] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100,
        duration: 3 + Math.random() * 2
      };
      setHearts(prev => [...prev, newHeart]);
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 5000);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  const memories = [
    {
      date: "Day 1",
      title: "10 Downing Street - Where It All Began",
      description: "Our first meeting at 10 Downing Street. Who knew that day would be the start of something so beautiful? The moment I saw you, something just felt right.",
      icon: "🏛️",
      color: "from-pink-400 to-rose-500"
    },
    {
      date: "The Movie Date",
      title: "Thamma at the Theatre",
      description: "Our first movie date watching Thamma. Sitting next to you in that dark theatre, sharing popcorn, stealing glances - it was magical. Every moment felt like a scene from a perfect romance.",
      icon: "🎬",
      color: "from-purple-400 to-pink-500"
    },
    {
      date: "The Brown Polo Day",
      title: "First Time at Your College",
      description: "The day I wore that brown polo to visit your college. Thank God I chose that t-shirt! You later told me it caught your attention. Sometimes the universe just knows what we need to wear, right? 😄",
      icon: "👕",
      color: "from-blue-400 to-purple-500"
    },
    {
      date: "THE BEST DAY ⭐",
      title: "Saturday in the Blue Kurti",
      description: "This was THE day! You in that blue kurti - absolutely breathtaking. The bowling alley, the game zone, competing and laughing together - that day made us so much closer. Every game we played brought us closer, every laugh made my heart skip a beat. This is when I knew we were something special.",
      icon: "🎳",
      color: "from-cyan-400 to-blue-500"
    },
    {
      date: "Comedy of Errors",
      title: "Our First Hotel Adventure",
      description: "Our first time at a hotel - what a comedy of errors that was! 😂 From fumbling with room keys to awkward moments, everything that could go wrong did go wrong, but it was perfect because we were together. We laughed so much that day. These imperfect moments are what make our story uniquely ours.",
      icon: "🏨",
      color: "from-rose-400 to-pink-500"
    }
  ];

  const poems = [
    {
      title: "Two Months of Forever",
      lines: [
        "In just two months, you've painted my world in hues unknown,",
        "Every moment with you feels like a poem yet to be sown.",
        "Your laughter is the melody my heart has learned to sing,",
        "In your eyes, I've found the warmth that only true love can bring.",
        "",
        "Two months may seem fleeting to the world passing by,",
        "But with you, every second is eternity, you and I.",
        "You're the verse I never knew my soul was waiting for,",
        "With you, my love, I've found what I've been searching for."
      ]
    },
    {
      title: "Literary Love",
      lines: [
        "You read the world in verses, in metaphors and rhyme,",
        "While I've been reading only you, time after precious time.",
        "Your love for words has taught me how to speak what's in my heart,",
        "You're every chapter of my life, my favorite work of art.",
        "",
        "Like pages bound together in a book we'll never close,",
        "Our story's just beginning, and with you, my love just grows.",
        "You're poetry in motion, every stanza, every line,",
        "Forever grateful that you chose this heart of mine."
      ]
    }
  ];

  const shayaris = [
    {
      title: "Do Mahine Ka Safar",
      lines: [
        "Do mahine ho gaye hain, par lagta hai jaise kal ki baat ho,",
        "Tumhare saath har pal, ek naya ehsaas ki saugaat ho.",
        "Tumhari muskurahat mein hai woh jadoo jo dil ko chhu jaaye,",
        "Tumhare bina ab toh zindagi adhoori si lag jaaye.",
        "",
        "Literature ki duniya mein rehti ho tum,",
        "Par meri zindagi ki sabse khoobsurat kavita ho tum.",
        "Har shabd, har line mein sirf tumhara naam hai,",
        "Kyunki meri mohabbat ka sirf ek hi makaam hai."
      ]
    },
    {
      title: "Ishq Wala Love",
      lines: [
        "Kitaabon mein dhoondhti ho tum pyaar ki kahaani,",
        "Par asli ishq toh hai humari, yeh hai apni zindagi ki rawaani.",
        "Tumhare har lafz mein hai gehraai jo dil ko chhoo le,",
        "Meri duniya ho tum, har khushi ka raasta tumse hoke guzre.",
        "",
        "Do mahine chhote lagte hain, par yaadein hai beshumar,",
        "Tumhare saath bitaaya har lamha hai anmol, hai pyaar ka iqraar.",
        "Hindi literature ki student ho, par English mein kahoon yeh baat,",
        "You're my forever, my always, my every single thought."
      ]
    },
    {
      title: "Tum Ho Meri Shayari",
      lines: [
        "Shayari likhne waale sau mile mujhe yahan,",
        "Par tumse khoobsurat koi lafz nahi jahaan.",
        "Hindi ke alfaazon mein rehti ho tum saari raat,",
        "Par meri zindagi ki sabse pyaari ho baat.",
        "",
        "Two months down, forever more to go,",
        "With you beside me, jahan bhi ho.",
        "Tumhare ishq mein main kho gaya hoon completely,",
        "You're my poem, my prose, my everything sweetly."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
      {/* Background Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
        title={isMusicPlaying ? "Pause Music" : "Play Music"}
      >
        {isMusicPlaying ? (
          <Volume2 className="w-6 h-6 text-pink-500" />
        ) : (
          <VolumeX className="w-6 h-6 text-gray-500" />
        )}
      </button>

      {isMusicPlaying && (
        <iframe
          src="https://www.youtube.com/embed/JGwWNGJdvx8?autoplay=1&loop=1&playlist=JGwWNGJdvx8"
          allow="autoplay"
          className="hidden"
        />
      )}

      {/* Floating Hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-pink-400 opacity-60 pointer-events-none animate-float"
          style={{
            left: `${heart.left}%`,
            bottom: '-20px',
            animation: `floatUp ${heart.duration}s ease-in forwards`
          }}
        >
          <Heart className="w-6 h-6 fill-current" />
        </div>
      ))}

      <style jsx>{`
        @keyframes floatUp {
          to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-float {
          animation: floatUp 4s ease-in forwards;
        }
      `}</style>

      {/* Header */}
      <div className="relative z-10 pt-8 sm:pt-12 pb-6 sm:pb-8 px-4">
        <div className={`text-center transform transition-all duration-1000 ${showContent ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 sm:w-8 h-6 sm:h-8 text-pink-500 animate-pulse" />
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              2 Months
            </h1>
            <Sparkles className="w-6 sm:w-8 h-6 sm:h-8 text-pink-500 animate-pulse" />
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 font-light mb-2">
            Of Love, Laughter & Literature
          </p>
          <p className="text-base sm:text-lg text-gray-600 italic px-4">
            For the girl who reads hearts like poetry
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 px-4 mb-8">
        <button
          onClick={() => setActiveTab('home')}
          className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
            activeTab === 'home'
              ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Heart className="w-4 h-4 sm:w-5 sm:h-5 inline-block mr-1 sm:mr-2" />
          Home
        </button>
        <button
          onClick={() => setActiveTab('memories')}
          className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
            activeTab === 'memories'
              ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 inline-block mr-1 sm:mr-2" />
          Our Story
        </button>
        <button
          onClick={() => setActiveTab('poems')}
          className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
            activeTab === 'poems'
              ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Quote className="w-4 h-4 sm:w-5 sm:h-5 inline-block mr-1 sm:mr-2" />
          Poems
        </button>
        <button
          onClick={() => setActiveTab('shayari')}
          className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
            activeTab === 'shayari'
              ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 inline-block mr-1 sm:mr-2" />
          Shayari
        </button>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 border border-pink-100">
              <div className="text-center mb-8">
                <Heart className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-pink-500 fill-current animate-pulse" />
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                  Happy 2 Month Anniversary! 💕
                </h2>
              </div>
              
              <div className="space-y-6 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="text-center text-xl sm:text-2xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text mb-4">
                  💕 Sami & Aashi - Two Hearts, One Soul 💕
                </p>
                <p>
                  To my beautiful Aashi, who finds magic in every word and poetry in every moment...
                </p>
                <p>
                  Two months. Just 60 days on paper, but it feels like I've known you forever. Like you've always been a part of my life, a part of my soul. Time becomes meaningless when every moment with you feels eternal.
                </p>
                <p>
                  From that first meeting at 10 Downing Street to all our crazy adventures - the movies, the college visits, that unforgettable Saturday at the bowling alley, and yes, even our hilarious hotel comedy of errors - every single moment has been etched in my heart.
                </p>
                <p>
                  You've shown me that love itself is literature - written not on pages, but on our hearts. 
                  Every conversation with you is a masterpiece, every smile a stanza, every touch a metaphor 
                  for something too beautiful for words.
                </p>
                <p className="text-lg sm:text-xl font-medium text-center text-pink-600 italic">
                  "These two months feel like a lifetime of happiness compressed into the most beautiful story ever written."
                </p>
                <p>
                  I've poured my heart into poems and shayaris for you. They might not match the classics you study, 
                  but they're written with something those texts can't contain - the infinite love I have for you. 
                  Check out our memories, relive our moments, and know that this is just the beginning.
                </p>
                <p className="text-center font-semibold text-xl sm:text-2xl text-purple-600 mt-8">
                  Here's to infinity more moments together! ♾️❤️
                  <br />
                  <span className="text-lg sm:text-xl text-pink-500 mt-2 block">
                    Forever yours, Sami 💌
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'memories' && (
          <div className="space-y-6 sm:space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Our Beautiful Journey</h2>
              <p className="text-base sm:text-lg text-gray-600">Every moment, every memory, forever cherished</p>
            </div>
            
            {memories.map((memory, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 border border-purple-100 transform hover:scale-102 transition-all duration-300"
              >
                <div className="flex items-start gap-4 sm:gap-6 mb-4">
                  <div className={`text-4xl sm:text-5xl bg-gradient-to-br ${memory.color} p-3 sm:p-4 rounded-2xl shadow-lg flex-shrink-0`}>
                    {memory.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
                      <span className="text-xs sm:text-sm font-semibold text-purple-600 uppercase tracking-wide">
                        {memory.date}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                      {memory.title}
                    </h3>
                  </div>
                </div>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed pl-0 sm:pl-20">
                  {memory.description}
                </p>
              </div>
            ))}

            <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 text-white text-center">
              <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4" />
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">It's Not Just 2 Months...</h3>
              <p className="text-base sm:text-lg leading-relaxed">
                It feels like I've been spending a lifetime with you. Every laugh, every conversation, every moment - 
                they all feel like home. Two months on the calendar, but a lifetime of love in my heart. 
                Here's to all the memories we've made and the countless more waiting for us. ❤️
              </p>
            </div>
          </div>
        )}

        {activeTab === 'poems' && (
          <div className="space-y-6 sm:space-y-8">
            {poems.map((poem, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 border border-purple-100 transform hover:scale-102 transition-transform duration-300"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-purple-600 mb-6 text-center">
                  {poem.title}
                </h3>
                <div className="space-y-3 text-gray-700 text-base sm:text-lg leading-relaxed">
                  {poem.lines.map((line, lineIdx) => (
                    <p key={lineIdx} className={line === '' ? 'h-4' : 'italic'}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'shayari' && (
          <div className="space-y-6 sm:space-y-8">
            {shayaris.map((shayari, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 border border-pink-100 transform hover:scale-102 transition-transform duration-300"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-6 text-center">
                  {shayari.title}
                </h3>
                <div className="space-y-3 text-gray-700 text-base sm:text-lg leading-relaxed">
                  {shayari.lines.map((line, lineIdx) => (
                    <p key={lineIdx} className={line === '' ? 'h-4' : 'italic'}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Message */}
      <div className="text-center pb-8 px-4">
        <p className="text-gray-600 text-base sm:text-lg mb-2">
          Made with <Heart className="w-4 h-4 sm:w-5 sm:h-5 inline-block text-red-500 fill-current animate-pulse" /> by Sami for Aashi
        </p>
        <p className="text-sm text-gray-500 italic">
          Because you deserve all the love stories ever written ✨
        </p>
      </div>
    </div>
  );
}