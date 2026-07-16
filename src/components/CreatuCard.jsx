import { Link } from 'react-router-dom';

export default function CreatuCard({ id, name, age, species, planet }) {
    // Helper function to map species name to the image filename
    const getImageUrl = (speciesName) => {
        if (!speciesName) return '';
        
        // Handle special cases and abbreviations found in the public folder
        const specialCases = {
            'Leverene': 'leveradult.png',
            'Mirabilis': 'miraadult.png',
            'Roditore': 'rodiadult.png',
            'Haberisar': 'habiadult.png',
            'Mahina': 'mahina.png', // Doesn't have 'adult'
            'RSTU001': 'rstu1.png',
            'RSTU002': 'rstu2.png',
            'RSTU003': 'rstu3.png',
            'Galta': 'galtaadult.webp', // This one is a webp!
            'Atquati Iubui': 'atquati-iubuiadult.png',
            'Reiflem Iubui': 'reiflem-iubuiadult.png',
            'Relcore Iubui': 'relcore-iubuiadult.png',
            'Scria Iubui': 'scria-iubuiadult.png',
            'Uldavi Iubui': 'uldavi-iubuiadult.png',
        };

        if (specialCases[speciesName]) {
            return `/${specialCases[speciesName]}`;
        }

        // Default convention: lowercase, remove spaces, append 'adult.png'
        const formatted = speciesName.toLowerCase().replace(/ /g, '') + 'adult.png';
        return `/${formatted}`;
    };

    return (
        <div className="creatu-card">
            <img 
                src={getImageUrl(species)} 
                alt={species} 
                style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px' }}
                onError={(e) => { e.target.src = '/kirbot.png'; }} // Fallback if image is missing!
            />
            <h3>{name}</h3>
            <p><strong>Species:</strong> {species}</p>
            <p><strong>Age:</strong> {age}</p>
            <p><strong>Planet:</strong> {planet}</p>
            
            <div className="card-actions">
                <Link to={`/creatu/${id}`}>
                    <button className="info-btn">Details</button>
                </Link>
                <Link to={`/edit/${id}`}>
                    <button className="edit-btn">Edit</button>
                </Link>
            </div>
        </div>
    );
}
