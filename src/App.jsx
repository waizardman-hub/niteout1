
import { useState, useEffect } from 'react'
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
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
    description: "Enjoy smooth jazz under the stars with craft cocktails"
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
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    description: "Over 20 food trucks featuring international cuisine"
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
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    description: "Contemporary art exhibition with wine reception"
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
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    description: "Local comedians and open mic for aspiring performers"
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
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    description: "Morning yoga session with meditation and breakfast"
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
    image: "https://images.unsplash.com/photo-1518176258769-f227c798150e?w=400&h=300&fit=crop",
    description: "Sample local craft beers with paired appetizers"
  }
]

export default function App() {
  const [events, setEvents] = useState([])
  const [filteredEvents, setFilteredEvents] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Music', 'Food', 'Art', 'Comedy', 'Wellness', 'Drinks']

  useEffect(() => {
    // Simulate API call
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
      <div className="loading">
        <div className="spinner"></div>
        <p>Finding amazing events for you...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="logo">EventSpot</h1>
          <p className="tagline">Discover amazing hangout spots & events near you</p>
        </div>
      </header>

      <div className="container">
        <div className="filters">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search events, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="events-grid">
          {filteredEvents.length > 0 ? (
            filteredEvents.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                  <div className="event-category">{event.category}</div>
                  <div className="event-price">{event.price}</div>
                </div>
                <div className="event-content">
                  <h3 className="event-title">{event.title}</h3>
                  <div className="event-location">
                    <span className="location-name">{event.location}</span>
                    <span className="location-address">{event.address}</span>
                  </div>
                  <div className="event-datetime">
                    <span className="event-date">{formatDate(event.date)}</span>
                    <span className="event-time">{event.time}</span>
                  </div>
                  <p className="event-description">{event.description}</p>
                  <button className="event-button">View Details</button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-events">
              <p>No events found matching your criteria.</p>
              <button onClick={() => {setSelectedCategory('All'); setSearchTerm('')}}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 EventSpot - Your gateway to amazing experiences</p>
        </div>
      </footer>
    </div>
  )
}
