const Badge = ({ children, variant = 'default', className = '' }) => {
    const variants = {
        default: 'bg-primary/10 text-primary',
        success: 'bg-green-100 text-green-700',
        warning: 'bg-yellow-100 text-yellow-700',
        danger: 'bg-red-100 text-red-700',
        accent: 'bg-accent/10 text-accent',
        makki: 'bg-orange-100 text-orange-700',
        madani: 'bg-blue-100 text-blue-700',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;