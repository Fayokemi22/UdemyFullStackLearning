function Card({ title, description,emoji, showExtra=false }) {
    return (
       <div className="card">
        <div className="card-body">
            <div className="card-title">
                {emoji && <span className="me-2">{emoji}</span>}
                {title}
            </div>

            <p className="card-text">{description}</p>
            {showExtra && (
            
                    <p className="text-muted small">
                     ❤️ you more than anything in the world 'showextra' is true.
                    </p>
               
            )}
        </div>
       </div>
    );
}

export default Card;