import { useState, useRef } from 'react'
import { 
  FiShare2, 
  FiBookmark, 
  FiVolumeX,
  FiVolume2,
  FiPlay,
  FiPause
} from 'react-icons/fi'
import './App.css'

const sampleVideos = [
  {
    id: 1,
    title: "Rooftop Jazz Night",
    location: "Sky Lounge",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    poster: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=700&fit=crop",
    description: "Experience smooth jazz under the stars with craft cocktails and city views",
    cost: "$20",
    eventImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1506817321469-c55d39f297aa?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=250&h=100&fit=crop"
    ]
  },
  {
    id: 2,
    title: "Food Truck Festival",
    location: "Central Park",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    poster: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=700&fit=crop",
    description: "Over 20 food trucks featuring international cuisine from around the world",
    cost: "Free",
    eventImages: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1551782450-a2132b4ba212?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=250&h=100&fit=crop"
    ]
  },
  {
    id: 3,
    title: "Art Gallery Opening",
    location: "Modern Art Museum",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=700&fit=crop",
    description: "Contemporary art exhibition with wine reception and artist meet & greet",
    cost: "$15",
    eventImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=250&h=100&fit=crop"
    ]
  }
]

const categories = [
  "Date Night Spots",
  "Art Galleries & Culture", 
  "Boat Cruises & Island Getaways",
  "Nightlife & Clubbing",
  "Custom Events",
  "Shopping & Markets",
  "Food & Drink",
  "Movie Nights",
  "Adventure"
]

export default function App() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const videoRef = useRef(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0)

  const currentVideo = sampleVideos[currentVideoIndex]

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentVideo.title,
        text: currentVideo.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const nextVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === sampleVideos.length - 1 ? 0 : prevIndex + 1
    )
    setCurrentImageIndex(0) // Reset image index when video changes
    setIsPlaying(false)
  }

  const prevVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === 0 ? sampleVideos.length - 1 : prevIndex - 1
    )
    setCurrentImageIndex(0) // Reset image index when video changes
    setIsPlaying(false)
  }

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === currentVideo.eventImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? currentVideo.eventImages.length - 1 : prevIndex - 1
    );
  };

  const nextCategory = () => {
    setCurrentCategoryIndex((prevIndex) =>
      prevIndex === categories.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevCategory = () => {
    setCurrentCategoryIndex((prevIndex) =>
      prevIndex === 0 ? categories.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Simple Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
              <h1 className="text-xl font-semibold text-gray-900">EventSpot</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Events</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Venues</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Category Navigation Bar */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={prevCategory}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex-1 overflow-hidden mx-4">
              <div className="flex space-x-4 justify-center">
                {categories.slice(currentCategoryIndex, currentCategoryIndex + 3).map((category, index) => (
                  <button
                    key={currentCategoryIndex + index}
                    className={`px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap ${
                      index === 1 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={nextCategory}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {/* Video Player */}
          <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
            {/* Top Controls */}
            <div className="absolute top-0 left-0 right-0 z-30 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleShare}
                    className="p-2 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition-all backdrop-blur-sm"
                    title="Share"
                  >
                    <FiShare2 className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={toggleBookmark}
                    className={`p-2 rounded-full transition-all backdrop-blur-sm ${
                      isBookmarked 
                        ? 'bg-blue-500 hover:bg-blue-600' 
                        : 'bg-black bg-opacity-40 hover:bg-opacity-60'
                    }`}
                    title="Bookmark"
                  >
                    <FiBookmark className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={toggleMute}
                    className="p-2 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition-all backdrop-blur-sm"
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? (
                      <FiVolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <FiVolume2 className="w-5 h-5 text-white" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Video Element */}
            <video
              ref={videoRef}
              className="w-full aspect-[9/16] object-cover"
              poster={currentVideo.poster}
              muted={isMuted}
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={nextVideo}
            >
              <source src={currentVideo.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Bottom Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black via-opacity-80 to-transparent">
              <div className="text-white">
                {/* Basic Event Information */}
                <div className="mb-4">
                  <div className="font-bold text-base">{currentVideo.title}</div>
                  <div className="text-sm text-gray-300">Event Price: {currentVideo.cost}</div>
                  <div className="text-sm text-gray-300">ID: {currentVideo.id}</div>
                </div>

                {/* Event Image Section */}
                <div className="mb-4">
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={prevImage}
                      className="p-1 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition-all backdrop-blur-sm"
                    >
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>

                    <div className="flex space-x-2">
                      {currentVideo.eventImages.map((image, index) => (
                        <div key={index} className="w-[80px] h-[32px] rounded overflow-hidden bg-gray-800">
                          <img
                            src={image}
                            alt={`${currentVideo.title} - Image ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={nextImage}
                      className="p-1 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition-all backdrop-blur-sm"
                    >
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Booking Buttons */}
                <div className="flex justify-center space-x-3">
                  <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors text-sm">
                    Book Now
                  </button>
                  <button className="px-4 py-2 bg-transparent hover:bg-white hover:bg-opacity-10 text-white font-medium rounded-lg transition-colors text-sm border border-white border-opacity-50">
                    Call to Book
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons Outside Video Player */}
          <div className="flex justify-between items-center mt-4 px-2">
            <button
              onClick={prevVideo}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextVideo}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Video Indicators */}
          <div className="mt-6 text-center">
            <div className="flex justify-center space-x-2 mb-2">
              {sampleVideos.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentVideoIndex ? 'bg-blue-500' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-500 text-sm">
              {currentVideoIndex + 1} of {sampleVideos.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}