import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';

export default function CreatuDetails() {
    const { id } = useParams(); // Grabs the ID from the URL
    const [creatu, setCreatu] = useState(null);

    useEffect(() => {
        const fetchCreatu = async () => {
            const { data, error } = await supabase
                .from('Creatu')
                .select()
                .eq('id', id)
                .single(); // Tells Supabase we only expect ONE row
            
            if (error) {
                console.error("Error fetching Creatu details:", error);
            } else {
                setCreatu(data);
            }
        };

        fetchCreatu();
    }, [id]);

    // A fun little function to generate extra lore based on the planet!
    const getPlanetLore = (planet) => {
        switch(planet) {
            case 'Relcore': return "Welcome to Relcore, the most diverse planet in all of Rescreatu. We have everything from forests and mountains to deserts and oceans. Oh, and don't think that they're little patches either, we don't do anything halfway here. Each of our ecosystems houses hundreds of animals and Creatu of all shapes and sizes. Whether you're looking for something as small as a Gondra or as large as a Berrok you're sure to find it here. Just be careful when you go exploring, you never know what you'll run into.";
            case 'Reiflem': return "Welcome to Reiflem, the planet with a fiery attitude and citizens to match. Watch your step because one wrong move and you'll fall into the lava that surrounds everything. We don't have guard rails or anything. For one thing they'd probably melt being that close to the lava and for another our citizens have all agreed that railings are for the weak. Everyone here trains constantly to be the best, so we apologize in advance if they seem harsh.";
            case 'Scria': return "Welcome to Scria, bundle up because the gusting wind has a way of sweeping away warmth. It's a wonder most of our walking surface is not blown away at times of storms. Most of the flat surface is just dense clouds after all. Oh, don't be scared, you won't fall through. Of course, we don't build our cities on the clouds. They are built into the windswept cliff sides that rise above the dense clouds. I hope you aren't afraid of heights because the only way to get there is by Drindian or one of our flying machines. Everything here either flies or climbs like you walk, but if you're really that scared of letting your feet leave a solid surface then hop on to one of our gondolas.";
            case 'Atquati': return "Welcome to Atquati, I do hope you brought your swimsuit. Our planet is almost entirely covered by water, I bet you won't hear that on any other planet. What little land we do have is mostly covered in forests but don't despair, we do have one island that you can explore without getting your feet wet. The Northern Pole is frozen year-round, just remember to bring warm clothes and don't go too far in.";
            case 'Uldavi': return "Come see the wonderful planet of Uldavi. Oh, no, you may not travel there, but you can view it through this telescope. They do not have a portal nexus since they were exiled all those years ago. It took them a long time but they eventually figured out how to reach the other planets. They built spaceships so they could travel back to see all the Creatu. They were certainly pleased with what they saw. The technology is still fairly new and difficult to develop so they cannot provide travel to any other than their own people. However, I can tell you about them.";
            default: return "Origin unknown. This Creatu is a mystery!";
        }
    };

    // If the data hasn't loaded yet, show a loading message
    if (!creatu) return <h2>Loading Creatu Data...</h2>;

    return (
        <div className="details-page" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h1>{creatu.name} the {creatu.species}</h1>
            
            <div className="creatu-card" style={{ marginTop: '30px' }}>
                <h2>Stats</h2>
                <p><strong>Age:</strong> {creatu.age} years old</p>
                <p><strong>Origin Planet:</strong> {creatu.planet}</p>
                
                <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                    <h3>Planet Lore</h3>
                    <p style={{ color: 'var(--accent-color)', fontStyle: 'italic', marginTop: '10px' }}>
                        {getPlanetLore(creatu.planet)}
                    </p>
                </div>

                <div className="card-actions" style={{ justifyContent: 'center', marginTop: '30px' }}>
                    <Link to={`/edit/${id}`}>
                        <button className="edit-btn">Edit Creatu</button>
                    </Link>
                    <Link to="/gallery">
                        <button className="info-btn">Back to Gallery</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
