import Nvbar from "../components/Navbar";
import Footer from "../components/Foter";
import type { ReactNode } from "react";


type layout ={
    children:ReactNode;
};

export default function Mainlayout({ children }: layout)
{
    return(
        <div className="flex min-h-screen flex-col">
            <Nvbar/>
            <main className="flex-1">
                {children}
            </main>
            <Footer/>
        </div>
    );

}