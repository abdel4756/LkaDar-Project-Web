
import {NavLink} from 'react-router'

export default function Nvbar()
{
    return(
        <header className="border-b border-border bg-background">
            <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
                <h1 className="text-2xl font-bold text-primary">L9aDar</h1>
                <div className="flex items-center gap-6 text-primary">
                    <NavLink to="/search"
                            className={({isActive}) =>
                            isActive
                                ? "bg-primary text-white rounded-md px-4 py-2"
                                : "text-muted"}>

                                Search 
                    </NavLink>
                
                    <NavLink to="/message" className={({isActive}) =>
                            isActive 
                                ?"bg-primary text-white rounded-md px-4 py-2"
                                :"text-muted"}>
                        Messages
                    </NavLink>

                    <NavLink to="/rommates" className={({isActive}) =>
                            isActive
                                ?"bg-primary text-white rounded-md px-4 py-2"
                                :"text-muted"}>
                        Roommates
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}
