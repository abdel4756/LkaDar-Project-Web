import { NavLink } from "react-router";

export default function Footer()
{
    return(
        <footer className="border-b border-border bg-background">
            <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between grap-4 px-6 py-5">
                <h3 className="text-2xl font-bold text-primary">L9aDar</h3>
                <div className="flex gap-6 text-primary">
                    <NavLink to="/" className={({isActive}) =>
                        isActive
                            ?"font-bold border-b-2 border-primary"
                            :"text-muted"}>
                        Homes
                    </NavLink>
                    
                    <NavLink to="/rommates" className={({isActive}) =>
                        isActive
                            ?"font-bold border-b-2 border-primary"
                            :"text-muted"}>
                        <button>Roommates</button>
                    </NavLink>
                    <button>ForLandbord</button>
                    <button>About</button>
                    <button>Privacy</button>
                    <button>Terms</button>
                </div>
            </nav>
        </footer>
    );
}