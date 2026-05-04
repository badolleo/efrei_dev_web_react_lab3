import './../styles/card.css';

export const Card = ({ title, description, id, imageUrl }: { title: string; description: string; id: number, imageUrl: string }) => {
    return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', margin: '10px', width: '200px' }}>
        
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
    );
};