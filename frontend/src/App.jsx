import { useState, useEffect } from 'react'
import './index.css'
import GalaxyMap from './GalaxyMap'

function App() {
  const [bodies, setBodies] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedBody, setSelectedBody] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [currentView, setCurrentView] = useState('dashboard') // 'dashboard' or 'map'
  const [formData, setFormData] = useState({ name: '', type: 'Planet', description: '' })

  useEffect(() => {
    const fetchBodies = async () => {
      try {
        const res = await fetch('/api/bodies')
        if (res.ok) {
          const data = await res.json()
          setBodies(data)
        } else {
          throw new Error('Fallback')
        }
      } catch (err) {
        setBodies([
          { id: 1, name: 'Andromeda', type: 'Galaxy', description: 'Our closest galactic neighbor.' },
          { id: 2, name: 'Kepler-186f', type: 'Planet', description: 'An Earth-sized planet in the habitable zone.' },
          { id: 3, name: 'Betelgeuse', type: 'Star', description: 'A massive red supergiant.' }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchBodies()
  }, [])

  const handleAddDiscovery = async (e) => {
    e.preventDefault()
    // In a real app, this would hit the API
    const newBody = { ...formData, id: bodies.length + 1 }
    setBodies([newBody, ...bodies])
    setShowForm(false)
    setFormData({ name: '', type: 'Planet', description: '' })
  }

  return (
    <>
      <div className="starfield">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              '--duration': `${2 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <nav>
        <div className="logo">NEBULA EXPLORER</div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            style={{ background: currentView === 'dashboard' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)' }}
            onClick={() => setCurrentView('dashboard')}
          >
            Dashboard
          </button>
          <button
            style={{ background: currentView === 'map' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)' }}
            onClick={() => setCurrentView('map')}
          >
            Galaxy Map
          </button>
          <button onClick={() => setShowForm(true)}>Log Discovery</button>
        </div>
      </nav>

      <main>
        {currentView === 'dashboard' ? (
          <>
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
              <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0' }}>The Cosmos Awaits</h1>
              <p style={{ color: '#aaa', fontSize: '1.2rem' }}>Discover and document celestial wonders across the galaxy.</p>
            </header>

            <div className="dashboard">
              {bodies.map(body => (
                <div key={body.id} className="card" onClick={() => setSelectedBody(body)}>
                  <span className="tag">{body.type}</span>
                  <h3>{body.name}</h3>
                  <p>{body.description}</p>
                  <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem' }}>
                    <button style={{ flex: 1, background: 'rgba(255,255,255,0.1)' }}>Details</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="view-container">
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
              <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0' }}>Galaxy Cartography</h1>
              <p style={{ color: '#aaa', fontSize: '1.2rem' }}>Interactive map of identified celestial bodies.</p>
            </header>
            <GalaxyMap />
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {selectedBody && (
        <div className="modal-overlay" onClick={() => setSelectedBody(null)}>
          <div className="card modal" onClick={e => e.stopPropagation()}>
            <span className="tag">{selectedBody.type}</span>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-color)' }}>{selectedBody.name}</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{selectedBody.description}</p>
            <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
              <p><strong>Status:</strong> Cataloged</p>
              <p><strong>Region:</strong> Sector 7-G</p>
            </div>
            <button onClick={() => setSelectedBody(null)} style={{ marginTop: '2rem' }}>Close</button>
          </div>
        </div>
      )}

      {/* Discovery Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="card modal" onClick={e => e.stopPropagation()}>
            <h2>New Discovery</h2>
            <form onSubmit={handleAddDiscovery}>
              <input
                placeholder="Name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <select
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
              >
                <option>Planet</option>
                <option>Star</option>
                <option>Nebula</option>
                <option>Galaxy</option>
              </select>
              <textarea
                placeholder="Description"
                rows="4"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                required
              />
              <button type="submit" style={{ width: '100%' }}>Register Planet</button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default App
