import Nvbar from "../components/Navbar";
import Footer from "../components/Foter";

export default function Mainlayout({ children })
{
    return (
        <div className="flex min-h-screen flex-col">
            <Nvbar/>

            <main className="flex-1">
                {children}
            </main>

            <Footer/>
        </div>
    );
}