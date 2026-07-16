import { useState, useEffect } from 'react';
import { supabase } from '../client';
import CreatuCard from '../components/CreatuCard';

export default function CreatuGallery() {
    const [creatus, setCreatus] = useState([]);

    useEffect(() => {
        // Fetch all Creatu from the database when the component loads
        const fetchCreatus = async () => {
            const { data } = await supabase
                .from('Creatu')
                .select()
                .order('created_at', { ascending: false }); // Newest first!
            
            setCreatus(data);
        };
        fetchCreatus();
    }, []);

    return (
        <div className="gallery-page">
            <h1>Your Creatu Collection</h1>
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
