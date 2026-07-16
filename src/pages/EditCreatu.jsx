import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

export default function EditCreatu() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [species, setSpecies] = useState('');
    const [planet, setPlanet] = useState('Earth');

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

                <label>Species:</label>
                <input type="text" value={species} onChange={(e) => setSpecies(e.target.value)} required />

                <label>Origin Planet:</label>
                <select value={planet} onChange={(e) => setPlanet(e.target.value)}>
                    <option value="Relcore">Relcore</option>
                    <option value="Reiflem">Reiflem</option>
                    <option value="Scria">Scria</option>
                    <option value="Atquati">Atquati</option>
                    <option value="Uldavi">Uldavi</option>
                </select>

                <div className="fancy-btn-wrapper" style={{ marginTop: '20px' }}>
                    <button type="submit" className="fancy-btn group">
                        <div className="fancy-btn-inner">
                            <span className="fancy-btn-text">Save Changes</span>
                        </div>
                    </button>
                </div>
            </form>

            <button onClick={deleteCreatu} style={{ background: 'var(--danger)', color: 'white', marginTop: '20px', width: '100%' }}>
                Release Creatu (Delete)
            </button>
        </div>
    );
}
