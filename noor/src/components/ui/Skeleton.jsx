const Skeleton = ({ className = '', variant = 'text' }) => {
    const variants = {
        text: 'h-4 w-full',
        card: 'h-32 w-full rounded-card',
        circle: 'h-12 w-12 rounded-full',
        rectangle: 'h-24 w-full rounded-lg',
    };

    return (
        <div className={`animate-pulse bg-noor-border ${variants[variant]} ${className}`}></div>
    );
};

export default Skeleton;