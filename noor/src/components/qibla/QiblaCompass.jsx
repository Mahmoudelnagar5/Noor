import { Compass } from 'lucide-react';

const QiblaCompass = ({ qiblaBearing, needleRotation, distance, cardinalDirection, permissionGranted }) => {
    return (
        <div className="flex flex-col items-center gap-6 py-8">
            {/* Distance info */}
            {distance && (
                <div className="text-center">
                    <p className="text-noor-muted text-sm">المسافة إلى مكة المكرمة</p>
                    <p className="text-2xl font-bold text-primary">{distance.toLocaleString()} كم</p>
                </div>
            )}

            {/* Compass */}
            <div className="relative w-64 h-64">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-4 border-accent/30"></div>

                {/* Cardinal directions */}
                <div className="absolute inset-0">
                    <span className="absolute top-2 left-1/2 -translate-x-1/2 text-sm font-bold text-noor-muted">ش</span>
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold text-noor-muted">ج</span>
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-sm font-bold text-noor-muted">غ</span>
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm font-bold text-noor-muted">ش</span>
                </div>

                {/* Rotating needle container */}
                <div
                    className="absolute inset-4 rounded-full transition-transform duration-300"
                    style={{ transform: `rotate(${needleRotation}deg)` }}
                >
                    {/* Needle pointing to Qibla */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1/2 bg-gradient-to-b from-accent to-transparent rounded-full"></div>

                    {/* Kaaba icon */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                        🕋
                    </div>
                </div>

                {/* Center point */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 bg-primary rounded-full shadow-lg"></div>
                </div>
            </div>

            {/* Direction info */}
            {qiblaBearing !== null && (
                <div className="text-center">
                    <p className="text-noor-muted text-sm">اتجاه القبلة</p>
                    <p className="text-xl font-bold text-primary">
                        {Math.round(qiblaBearing)}° {cardinalDirection}
                    </p>
                </div>
            )}

            {!permissionGranted && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-btn p-4 text-center">
                    <p className="text-yellow-800 text-sm">
                        يرجى السماح بالوصول إلى مستشعر الاتجاه لتحديد اتجاه القبلة بدقة
                    </p>
                </div>
            )}
        </div>
    );
};

export default QiblaCompass;