import { NavLink } from "react-router";
import { useState } from "react";
import { UserRound } from "lucide-react";

export default function Nvbar()
{
    const [isOpen, setIsopen] = useState(false);

    return (
        <header className="border-b border-border bg-background">
            <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

                <h1 className="text-2xl font-bold text-foreground">
                    L9aDar
                </h1>

                <div className="flex items-center gap-6">

                    <NavLink
                        to="/search"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-accent text-white rounded-md px-4 py-2"
                                : "text-muted"
                        }
                    >
                        Search
                    </NavLink>

                    <NavLink
                        to="/message"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-accent text-white rounded-md px-4 py-2"
                                : "text-muted"
                        }
                    >
                        Messages
                    </NavLink>

                    <NavLink
                        to="/rommates"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-accent text-white rounded-md px-4 py-2"
                                : "text-muted"
                        }
                    >
                        Roommates
                    </NavLink>
                    
                    <div className="relative">
                        <button type="button"
                                className="bg-forest text-white rounded-full p-2 cursor-pointer"
                                onClick={() => setIsopen(!isOpen)}> 
                                <UserRound size={20}/>
                        </button>
                        {isOpen && (
                            <div className="absolute right-0 mt-2 w-40 bg-surface border border-border rounded-lg p-4">
                                    <p>My profile</p>
                                    <p>Logout</p>

                            </div>
                        )}
                    </div>

                </div>
            </nav>
        </header>
    );
}