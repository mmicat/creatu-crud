import { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';

export default function CreateCreatu() {
    const speciesByPlanet = {
        'Relcore': ['Berrok', 'Chimby', 'Draymic', 'Gondra', 'Jaaku', 'Leverene', 'Malal', 'Paor', 'Relcore Iubui', 'Vaspi', 'Viarindi', 'Vogar', 'Zenirix'],
        'Scria': ['Cetari', 'Drindian', 'Easero', 'Intes', 'Kayoki', 'Meragon', 'Mirabilis', 'Scria Iubui', 'Uilus', 'Valabex', 'Zaphao'],
        'Reiflem': ['Ardur', 'Aukira', 'Ebilia', 'Feiron', 'Iluvu', 'Kurrabi', 'Meiko', 'Myotis', 'Otachie', 'Reiflem Iubui', 'Roditore', 'Veram'],
        'Atquati': ['Ahea', 'Atquati Iubui', 'Divuin', 'Draqua', 'Goiba', 'Guilbyss', 'Murren', 'Narwi', 'Quelis', 'Sirleon', 'Skaldyr', 'Tesuri'],
        'Uldavi': ['Cyancu', 'Galta', 'Ivik', 'RSTU001', 'RSTU002', 'RSTU003', 'Uldavi Iubui'],
        'Other': ['Aerix', 'Cyid', 'Drachid', 'Eleodon', 'Ezahni', 'Haberisar', 'Iubui', 'Jahra', 'Kioka', 'Liyure', 'Mahina', 'Noctis', 'Omni', 'Saruka', 'Shaefu', 'Wyrae']
    };

    // 1. Setup state variables for our form fields
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [planet, setPlanet] = useState('Relcore'); // Default planet
    const [species, setSpecies] = useState(speciesByPlanet['Relcore'][0]); // Default species

    const handlePlanetChange = (e) => {
        const newPlanet = e.target.value;
        setPlanet(newPlanet);
        setSpecies(speciesByPlanet[newPlanet][0]); // Auto-select first species of new planet
    };
    
    // 2. We use navigate to redirect the user after they submit
    const navigate = useNavigate();

    // 3. The function that runs when the form is submitted
    const createCreatu = async (event) => {
        event.preventDefault(); // Prevents the page from refreshing

        // Insert the data into our Supabase table
        const { error } = await supabase
            .from('Creatu')
            .insert([{ name, age, species, planet }]);

        if (error) {
            console.error("Error creating Creatu:", error);
            alert("Something went wrong!");
        } else {
            alert("Creatu Hatched Successfully!");
            navigate('/gallery'); // Redirect to the gallery
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left' }}>
            <img src="/art_hatchery.png" alt="Creatu Hatchery Banner" style={{ width: '100%', borderRadius: '16px', marginBottom: '20px' }} />
            <h1>Hatch a new Creatu!</h1>
            
            <form onSubmit={createCreatu}>
                <label>Name:</label>
                <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="e.g. Zapdos"
                    required
                />
                
                <label>Age:</label>
                <input 
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(e.target.value)} 
                    placeholder="e.g. 100"
                    required
                />

                <label>Origin Planet:</label>
                <select value={planet} onChange={handlePlanetChange}>
                    {Object.keys(speciesByPlanet).map((p) => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>

                <label>Species:</label>
                <select value={species} onChange={(e) => setSpecies(e.target.value)}>
                    {(speciesByPlanet[planet] || speciesByPlanet['Other']).map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>

                <button type="submit">Hatch Creatu</button>

            </form>
        </div>
    );
}
