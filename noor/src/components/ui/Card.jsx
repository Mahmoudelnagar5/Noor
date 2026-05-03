const Card = ({ children, className = '', onClick, hover = true }) => {
    return (
        <div
            className={`bg-noor-card rounded-card p-4 border border-noor-border ${hover ? 'card-hover cursor-pointer' : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

export default Card;