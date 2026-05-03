import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-noor-bg" dir="rtl">
            <Sidebar />
            <main className="mr-72 p-4 lg:p-8 min-h-screen transition-all duration-300">
                {children}
            </main>
        </div>
    );
};

export default Layout;