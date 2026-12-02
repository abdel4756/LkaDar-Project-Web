
import { useNavigate } from "react-router";

export default function Cards({ roomate })
{

    const navigate = useNavigate();

    return (
        <article className="border border-border bg-surface p-5 rounded-xl">
            <div className="flex items-center gap-4">
                <img
                    src={roomate.avatar}
                    alt={roomate.name}
                    className="w-16 h-16 rounded-full object-cover shrink-0"
                />

                <div className="flex-1">
                    <p className="text-xl font-semibold text-foreground">
                        {roomate.name}, {roomate.age}
                    </p>

                    <p className="text-sm text-muted">
                        {roomate.university}
                    </p>
                </div>

                <span className="rounded-lg bg-accent/10 text-accent font-bold px-3 py-2">
                    {roomate.matchscore}%
                </span>
            </div>

            <hr className="border-border my-4"/>

            <div className="flex justify-between gap-4">
                <div>
                    <p className="text-muted">Monthly budget</p>
                    <p className="text-foreground">
                        {roomate.budget} MAD/mo
                    </p>
                </div>

                <div>
                    <p className="text-muted">Location</p>
                    <p className="text-foreground">
                        {roomate.city}
                    </p>
                </div>
            </div>

            <button
                type="button"
                onClick={() => navigate('/rommates/' + roomate.id)}
                className="bg-accent py-3 text-white rounded-lg mt-5 w-full hover:bg-accent/90 transition-colors cursor-pointer"
            >
                View Profile
            </button>
        </article>
    );
}