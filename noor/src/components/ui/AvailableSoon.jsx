const AvailableSoon = ({
    title = 'متاح قريباً',
    description = 'نجهز المحتوى حالياً ونضيفه قريباً بإذن الله.',
    className = ''
}) => {
    return (
        <div className={`rounded-2xl border border-dashed border-noor-border bg-noor-card p-6 text-center ${className}`}>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="text-lg">⏳</span>
            </div>
            <h3 className="text-lg font-bold text-noor-text mb-2">{title}</h3>
            <p className="text-sm text-noor-muted">{description}</p>
        </div>
    );
};

export default AvailableSoon;
