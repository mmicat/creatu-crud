import { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';

export default function CreateCreatu() {
    // 1. Setup state variables for our form fields
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [species, setSpecies] = useState('');
    const [planet, setPlanet] = useState('Earth'); // Default planet
    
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

                <label>Species:</label>
                <input 
                    type="text" 
                    value={species} 
                    onChange={(e) => setSpecies(e.target.value)} 
                    placeholder="e.g. Aukira"
                    required
                />

                <label>Origin Planet:</label>
                <select value={planet} onChange={(e) => setPlanet(e.target.value)}>
                    <option value="Relcore">Relcore</option>
                    <option value="Reiflem">Reiflem</option>
                    <option value="Scria">Scria</option>
                    <option value="Atquati">Atquati</option>
                    <option value="Uldavi">Uldavi</option>
                </select>

                <div className="fancy-btn-wrapper">
                    <button type="submit" className="fancy-btn group">
                        <div className="fancy-btn-inner">
                            <span className="fancy-btn-text">Hatch Creatu</span>
                        </div>
                    </button>
                </div>

            </form>
        </div>
    );
}
