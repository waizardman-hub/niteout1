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
  const [sortBy, setSortBy] = useState('latest')

  // Sort videos based on selected criteria
  const getSortedVideos = () => {
    const videosCopy = [...sampleVideos]
    switch (sortBy) {
      case 'oldest':
        return videosCopy.reverse()
      case 'lowToHigh':
        return videosCopy.sort((a, b) => {
          const priceA = a.cost === 'Free' ? 0 : parseInt(a.cost.replace('$', ''))
          const priceB = b.cost === 'Free' ? 0 : parseInt(b.cost.replace('$', ''))
          return priceA - priceB
        })
      case 'highToLow':
        return videosCopy.sort((a, b) => {
          const priceA = a.cost === 'Free' ? 0 : parseInt(a.cost.replace('$', ''))
          const priceB = b.cost === 'Free' ? 0 : parseInt(b.cost.replace('$', ''))
          return priceB - priceA
        })
      default: // 'latest'
        return videosCopy
    }
  }

  const sortedVideos = getSortedVideos()
  const currentVideo = sortedVideos[currentVideoIndex]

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
      prevIndex === sortedVideos.length - 1 ? 0 : prevIndex + 1
    )
    setCurrentImageIndex(0) // Reset image index when video changes
    setIsPlaying(false)
  }

  const prevVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === 0 ? sortedVideos.length - 1 : prevIndex - 1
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
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left: Logo and Title */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
              <h1 className="text-xl font-semibold text-gray-900">EventSpot</h1>
            </div>

            {/* Center: Navigation Menu */}
            <nav className="flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Events</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Venues</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">About</a>
            </nav>

            {/* Right: Sorting Dropdown */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value)
                  setCurrentVideoIndex(0)
                }}
                className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
                <option value="lowToHigh">Low to High</option>
                <option value="highToLow">High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Category Navigation Bar */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-full mx-auto px-6 py-3">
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

      {/* Main Content - One Page Layout */}
      <div className="flex-1 flex bg-white">
        {/* Left Sidebar Navigation */}
        <div className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-8">
          <div className="flex flex-col items-center space-y-6">
            <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors group">
              <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-xs text-gray-600 group-hover:text-blue-500 mt-1">Home</span>
            </button>
            
            <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors group">
              <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-xs text-gray-600 group-hover:text-blue-500 mt-1">Search</span>
            </button>
            
            <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors group">
              <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span className="text-xs text-gray-600 group-hover:text-blue-500 mt-1">Offers</span>
            </button>
            
            <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors group">
              <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-xs text-gray-600 group-hover:text-blue-500 mt-1">Favorites</span>
            </button>
            
            <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors group">
              <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <span className="text-xs text-gray-600 group-hover:text-blue-500 mt-1">Ratings</span>
            </button>
          </div>
        </div>

        {/* Center Video Player Area */}
        <div className="flex-1 flex items-center justify-center p-6 relative">
          <div className="w-full max-w-sm mx-auto">
            {/* Video Player */}
            <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl aspect-[9/16] max-h-[80vh]">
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
              className="w-full h-full object-cover"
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

          

          {/* Video Indicators */}
          <div className="mt-6 text-center">
            <div className="flex justify-center space-x-2 mb-2">
              {sortedVideos.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentVideoIndex ? 'bg-blue-500' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-500 text-sm">
              {currentVideoIndex + 1} of {sortedVideos.length}
            </p>
          </div>
          </div>
        </div>

        {/* Right Sidebar - Vertical Navigation */}
        <div className="w-20 bg-white border-l border-gray-200 flex flex-col items-center justify-center space-y-6">
          <button
            onClick={prevVideo}
            className="p-4 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors shadow-lg"
            title="Previous Event"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>

          <div className="text-center">
            <div className="text-sm font-medium text-gray-700">{currentVideoIndex + 1}</div>
            <div className="text-xs text-gray-500">of {sortedVideos.length}</div>
          </div>

          <button
            onClick={nextVideo}
            className="p-4 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors shadow-lg"
            title="Next Event"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}