import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

export default function EditCreatu() {
    const { id } = useParams();
    const navigate = useNavigate();

    const speciesByPlanet = {
        'Relcore': ['Berrok', 'Chimby', 'Draymic', 'Gondra', 'Jaaku', 'Leverene', 'Malal', 'Paor', 'Relcore Iubui', 'Vaspi', 'Viarindi', 'Vogar', 'Zenirix'],
        'Scria': ['Cetari', 'Drindian', 'Easero', 'Intes', 'Kayoki', 'Meragon', 'Mirabilis', 'Scria Iubui', 'Uilus', 'Valabex', 'Zaphao'],
        'Reiflem': ['Ardur', 'Aukira', 'Ebilia', 'Feiron', 'Iluvu', 'Kurrabi', 'Meiko', 'Myotis', 'Otachie', 'Reiflem Iubui', 'Roditore', 'Veram'],
        'Atquati': ['Ahea', 'Atquati Iubui', 'Divuin', 'Draqua', 'Goiba', 'Guilbyss', 'Murren', 'Narwi', 'Quelis', 'Sirleon', 'Skaldyr', 'Tesuri'],
        'Uldavi': ['Cyancu', 'Galta', 'Ivik', 'RSTU001', 'RSTU002', 'RSTU003', 'Uldavi Iubui'],
        'Other': ['Aerix', 'Cyid', 'Drachid', 'Eleodon', 'Ezahni', 'Haberisar', 'Iubui', 'Jahra', 'Kioka', 'Liyure', 'Mahina', 'Noctis', 'Omni', 'Saruka', 'Shaefu', 'Wyrae']
    };

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [planet, setPlanet] = useState('Relcore');
    const [species, setSpecies] = useState(speciesByPlanet['Relcore'][0]);

    const handlePlanetChange = (e) => {
        const newPlanet = e.target.value;
        setPlanet(newPlanet);
        
        // Auto-update species to the first valid one if the current species is not on the new planet
        if (!speciesByPlanet[newPlanet]?.includes(species)) {
            setSpecies((speciesByPlanet[newPlanet] || speciesByPlanet['Other'])[0]);
        }
    };

    // 1. Fetch the data to PRE-FILL the form
    useEffect(() => {
        const fetchCreatu = async () => {
            const { data, error } = await supabase
                .from('Creatu')
                .select()
                .eq('id', id)
                .single();
            
            if (data) {
                setName(data.name);
                setAge(data.age);
                setSpecies(data.species);
                setPlanet(data.planet);
            }
        };

        fetchCreatu();
    }, [id]);

    // 2. UPDATE function
    const updateCreatu = async (event) => {
        event.preventDefault();

        const { error } = await supabase
            .from('Creatu')
            .update({ name, age, species, planet })
            .eq('id', id); // Ensure we only update this specific Creatu!

        if (error) {
            console.error("Error updating:", error);
            alert("Something went wrong!");
        } else {
            alert("Creatu updated successfully!");
            navigate('/gallery');
        }
    };

    // 3. DELETE function
    const deleteCreatu = async () => {
        const confirmDelete = window.confirm("Are you sure you want to release this Creatu? This cannot be undone.");
        
        if (confirmDelete) {
            const { error } = await supabase
                .from('Creatu')
                .delete()
                .eq('id', id);

            if (!error) {
                alert("Creatu released!");
                navigate('/gallery');
            }
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left' }}>
            <h1>Edit your Creatu!</h1>
            
            <form onSubmit={updateCreatu}>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                
                <label>Age:</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} required />

                <label>Origin Planet:</label>
                <select value={planet} onChange={handlePlanetChange}>
                    {Object.keys(speciesByPlanet).map((p) => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>

                <label>Species:</label>
                <select value={species} onChange={(e) => setSpecies(e.target.value)}>
                    {speciesByPlanet[planet]?.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>

                <button type="submit" style={{ marginTop: '20px', width: '100%' }}>Save Changes</button>
            </form>

            <button onClick={deleteCreatu} style={{ background: 'var(--danger)', color: 'white', marginTop: '20px', width: '100%' }}>
                Release Creatu (Delete)
            </button>
        </div>
    );
}
