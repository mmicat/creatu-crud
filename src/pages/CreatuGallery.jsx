import { useState, useEffect } from 'react';
import { supabase } from '../client';
import CreatuCard from '../components/CreatuCard';

export default function CreatuGallery() {
    const [creatus, setCreatus] = useState([]);

    useEffect(() => {
        const fetchCreatus = async () => {
            const { data } = await supabase
                .from('Creatu')
                .select()
                .order('created_at', { ascending: false });
            
            setCreatus(data);
        };
        fetchCreatus();
    }, []);

    // --- STRETCH FEATURES: Summary Stats & Success Metric ---
    
    // 1. Total Count
    const totalCreatus = creatus ? creatus.length : 0;
    
    // 2. Calculate how many UNIQUE planets our Creatu come from
    const uniquePlanets = new Set(creatus?.map(c => c.planet)).size;

    // 3. Custom Success Metric: Galactic Exploration Readiness
    let readiness = "Low";
    let readinessColor = "#ff4757"; // Red
    
    if (uniquePlanets >= 4) {
        readiness = "Maximum (Ready to conquer the galaxy!)";
        readinessColor = "#00f0ff"; // Cyan
    } else if (uniquePlanets >= 2) {
        readiness = "Moderate (Good for local travel)";
        readinessColor = "#ffa502"; // Orange
    }

    return (
        <div className="gallery-page" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h1>Your Creatu Collection</h1>
            
            {/* Statistics Dashboard */}
            {totalCreatus > 0 && (
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '16px', marginBottom: '40px', border: '1px solid var(--card-border)' }}>
                    <h2>Fleet Statistics</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px', flexWrap: 'wrap', gap: '20px' }}>
                        <div>
                            <h3>Total Hatched</h3>
                            <p style={{ fontSize: '2rem', color: 'var(--text-primary)' }}>{totalCreatus}</p>
                        </div>
                        <div>
                            <h3>Planets Discovered</h3>
                            <p style={{ fontSize: '2rem', color: 'var(--text-primary)' }}>{uniquePlanets} / 5</p>
                        </div>
                        <div>
                            <h3>Exploration Readiness</h3>
                            <p style={{ fontSize: '1.2rem', color: readinessColor, marginTop: '10px', fontWeight: 'bold' }}>{readiness}</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="gallery-grid">
                {
                    creatus && creatus.length > 0 ? (
                        creatus.map((creatu) => (
                            <CreatuCard 
                                key={creatu.id} 
                                id={creatu.id} 
                                name={creatu.name} 
                                age={creatu.age} 
                                species={creatu.species} 
                                planet={creatu.planet} 
                            />
                        ))
                    ) : (
                        <h2>You haven't hatched any Creatu yet!</h2>
                    )
                }
            </div>
        </div>
    );
}
