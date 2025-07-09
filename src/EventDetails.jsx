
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
    nextEvent: "Yesterday",
    eventImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1506817321469-c55d39f297aa?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=250&h=100&fit=crop",
    ],
    detailedDescription:
      "Join us for an unforgettable evening of smooth jazz music under the starlit sky. Our rooftop venue offers panoramic city views while you enjoy expertly crafted cocktails and premium wines. The event features local and international jazz artists performing classic and contemporary pieces.",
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
      organizer: "Jazz Lounge Events",
      phone: "+234 901 234 5678",
      email: "events@jazzlounge.com",
      website: "www.jazzlounge.com",
    },
    nextEvent: "December 15, 2024",
    category: "Music & Entertainment",
    verified: true,
    eventId: "2F15",
    attendance: "0 registered",
    spots: "25 spots left",
    condition: "New",
    rating: "4.8",
    reviews: "124 reviews",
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
        <div className="max-w-6xl mx-auto px-6 py-4">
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
      <div className="max-w-6xl mx-auto px-6 py-8">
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
          <div className="p-6 border-b">
            <div className="flex justify-between items-start">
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
            <div className="flex space-x-4 mt-4">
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
            Reasons to book it from NiteOut
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiShield className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Booking returned if not suitable.</span>
            </div>
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiTruck className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Doorstep delivery</span>
            </div>
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiEye className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Inspected</span>
            </div>
            <div className="flex items-center space-x-3 p-3 border rounded-lg">
              <FiAward className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-700">Guaranteed.</span>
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
            <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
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
            <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mt-6 pt-6 border-t">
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
              <span className="text-gray-700">Amenities Check</span>
              <FiCheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Booking Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex space-x-4">
            <button className="flex-1 bg-red-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-600 transition-colors text-lg">
              Book Now
            </button>
            <button className="flex-1 border-2 border-red-500 text-red-500 py-4 px-6 rounded-lg font-semibold hover:bg-red-50 transition-colors text-lg">
              Call to Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
