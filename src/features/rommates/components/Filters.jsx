import { useState } from "react";

export default function Filter({ onSearch })
{
    const [budget, setBudget] = useState("");
    const [city, setCity] = useState("");
    const [matchscore, setMatchscore] = useState("0");

    function Resethandler()
    {
        setBudget("");
        setCity("");
        setMatchscore("0");

        onSearch({
            city: "",
            budget: "",
            matchscore: "0",
        });
    }

    function handlersubmit(event)
    {
        event.preventDefault();
        onSearch({city, budget, matchscore});
    }

    return (
        <form onSubmit={handlersubmit} className="mt-6 flex flex-col gap-5 border rounded-xl border-border bg-surface p-6">

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                <div className="flex flex-col gap-2">
                    <label htmlFor="city" className="text-sm font-medium text-foreground">
                        City / University
                    </label>

                    <input
                        type="text"
                        id="city"
                        placeholder="Rabat, Um6p..."
                        value={city}
                        onChange={(event) => setCity(event.target.value)}
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none
                                   focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-sm font-medium text-foreground">
                        Max Budget
                    </label>

                    <input
                        type="number"
                        id="budget"
                        min="0"
                        placeholder="3500 MAD"
                        value={budget}
                        onChange={(event) => setBudget(event.target.value)}
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none
                                   focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="match" className="text-sm font-medium text-foreground">
                        Compatibility
                    </label>

                    <select
                        id="match"
                        value={matchscore}
                        onChange={(event) => setMatchscore(event.target.value)}
                        className="w-full rounded-lg border border-border bg-surface
                                   px-4 py-3 text-sm text-foreground outline-none
                                   focus:border-accent focus:ring-1 focus:ring-accent cursor-pointer"
                    >
                        <option value="0">All matches</option>
                        <option value="80">80%</option>
                        <option value="90">90%</option>
                        <option value="95">95%</option>
                    </select>
                </div>

            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">

                <button
                    type="submit"
                    onClick={() => onSearch({ city, budget, matchscore })}
                    className="bg-accent text-white px-6 py-3 text-sm font-medium rounded-lg
                               cursor-pointer transition-colors hover:bg-accent/90"
                >
                    Search Matches
                </button>

                <button
                    type="button"
                    onClick={Resethandler}
                    className="cursor-pointer rounded-lg border border-border px-6 py-3
                               text-foreground font-medium text-sm transition-colors hover:bg-background"
                >
                    Reset Filters
                </button>

            </div>
        </form>
    );
}