
import { useState, useEffect } from 'react'
import { 
  FiSearch, 
  FiMapPin, 
  FiCalendar, 
  FiClock, 
  FiDollarSign, 
  FiUsers,
  FiStar,
  FiFilter,
  FiHeart,
  FiShare2
} from 'react-icons/fi'
import './App.css'

const mockEvents = [
  {
    id: 1,
    title: "Rooftop Jazz Night",
    location: "Sky Lounge",
    address: "123 High St, Downtown",
    date: "2024-01-15",
    time: "8:00 PM",
    category: "Music",
    price: "$25",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    description: "Enjoy smooth jazz under the stars with craft cocktails",
    rating: 4.8,
    attendees: 127
  },
  {
    id: 2,
    title: "Food Truck Festival",
    location: "Central Park",
    address: "456 Park Ave",
    date: "2024-01-16",
    time: "12:00 PM",
    category: "Food",
    price: "Free",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop",
    description: "Over 20 food trucks featuring international cuisine",
    rating: 4.6,
    attendees: 342
  },
  {
    id: 3,
    title: "Art Gallery Opening",
    location: "Modern Art Museum",
    address: "789 Culture Blvd",
    date: "2024-01-17",
    time: "6:00 PM",
    category: "Art",
    price: "$15",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
    description: "Contemporary art exhibition with wine reception",
    rating: 4.7,
    attendees: 89
  },
  {
    id: 4,
    title: "Comedy Open Mic",
    location: "The Laugh Track",
    address: "321 Funny St",
    date: "2024-01-18",
    time: "9:00 PM",
    category: "Comedy",
    price: "$10",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    description: "Local comedians and open mic for aspiring performers",
    rating: 4.5,
    attendees: 156
  },
  {
    id: 5,
    title: "Yoga in the Park",
    location: "Riverside Park",
    address: "654 River Rd",
    date: "2024-01-19",
    time: "7:00 AM",
    category: "Wellness",
    price: "$20",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    description: "Morning yoga session with meditation and breakfast",
    rating: 4.9,
    attendees: 45
  },
  {
    id: 6,
    title: "Craft Beer Tasting",
    location: "Brewery District",
    address: "987 Hops Ave",
    date: "2024-01-20",
    time: "7:30 PM",
    category: "Drinks",
    price: "$35",
    image: "https://images.unsplash.com/photo-1518176258769-f227c798150e?w=600&h=400&fit=crop",
    description: "Sample local craft beers with paired appetizers",
    rating: 4.4,
    attendees: 78
  }
]

export default function App() {
  const [events, setEvents] = useState([])
  const [filteredEvents, setFilteredEvents] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid') // grid or list

  const categories = ['All', 'Music', 'Food', 'Art', 'Comedy', 'Wellness', 'Drinks']

  useEffect(() => {
    setTimeout(() => {
      setEvents(mockEvents)
      setFilteredEvents(mockEvents)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = events

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(event => event.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredEvents(filtered)
  }, [events, selectedCategory, searchTerm])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Finding amazing events for you...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">EventSpot</h1>
              <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                Beta
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Events</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Venues</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Discover Amazing Events & Hangout Spots
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Find the perfect events and venues for your next adventure. From cozy cafes to vibrant nightlife.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search events, locations, or venues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12 pr-4 py-4 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              <FiFilter className="text-gray-500 w-4 h-4" />
              <span className="text-sm text-gray-600">
                {filteredEvents.length} events found
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <FiSearch className="mx-auto text-gray-300 w-12 h-12 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search or browse different categories.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => (
              <div key={event.id} className="card group">
                <div className="relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`badge ${
                      event.category === 'Music' ? 'bg-purple-100 text-purple-800' :
                      event.category === 'Food' ? 'bg-orange-100 text-orange-800' :
                      event.category === 'Art' ? 'bg-pink-100 text-pink-800' :
                      event.category === 'Comedy' ? 'bg-yellow-100 text-yellow-800' :
                      event.category === 'Wellness' ? 'bg-green-100 text-green-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <FiHeart className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <FiShare2 className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-1">
                      <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-700">{event.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-2">
                    <FiMapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-600">
                      <FiCalendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FiClock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center text-gray-600">
                        <FiDollarSign className="w-4 h-4 mr-1" />
                        <span className="font-semibold text-gray-900">{event.price}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FiUsers className="w-4 h-4 mr-1" />
                        <span className="text-sm">{event.attendees}</span>
                      </div>
                    </div>
                    <button className="btn-primary">
                      Join Event
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">EventSpot</h3>
            <p className="text-gray-600 mb-4">
              Your gateway to amazing experiences and hangout spots.
            </p>
            <p className="text-sm text-gray-500">
              &copy; 2024 EventSpot. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
