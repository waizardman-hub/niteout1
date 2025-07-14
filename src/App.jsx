import { useState, useRef } from "react";
import MuxPlayer from '@mux/mux-player-react';


import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import {
  FiShare2,
  FiBookmark,
  FiVolumeX,
  FiVolume2,
  FiPlay,
  FiPause,
} from "react-icons/fi";
import "./App.css";
import EventDetails from "./EventDetails";

const sampleVideos = [
  {
    id: 1,
    playbackId: "icWAtcMmEFSf9X1ZYpRIn8lW9a85q87W38CMj4CW0100E",
    title: "Escape Room",
    location: "Silverbird Galleria, Victoria Island",
    src: "C:\Users\Aspire5\Downloads\Escape.mp4",
    poster: "https://image.mux.com/icWAtcMmEFSf9X1ZYpRIn8lW9a85q87W38CMj4CW0100E/animated.gif?width=320&start=10&end=20",
    description: "Experience smooth jazz under the stars with craft cocktails and city views",
    budget: "Low",
    availability: "Yesterday",
    eventImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1506817321469-c55d39f297aa?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=250&h=100&fit=crop",
    ],
  },
  {
    id: 2,
    playbackId: "cqkrNbBj02eHgErt2F4vYsV21GfMDcY5GFikLWkFNr9A",
    title: "Outdoor Movie Night",
    location: "Multi Venue",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    poster: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=700&fit=crop",
    description: "Over 20 food trucks featuring international cuisine from around the world",
    budget: "Low",
    availability: "25th April, 2025",
    eventImages: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1551782450-a2132b4ba212?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=250&h=100&fit=crop",
    ],
  },
  {
    id: 3,
    playbackId: "Wl2ItchMZT7v3ZUuuwYuhuXU5bjjFwYGxT5HBhW53HI",
    title: "3D Hand Casting",
    location: "25, Ogunlana Drive, Surulere",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=700&fit=crop",
    description: "Contemporary art exhibition with wine reception and artist meet & greet",
    budget: "Low",
    availability: "Yesterday",
    eventImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=250&h=100&fit=crop",
    ],
  },
];

const categories = [
  "Hidden Gems",
  "Extreme Thrills",
  "Community",
  "Social Impact",
];

