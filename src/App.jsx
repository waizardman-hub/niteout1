import { useState, useRef } from "react";
import MuxPlayer from "@mux/mux-player-react";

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
  FiX,
} from "react-icons/fi";
import "./App.css";
import EventDetails from "./EventDetails";

const sampleVideos = [
  {
    id: 1,
    playbackId: "icWAtcMmEFSf9X1ZYpRIn8lW9a85q87W38CMj4CW0100E",
    title: "Escape Room",
    location: "Location: Silverbird Galleria, VI",
    src: "C:\Users\Aspire5\Downloads\Escape.mp4",
    poster:
      "https://image.mux.com/icWAtcMmEFSf9X1ZYpRIn8lW9a85q87W38CMj4CW0100E/animated.gif?width=320&start=10&end=20",
    description:
      "Experience smooth jazz under the stars with craft cocktails and city views",
    budget: "Low",
    availability: "Everyday",
    eventImages: [
      "https://iili.io/FvaKXaf.jpg?w=250&h=100&fit=crop",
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
    poster:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=700&fit=crop",
    description:
      "Over 20 food trucks featuring international cuisine from around the world",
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
    title: "Arts, Crafts & Sips",
    location: "25, Ogunlana Drive, Surulere",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=700&fit=crop",
    description:
      "Contemporary art exhibition with wine reception and artist meet & greet",
    budget: "Low",
    availability: "Yesterday",
    eventImages: [
      "https://iili.io/FvaKXaf.jpg?w=250&h=100&fit=crop",
      "https://iili.io/FvaTfPp.jpg?w=250&h=100&fit=crop",
      "https://iili.io/FvaTFov.jpg?w=250&h=100&fit=crop",
      "https://iili.io/vaTKVR.jpg?w=250&h=100&fit=crop",
      "https://iili.io/FvaTBKN.jpg?w=250&h=100&fit=crop",
    ],
  },
];

const categories = ["Hidden Gems", "Fun Thrills", "Community", "Social Impact"];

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
  const [isAnimating, setIsAnimating] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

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
    if (isAnimating) return;
    setIsAnimating(true);
    setSwipeDirection("up");

    setTimeout(() => {
      setCurrentVideoIndex((prevIndex) =>
        prevIndex === sortedVideos.length - 1 ? 0 : prevIndex + 1,
      );
      setCurrentImageIndex(0); // Reset image index when video changes
      setIsPlaying(false);
      setSwipeDirection(null);
      setIsAnimating(false);
    }, 200);
  };

  const prevVideo = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSwipeDirection("down");

    setTimeout(() => {
      setCurrentVideoIndex((prevIndex) =>
        prevIndex === 0 ? sortedVideos.length - 1 : prevIndex - 1,
      );
      setCurrentImageIndex(0); // Reset image index when video changes
      setIsPlaying(false);
      setSwipeDirection(null);
      setIsAnimating(false);
    }, 200);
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
    if (isAnimating) return;
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e) => {
    if (isAnimating) return;
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd || isAnimating) return;

    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > 50; // Reduced threshold for more responsive swiping
    const isDownSwipe = distance < -50;

    if (isUpSwipe) {
      nextVideo();
    }
    if (isDownSwipe) {
      prevVideo();
    }

    // Reset touch states
    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleBookNow = () => {
    setShowLoginModal(true);
  };

  const handleSocialLogin = (provider) => {
    // Handle social login logic here
    console.log(`Logging in with ${provider}`);
    setShowLoginModal(false);
    // You can integrate with actual social login providers here
  };

  const closeModal = () => {
    setShowLoginModal(false);
  };

  return (
    <div className="h-dvh bg-black flex flex-col overflow-hidden">
      {/* Category Navigation Bar - Desktop Only */}
      <div className="hidden lg:block bg-white shadow-sm">
        <div className="max-w-full mx-auto px-8 py-2 ml-[120px]">
          <div className="flex justify-start items-center">
            <div className="flex space-x-4 px-4 justify-center items-center overflow-x-auto">
              {categories
                .slice(currentCategoryIndex, currentCategoryIndex + 6)
                .map((category, index) => (
                  <button
                    key={currentCategoryIndex + index}
                    className={`rounded-full min-w-fit px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      currentCategoryIndex + index === 1
                        ? "bg-red-500 text-white"
                        : "bg-white text-gray-800 border border-gray-200 hover:bg-gray-50"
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
              className={`relative bg-black h-full lg:rounded-3xl overflow-hidden shadow-2xl lg:aspect-[9/16] lg:max-h-[90vh] transition-all duration-300 ease-out ${
                swipeDirection === "up"
                  ? "transform -translate-y-2 opacity-90"
                  : swipeDirection === "down"
                    ? "transform translate-y-2 opacity-90"
                    : "transform translate-y-0 opacity-100"
              }`}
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
                      className="p-2 bg-gray-800 bg-opacity-50 rounded-full hover:bg-opacity-70 transition-all backdrop-blur-sm"
                      title="Share"
                    >
                      <FiShare2 className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                    </button>
                    <button
                      onClick={toggleBookmark}
                      className={`p-2 rounded-full transition-all backdrop-blur-sm ${
                        isBookmarked
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-gray-800 bg-opacity-50 hover:bg-opacity-70"
                      }`}
                      title="Bookmark"
                    >
                      <FiBookmark className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                    </button>
                  </div>
                  <div>
                    <button
                      onClick={toggleMute}
                      className="p-2 bg-gray-800 bg-opacity-50 rounded-full hover:bg-opacity-70 transition-all backdrop-blur-sm"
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
                  viewer_user_id: "user-" + currentVideo.id,
                }}
              />

              {/* Bottom Info - Mobile Optimized */}
              <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent p-4 lg:p-6">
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
                      Budget: {currentVideo.budget} • Available:{" "}
                      {currentVideo.availability}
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
                        className="p-1.5 bg-gray-800/50 rounded-full hover:bg-gray-800/70 transition-all backdrop-blur-sm"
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

                      <div className="flex space-x-3">
                        {currentVideo.eventImages
                          .slice(0, 3)
                          .map((image, index) => (
                            <div
                              key={index}
                              className="w-18 h-12 lg:w-[90px] lg:h-[40px] rounded-lg overflow-hidden bg-gray-800"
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
                        className="p-1.5 bg-gray-800/50 rounded-full hover:bg-gray-800/70 transition-all backdrop-blur-sm"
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
                    <button
                      onClick={handleBookNow}
                      className="flex-1 h-12 lg:h-12 rounded-lg bg-red-500 flex items-center justify-center text-white font-semibold text-base lg:text-lg hover:bg-red-600 transition-colors"
                    >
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
            disabled={isAnimating}
            className="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-all shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed"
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
            disabled={isAnimating}
            className="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-all shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed"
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
            disabled={isAnimating}
            className="w-full h-1/3 bg-transparent focus:outline-none disabled:opacity-50"
            title="Previous Event"
          />
          <div className="w-full h-1/3" />
          <button
            onClick={nextVideo}
            disabled={isAnimating}
            className="w-full h-1/3 bg-transparent focus:outline-none disabled:opacity-50"
            title="Next Event"
          />
        </div>

        {/* Social Login Modal */}
        {showLoginModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md mx-auto relative">
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FiX className="w-5 h-5 text-gray-500" />
              </button>

              {/* Modal Content */}
              <div className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Login to Book Event
                  </h2>
                  <p className="text-gray-600">
                    Choose your preferred login method to continue booking
                  </p>
                </div>

                {/* Social Login Buttons */}
                <div className="space-y-4">
                  {/* Google Login */}
                  <button
                    onClick={() => handleSocialLogin("google")}
                    className="w-full flex items-center justify-center space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    <span className="text-gray-700 font-medium">
                      Continue with Google
                    </span>
                  </button>

                  {/* Facebook Login */}
                  <button
                    onClick={() => handleSocialLogin("facebook")}
                    className="w-full flex items-center justify-center space-x-3 p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span className="font-medium">Continue with Facebook</span>
                  </button>

                  {/* Apple Login */}
                  <button
                    onClick={() => handleSocialLogin("apple")}
                    className="w-full flex items-center justify-center space-x-3 p-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.017 0C8.396 0 8.025.124 8.025.124S7.54.306 7.54 1.139c0 .833.479 1.957 1.081 2.577.602.62 1.248.932 1.737.932s.853-.248.853-.744C11.211 3.52 12.017 0 12.017 0z M21.5 12c0 5.25-4.25 9.5-9.5 9.5S2.5 17.25 2.5 12 6.75 2.5 12 2.5s9.5 4.25 9.5 9.5z M8.37 7.19C8.37 7.19 8.019 7.5 8.019 8.5s.351 1.31.351 1.31.351 1.31.351 2.31-.351 1.31-.351 1.31-.351 1-.351 2 .351 1.31.351 1.31h7.26s.351-.31.351-1.31-.351-1-.351-2 .351-1.31.351-1.31.351-.31.351-1.31-.351-1-.351-2.31.351-1.31.351-1.31S16.63 7.5 16.63 6.5s-.351-1.31-.351-1.31H8.37z" />
                    </svg>
                    <span className="font-medium">Continue with Apple</span>
                  </button>

                  {/* Email Login */}
                  <button
                    onClick={() => handleSocialLogin("email")}
                    className="w-full flex items-center justify-center space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-gray-700 font-medium">
                      Continue with Email
                    </span>
                  </button>
                </div>

                {/* Terms */}
                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">
                    By continuing, you agree to our{" "}
                    <a href="#" className="text-red-500 hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-red-500 hover:underline">
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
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
