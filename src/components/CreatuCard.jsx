import { Link } from 'react-router-dom';

export default function CreatuCard({ id, name, age, species, planet }) {
    return (
        <div className="creatu-card">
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