function MainApp() {
  const navigate = useNavigate();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const videoRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [sortBy, setSortBy] = useState("latest");
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Sort videos based on selected criteria
  const getSortedVideos = () => {
    const videosCopy = [...sampleVideos];
    switch (sortBy) {
      case "oldest":
        return videosCopy.reverse();
      case "lowToHigh":
        return videosCopy.sort((a, b) => {
          const priceA =
            a.cost === "Free" ? 0 : parseInt(a.cost.replace("$", ""));
          const priceB =
            b.cost === "Free" ? 0 : parseInt(b.cost.replace("$", ""));
          return priceA - priceB;
        });
      case "highToLow":
        return videosCopy.sort((a, b) => {
          const priceA =
            a.cost === "Free" ? 0 : parseInt(a.cost.replace("$", ""));
          const priceB =
            b.cost === "Free" ? 0 : parseInt(b.cost.replace("$", ""));
          return priceB - priceA;
        });
      default: // 'latest'
        return videosCopy;
    }
  };

  const sortedVideos = getSortedVideos();
  const currentVideo = sortedVideos[currentVideoIndex];

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentVideo.title,
        text: currentVideo.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const nextVideo = () => {
    setCurrentVideoIndex((prevIndex) =>
      prevIndex === sortedVideos.length - 1 ? 0 : prevIndex + 1,
    );
    setCurrentImageIndex(0); // Reset image index when video changes
    setIsPlaying(false);
  };

  const prevVideo = () => {
    setCurrentVideoIndex((prevIndex) =>
      prevIndex === 0 ? sortedVideos.length - 1 : prevIndex - 1,
    );
    setCurrentImageIndex(0); // Reset image index when video changes
    setIsPlaying(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === currentVideo.eventImages.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? currentVideo.eventImages.length - 1 : prevIndex - 1,
    );
  };

  const nextCategory = () => {
    setCurrentCategoryIndex((prevIndex) =>
      prevIndex === categories.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevCategory = () => {
    setCurrentCategoryIndex((prevIndex) =>
      prevIndex === 0 ? categories.length - 1 : prevIndex - 1,
    );
  };

  // Touch handlers for mobile swipe navigation
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > 50;
    const isDownSwipe = distance < -50;

    if (isUpSwipe) {
      nextVideo();
    }
    if (isDownSwipe) {
      prevVideo();
    }
  };

  return (
    <div className="h-dvh bg-black flex flex-col overflow-hidden">
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-black text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="font-semibold text-lg">NiteOut</span>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Category Navigation Bar - Mobile Optimized */}
      <div className="bg-black border-b border-gray-800 lg:bg-white lg:shadow-sm">
        <div className="max-w-full mx-auto px-4 lg:px-8 py-2 lg:ml-[120px]">
          <div className="flex justify-center items-center lg:justify-start">
            <div className="flex space-x-3 lg:space-x-4 px-2 lg:px-4 justify-center items-center overflow-x-auto">
              {categories
                .slice(currentCategoryIndex, currentCategoryIndex + 6)
                .map((category, index) => (
                  <button
                    key={currentCategoryIndex + index}
                    className={`rounded-full min-w-fit px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      currentCategoryIndex + index === 1
                        ? "bg-red-500 text-white"
                        : "bg-gray-800 text-gray-300 lg:bg-white lg:text-gray-800 lg:border lg:border-gray-200 hover:bg-gray-700 lg:hover:bg-gray-50"
                    }`}
                  >
                    {category}
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Mobile First Layout */}
      <div className="flex-1 flex bg-black lg:bg-white relative overflow-hidden">
        {/* Left Sidebar Navigation */}
        <div className="hidden lg:block w-full max-w-[222px] ml-auto pt-6 fixed h-screen top-0 left-[120px] z-10 border-r border-gray-200 pr-4 overflow-auto bg-white flex flex-col items-start space-y-4">
          <div className="flex flex-col space-y-4 px-2 pr-[18px]">
            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Home
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Search
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Offers
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Favorites
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Ratings
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <span className="flex-1 max-h-12 rounded-lg bg-red-500 py-3 px-2 flex items-center justify-center text-center text-lg font-semibold cursor-pointer gap-2 text-white hover:bg-red-600 transition-colors">
                Sell
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                About Niteout
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18,8h-1V6c0-2.76-2.24-5-5-5S7,3.24,7,6v2H6c-1.1,0-2,0.9-2,2v10c0,1.1,0.9,2,2,2h12c1.1,0,2-0.9,2-2V10C20,8.9,19.1,8,18,8z M12,17c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S13.1,17,12,17z M15.1,8H8.9V6c0-1.71,1.39-3.1,3.1-3.1s3.1,1.39,3.1,3.1V8z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Privacy Policy
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Terms of Use
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                FAQ
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Contact Us
              </span>
            </button>

            <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors group w-full">
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
              <span className="text-base text-gray-600 group-hover:text-blue-500">
                Blog
              </span>
            </button>
          </div>
        </div>

        {/* Center Video Player Area */}
        <div className="flex-1 flex items-center justify-center relative lg:ml-[292px] lg:mr-[120px] h-full">
          {/* Mobile Sorting Dropdown */}
          <div className="absolute top-2 right-2 z-10 lg:top-4 lg:right-4">
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentVideoIndex(0);
              }}
              className="px-3 py-1.5 bg-gray-800 text-white border border-gray-600 rounded-lg text-xs lg:text-sm font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 lg:bg-white lg:text-gray-700 lg:border-gray-300"
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="lowToHigh">Low to High</option>
              <option value="highToLow">High to Low</option>
            </select>
          </div>

          <div className="w-full h-full lg:max-w-md lg:mx-auto">
            {/* Video Player */}
            <div 
              className="relative bg-black h-full lg:rounded-3xl overflow-hidden shadow-2xl lg:aspect-[9/16] lg:max-h-[90vh]"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Top Controls - Mobile Optimized */}
              <div className="absolute top-0 left-0 right-0 z-30 p-3 lg:p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleShare}
                      className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-70 transition-all backdrop-blur-sm"
                      title="Share"
                    >
                      <FiShare2 className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                    </button>
                    <button
                      onClick={toggleBookmark}
                      className={`p-2 rounded-full transition-all backdrop-blur-sm ${
                        isBookmarked
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-black bg-opacity-50 hover:bg-opacity-70"
                      }`}
                      title="Bookmark"
                    >
                      <FiBookmark className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                    </button>
                  </div>
                  <div>
                    <button
                      onClick={toggleMute}
                      className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-70 transition-all backdrop-blur-sm"
                      title={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <FiVolumeX className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                      ) : (
                        <FiVolume2 className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Video Element */}
              <MuxPlayer
                autoPlay
                loop
                muted
                playbackId={currentVideo.playbackId}
                metadata={{
                  video_title: currentVideo.title,
                  viewer_user_id: 'user-' + currentVideo.id,
                }}
              />

              {/* Bottom Info - Mobile Optimized */}
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 pb-4 lg:pb-[18px] bg-gradient-to-t from-black via-black/90 to-transparent">
                <div className="text-white flex flex-col items-start space-y-3 lg:space-y-4">
                  {/* Basic Event Information */}
                  <div className="w-full">
                    <div className="font-bold text-lg lg:text-xl mb-2">
                      {currentVideo.title}
                    </div>
                    <div className="text-sm lg:text-base text-gray-300 mb-1">
                      {currentVideo.location}
                    </div>
                    <div className="text-xs lg:text-sm text-gray-400 mb-3">
                      Budget: {currentVideo.budget} • Available: {currentVideo.availability}
                    </div>
                    <button
                      onClick={() => navigate(`/event/${currentVideo.id}`)}
                      className="px-4 py-2 text-white text-sm font-medium rounded-lg bg-white/20 hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30"
                    >
                      View Details
                    </button>
                  </div>

                  {/* Event Image Section - Mobile Simplified */}
                  <div className="w-full lg:block">
                    <div className="flex items-center justify-start space-x-2">
                      <button
                        onClick={prevImage}
                        className="p-1.5 bg-black/50 rounded-full hover:bg-black/70 transition-all backdrop-blur-sm"
                      >
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                          />
                        </svg>
                      </button>

                      <div className="flex space-x-2">
                        {currentVideo.eventImages.slice(0, 3).map((image, index) => (
                          <div
                            key={index}
                            className="w-12 h-8 lg:w-[80px] lg:h-[32px] rounded overflow-hidden bg-gray-800"
                          >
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
                        className="p-1.5 bg-black/50 rounded-full hover:bg-black/70 transition-all backdrop-blur-sm"
                      >
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Booking Buttons - Mobile Optimized */}
                  <div className="w-full flex space-x-3 lg:space-x-2">
                    <button className="flex-1 h-12 lg:h-12 rounded-lg bg-red-500 flex items-center justify-center text-white font-semibold text-base lg:text-lg hover:bg-red-600 transition-colors">
                      Book Now
                    </button>
                    <button className="flex-1 h-12 bg-transparent hover:bg-white/10 text-white font-medium rounded-lg transition-colors text-base lg:text-sm border border-white/50">
                      Call to Book
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Vertical Navigation */}
        <div className="hidden lg:flex fixed right-6 top-1/2 transform -translate-y-1/2 z-20 flex-col space-y-4">
          <button
            onClick={prevVideo}
            className="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-colors shadow-lg group"
            title="Previous Event"
          >
            <svg
              className="w-6 h-6 text-white transform group-hover:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>

          <button
            onClick={nextVideo}
            className="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-colors shadow-lg group"
            title="Next Event"
          >
            <svg
              className="w-6 h-6 text-white transform group-hover:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation - Vertical swipe areas */}
        <div className="lg:hidden absolute inset-0 z-10 flex flex-col">
          <button
            onClick={prevVideo}
            className="w-full h-1/3 bg-transparent focus:outline-none"
            title="Previous Event"
          />
          <div className="w-full h-1/3" />
          <button
            onClick={nextVideo}
            className="w-full h-1/3 bg-transparent focus:outline-none"
            title="Next Event"
          />
        </div>

        {/* Mobile Navigation Indicators */}
        <div className="lg:hidden fixed right-4 top-1/2 transform -translate-y-1/2 z-20 flex flex-col space-y-2">
          {sortedVideos.map((_, index) => (
            <div
              key={index}
              className={`w-1 h-6 rounded-full transition-all ${
                index === currentVideoIndex ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/event/:id" element={<EventDetails />} />
      </Routes>
    </Router>
  );
}