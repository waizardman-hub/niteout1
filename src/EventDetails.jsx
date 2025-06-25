import { useParams, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiMapPin,
  FiCalendar,
  FiDollarSign,
  FiClock,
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
    cost: "Low",
    nextEvent: "Yesterday",
    eventImages: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1506817321469-c55d39f297aa?w=250&h=100&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=250&h=100&fit=crop",
    ],
    detailedDescription:
      "Join us for an unforgettable evening of smooth jazz music under the starlit sky. Our rooftop venue offers panoramic city views while you enjoy expertly crafted cocktails and premium wines. The event features local and international jazz artists performing classic and contemporary pieces.",
    Organizer: "3 hours",
    Category: "150 people",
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
    budget: "Low",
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
      organizer: "Jazz Lounge Events",
      phone: "+234 902 345 6789",
      email: "info@outdoorcinema.com",
      website: "www.outdoorcinema.com",
    },
    nextEvent: "December 15, 2024",
    category: "Music & Entertainment",
    verified: true,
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
    budget: "Low",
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
      organizer: "Jazz Lounge Events",
      phone: "+234 903 456 7890",
      email: "studio@3dcasting.com",
      website: "www.3dcasting.com",
    },
    nextEvent: "December 15, 2024",
    category: "Music & Entertainment",
    verified: true,
  },
];

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = sampleVideos.find((video) => video.id === parseInt(id));

  if (!event) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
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
    <div className="min-h-screen bg-gray-50">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
              <img
                src={event.poster}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Event Images Gallery */}
            <div className="grid grid-cols-3 gap-2">
              {event.eventImages.map((image, index) => (
                <div
                  key={index}
                  className="aspect-video rounded-lg overflow-hidden"
                >
                  <img
                    src={image}
                    alt={`${event.title} - ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {event.title}
              </h1>
              <p className="text-gray-600 text-lg">{event.description}</p>
            </div>

            {/* Key Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-3">
                <FiMapPin className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">{event.location}</span>
              </div>

              <div className="flex items-center space-x-3">
                <FiCalendar className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">
                  Available: {event.availability}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <FiDollarSign className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">Budget: {event.budget}</span>
              </div>

              <div className="flex items-center space-x-3">
                <FiClock className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">
                  Duration: {event.duration}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FiClock className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">
                  Next Event: {event.nextEvent}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FiClock className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">
                  Category: {event.category}
                </span>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                About This Event
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {event.detailedDescription}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                What's Included
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {event.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact & Booking */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Contact & Booking
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-600">
                  Organizer: {event.contactInfo.organizer}
                </p>
                <p className="text-gray-600">
                  Phone: {event.contactInfo.phone}
                </p>
                <p className="text-gray-600">
                  Email: {event.contactInfo.email}
                </p>
                <p className="text-gray-600">
                  Website: {event.contactInfo.website}
                </p>
                <p className="text-gray-600">Capacity: {event.capacity}</p>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-600 transition-colors">
                  Book Now
                </button>
                <button className="flex-1 border border-red-500 text-red-500 py-3 px-6 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                  Call to Book
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}