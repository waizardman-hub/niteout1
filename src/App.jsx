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
    <div className="min-h-screen bg-black flex items-center justify-center">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">EventSpot</h1>
              <span className="ml-2 px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                Live
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-colors">Events</a>
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-colors">Venues</a>
              <a href="#" className="text-gray-300 hover:text-white font-medium transition-colors">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Video Player */}
      <div className="relative w-full max-w-md mx-auto">
        <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
          {/* Video Controls Top Bar */}
          <div className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/60 to-transparent p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleShare}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm"
                  title="Share"
                >
                  <FiShare2 className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={toggleBookmark}
                  className={`p-2 rounded-full transition-colors backdrop-blur-sm ${
                    isBookmarked 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                  title="Bookmark"
                >
                  <FiBookmark className={`w-5 h-5 ${isBookmarked ? 'text-white fill-current' : 'text-white'}`} />
                </button>
                <button
                  onClick={toggleMute}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm"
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

          {/* Play/Pause Overlay */}
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-pointer"
            onClick={togglePlay}
          >
            {!isPlaying && (
              <div className="p-4 bg-black/40 rounded-full backdrop-blur-sm">
                <FiPlay className="w-12 h-12 text-white ml-1" />
              </div>
            )}
          </div>

          {/* Video Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <div className="text-white">
              <h3 className="text-xl font-bold mb-2">{currentVideo.title}</h3>
              <p className="text-gray-300 mb-2 flex items-center">
                <span className="mr-2">📍</span>
                {currentVideo.location}
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                {currentVideo.description}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevVideo}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/40 rounded-full hover:bg-black/60 transition-colors backdrop-blur-sm"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextVideo}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/40 rounded-full hover:bg-black/60 transition-colors backdrop-blur-sm"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Video Counter */}
        <div className="mt-4 text-center">
          <div className="flex justify-center space-x-2">
            {sampleVideos.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentVideoIndex ? 'bg-blue-500' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
          <p className="text-gray-400 text-sm mt-2">
            {currentVideoIndex + 1} of {sampleVideos.length}
          </p>
        </div>
      </div>
    </div>
  )
}