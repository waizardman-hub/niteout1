import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiMapPin,
  FiCalendar,
  FiDollarSign,
  FiClock,
  FiUsers,
  FiTag,
  FiShield,
  FiCheckCircle,
  FiTruck,
  FiEye,
  FiAward,
  FiX,
} from "react-icons/fi";

const sampleVideos = [
  {
    id: 1,
    title: "Escape Room",
    location: "Silverbird Galleria, Victoria Island",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    poster:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=700&fit=crop",
    highlights:
      "Experience smooth jazz under the stars with craft cocktails and city views",
    cost: "₦58,000",
    nextEvent: "{date}",
    eventImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1506817321469-c55d39f297aa?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=250&h=100&fit=crop",
    ],
    detailedDescription:
      "Escape room 33 offers a unique experience where players are locked in a themed room and have 60 minutes to get out by using logical thinking to solve puzzles.",
    duration: "3 hours",
    capacity: "150 people",
    amenities: [
      "Live Jazz Band",
      "Craft Cocktails",
      "City Views",
      "Premium Sound System",
      "Comfortable Seating",
    ],
    contactInfo: {
      organizer: "Escape Room 33",
      phone: "+234 704 700 0433 | +234 818 588 8840",
      email: "booking@escaperoom33.com",
      website: "www.escaperoom33.com",
    },
    nextEvent: "{date}",
    category: "Team-building events",
    verified: true,
    eventId: "2F15",
    attendance: "0 registered",
    spots: "25 spots left",
    condition: "New",
    rating: "4.8",
    reviews: "4 reviews",
  },
  {
    id: 2,
    title: "Outdoor Movie Night",
    location: "Multi Venue",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    poster:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=700&fit=crop",
    description:
      "Over 20 food trucks featuring international cuisine from around the world",
    cost: "₦25,000",
    availability: "25th April, 2025",
    eventImages: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1551782450-a2132b4ba212?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=250&h=100&fit=crop",
    ],
    detailedDescription:
      "Experience cinema under the stars with our outdoor movie screening. Bring your blankets and chairs or rent our comfortable seating options. We'll be screening classic and contemporary films in a beautiful outdoor setting.",
    duration: "4 hours",
    capacity: "300 people",
    amenities: [
      "Large Outdoor Screen",
      "Food Trucks",
      "Blanket Rentals",
      "Family Friendly",
      "Parking Available",
    ],
    contactInfo: {
      organizer: "Outdoor Cinema Co.",
      phone: "+234 902 345 6789",
      email: "info@outdoorcinema.com",
      website: "www.outdoorcinema.com",
    },
    nextEvent: "December 15, 2024",
    category: "Entertainment",
    verified: true,
    eventId: "3M22",
    attendance: "45 registered",
    spots: "15 spots left",
    condition: "Popular",
    rating: "4.6",
    reviews: "89 reviews",
  },
  {
    id: 3,
    title: "3D Hand Casting",
    location: "25, Ogunlana Drive, Surulere",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=700&fit=crop",
    description:
      "Contemporary art exhibition with wine reception and artist meet & greet",
    cost: "₦15,000",
    availability: "Yesterday",
    eventImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=250&h=100&fit=crop",
    ],
    detailedDescription:
      "Create lasting memories with our 3D hand casting workshop. Perfect for couples, families, or friends who want to capture a moment in time. Our experienced artists will guide you through the process of creating a beautiful 3D sculpture.",
    duration: "2 hours",
    capacity: "20 people",
    amenities: [
      "Professional Guidance",
      "All Materials Included",
      "Custom Finishing",
      "Gift Wrapping",
      "Photo Session",
    ],
    contactInfo: {
      organizer: "Creative Arts Studio",
      phone: "+234 903 456 7890",
      email: "studio@3dcasting.com",
      website: "www.3dcasting.com",
    },
    nextEvent: "December 15, 2024",
    category: "Arts & Crafts",
    verified: true,
    eventId: "1A08",
    attendance: "12 registered",
    spots: "8 spots left",
    condition: "Limited",
    rating: "4.9",
    reviews: "67 reviews",
  },
];

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);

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

  const event = sampleVideos.find((video) => video.id === parseInt(id));

  if (!event) {
    return (
      <div className="h-dvh bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Event not found
          </h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-dvh bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <FiArrowLeft className="w-5 h-5" />
            <span>Back to Events</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-4 lg:py-8">
        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="aspect-video">
            <img
              src={event.poster}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Event Info Bar */}
          <div className="p-4 lg:p-6 border-b">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
              <div>
                <h1 className="text-2xl font-bold text-red-500 mb-1">
                  {event.cost}
                </h1>
                <p className="text-sm text-gray-500">Including tax</p>
              </div>
              <div className="text-right">
                <h2 className="text-xl font-semibold text-gray-800">
                  {event.title}
                </h2>
                <p className="text-sm text-gray-600">
                  Event starts from {event.nextEvent}
                </p>
                <p className="text-sm text-gray-500">
                  Event ID: {event.eventId}
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-2 lg:space-x-4 mt-4">
              <div className="flex items-center space-x-1 px-3 py-1 bg-gray-100 rounded-full">
                <FiUsers className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">{event.attendance}</span>
              </div>
              <div className="flex items-center space-x-1 px-3 py-1 bg-gray-100 rounded-full">
                <FiCalendar className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">{event.spots}</span>
              </div>
              <div className="flex items-center space-x-1 px-3 py-1 bg-gray-100 rounded-full">
                <FiTag className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">{event.condition}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reasons to Book Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Reasons to book from NiteOut
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiShield className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Secure payment on the platform</span>
            </div>
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiDollarSign className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Clear Refund Policy</span>
            </div>
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiEye className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Inspected</span>
            </div>
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiAward className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Guaranteed</span>
            </div>
          </div>
        </div>

        {/* Event Details Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b">
            <div className="flex space-x-8 px-6">
              <button className="py-4 text-red-500 border-b-2 border-red-500 font-medium">
                Event Details
              </button>
              <button className="py-4 text-gray-600 hover:text-gray-800">
                Event Specifications
              </button>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-6">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <FiUsers className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm font-medium text-gray-800">{event.attendance.split(' ')[0]}</p>
                <p className="text-xs text-gray-500">Attendance</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <FiCalendar className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm font-medium text-gray-800">{event.duration.split(' ')[0]}</p>
                <p className="text-xs text-gray-500">Duration</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <FiClock className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm font-medium text-gray-800">{event.condition}</p>
                <p className="text-xs text-gray-500">Event Type</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <FiTag className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm font-medium text-gray-800">{event.nextEvent.split(' ')[2] || '2024'}</p>
                <p className="text-xs text-gray-500">Year</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <FiMapPin className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm font-medium text-gray-800">{event.capacity.split(' ')[0]}</p>
                <p className="text-xs text-gray-500">Capacity</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <FiCheckCircle className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-sm font-medium text-gray-800">{event.location.split(',')[0]}</p>
                <p className="text-xs text-gray-500">Location</p>
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6 mt-4 lg:mt-6 pt-4 lg:pt-6 border-t">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">{event.contactInfo.organizer}</p>
                <p className="text-xs text-gray-500">Organizer</p>
              </div>

              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">{event.category}</p>
                <p className="text-xs text-gray-500">Category</p>
              </div>

              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">{event.condition}</p>
                <p className="text-xs text-gray-500">Event Level</p>
              </div>

              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">{event.verified ? 'Yes' : 'No'}</p>
                <p className="text-xs text-gray-500">Verified</p>
              </div>

              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">{event.category}</p>
                <p className="text-xs text-gray-500">Event Type</p>
              </div>

              <div className="text-center">
                <p className="text-sm font-medium text-gray-800">Premium</p>
                <p className="text-xs text-gray-500">Package</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inspection Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <FiShield className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Event verification
              </h3>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-800">
              View All
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <span className="text-gray-700">Event Description</span>
              <FiCheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <span className="text-gray-700">Organizer Verification</span>
              <FiCheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <span className="text-gray-700">Location Confirmation</span>
              <FiCheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <span className="text-gray-700">Secured Facility Check</span>
              <FiCheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Booking Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex space-x-4">
            <button 
              onClick={handleBookNow}
              className="flex-1 bg-red-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-600 transition-colors text-lg"
            >
              Book Now
            </button>
            <button className="flex-1 border-2 border-red-500 text-red-500 py-4 px-6 rounded-lg font-semibold hover:bg-red-50 transition-colors text-lg">
              Call to Book
            </button>
          </div>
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
                    onClick={() => handleSocialLogin('google')}
                    className="w-full flex items-center justify-center space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="text-gray-700 font-medium">Continue with Google</span>
                  </button>

                  {/* Facebook Login */}
                  <button
                    onClick={() => handleSocialLogin('facebook')}
                    className="w-full flex items-center justify-center space-x-3 p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span className="font-medium">Continue with Facebook</span>
                  </button>

                  {/* Apple Login */}
                  <button
                    onClick={() => handleSocialLogin('apple')}
                    className="w-full flex items-center justify-center space-x-3 p-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C8.396 0 8.025.124 8.025.124S7.54.306 7.54 1.139c0 .833.479 1.957 1.081 2.577.602.62 1.248.932 1.737.932s.853-.248.853-.744C11.211 3.52 12.017 0 12.017 0z M21.5 12c0 5.25-4.25 9.5-9.5 9.5S2.5 17.25 2.5 12 6.75 2.5 12 2.5s9.5 4.25 9.5 9.5z M8.37 7.19C8.37 7.19 8.019 7.5 8.019 8.5s.351 1.31.351 1.31.351 1.31.351 2.31-.351 1.31-.351 1.31-.351 1-.351 2 .351 1.31.351 1.31h7.26s.351-.31.351-1.31-.351-1-.351-2 .351-1.31.351-1.31.351-.31.351-1.31-.351-1-.351-2.31.351-1.31.351-1.31S16.63 7.5 16.63 6.5s-.351-1.31-.351-1.31H8.37z"/>
                    </svg>
                    <span className="font-medium">Continue with Apple</span>
                  </button>

                  {/* Email Login */}
                  <button
                    onClick={() => handleSocialLogin('email')}
                    className="w-full flex items-center justify-center space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-700 font-medium">Continue with Email</span>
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