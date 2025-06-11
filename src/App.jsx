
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
    description: "Experience smooth jazz under the stars with craft cocktails and city views"
  },
  {
    id: 2,
    title: "Food Truck Festival",
    location: "Central Park",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    poster: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=700&fit=crop",
    description: "Over 20 food trucks featuring international cuisine from around the world"
  },
  {
    id: 3,
    title: "Art Gallery Opening",
    location: "Modern Art Museum",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=700&fit=crop",
    description: "Contemporary art exhibition with wine reception and artist meet & greet"
  }
]

export default function App() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const videoRef = useRef(null)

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
    setIsPlaying(false)
  }

  const prevVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === 0 ? sampleVideos.length - 1 : prevIndex - 1
    )
    setIsPlaying(false)
  }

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

            {/* Play Button Overlay */}
            <div 
              className="absolute inset-0 flex items-center justify-center cursor-pointer"
              onClick={togglePlay}
            >
              {!isPlaying && (
                <div className="p-4 bg-black bg-opacity-50 rounded-full backdrop-blur-sm">
                  <FiPlay className="w-12 h-12 text-white ml-1" />
                </div>
              )}
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black via-opacity-80 to-transparent">
              <div className="text-white">
                <h3 className="text-lg font-semibold mb-1">{currentVideo.title}</h3>
                <p className="text-gray-300 text-sm mb-2 flex items-center">
                  <span className="mr-1">📍</span>
                  {currentVideo.location}
                </p>
                <p className="text-gray-300 text-sm leading-relaxed opacity-90 mb-4">
                  {currentVideo.description}
                </p>
                
                {/* Booking Buttons */}
                <div className="flex justify-center space-x-3">
                  <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors text-sm">
                    Book Now
                  </button>
                  <button className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-medium rounded-lg transition-colors text-sm backdrop-blur-sm border border-white border-opacity-30">
                    Call to Book
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <button
              onClick={prevVideo}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition-all backdrop-blur-sm"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextVideo}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-40 rounded-full hover:bg-opacity-60 transition-all backdrop-blur-sm"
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
