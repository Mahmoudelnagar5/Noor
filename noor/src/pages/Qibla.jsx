import useAppStore from '../store/useAppStore';
import useQibla from '../hooks/useQibla';
import QiblaCompass from '../components/qibla/QiblaCompass';
import Card from '../components/ui/Card';

const Qibla = () => {
    const { location } = useAppStore();
    const qiblaData = useQibla(location.lat, location.lng);

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-primary">القبلة</h1>

            {!location.lat ? (
                <Card className="text-center py-8">
                    <p className="text-noor-muted">يرجى تفعيل خدمة الموقع لتحديد اتجاه القبلة</p>
                </Card>
            ) : (
                <>
                    <Card>
                        <QiblaCompass
                            qiblaBearing={qiblaData.qiblaBearing}
                            needleRotation={qiblaData.needleRotation}
                            distance={qiblaData.distance}
                            cardinalDirection={qiblaData.cardinalDirection}
                            permissionGranted={qiblaData.permissionGranted}
                        />
                    </Card>

                    <Card>
                        <h3 className="font-bold mb-3">معلومات</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-noor-muted">الموقع الحالي</span>
                                <span>{location.city || `${location.lat?.toFixed(4)}, ${location.lng?.toFixed(4)}`}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-noor-muted">اتجاه القبلة</span>
                                <span>{qiblaData.qiblaBearing ? `${Math.round(qiblaData.qiblaBearing)}°` : '--'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-noor-muted">الاتجاه</span>
                                <span>{qiblaData.cardinalDirection || '--'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-noor-muted">المسافة إلى مكة</span>
                                <span>{qiblaData.distance ? `${qiblaData.distance.toLocaleString()} كم` : '--'}</span>
                            </div>
                        </div>
                    </Card>
                </>
            )}
        </div>
    );
};

export default Qibla;