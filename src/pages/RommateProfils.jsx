import { useParams, useNavigate } from "react-router";
import { students } from "../features/rommates/Mockdata";

export default function RoommateProfile()
{
    const param = useParams();
    const navigate = useNavigate();
    const id = param.id;

    const studentfind = students.find((student) => {
        return student.id === Number(id);
    });

    if (!studentfind)
    {
        return <h1>Profile not found</h1>;
    }

    return (
        <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8">

            <button
                type="button"
                onClick={() => navigate("/rommates")}
                className="text-sm font-medium text-accent cursor-pointer hover:underline"
            >
                ← Back to roommates
            </button>

            <header className="flex items-center justify-between mt-8">

                <div className="flex items-center gap-6">

                    <img
                        src={studentfind.avatar}
                        alt={studentfind.name}
                        className="w-32 h-40 rounded-xl object-cover"
                    />

                    <div>
                        <h1 className="text-3xl font-bold text-foreground">
                            {studentfind.name}, {studentfind.age}
                        </h1>

                        <p className="text-muted mt-2">
                            Student at {studentfind.university}
                        </p>

                        <p className="text-muted mt-2">
                            {studentfind.city}, Morocco
                        </p>
                    </div>

                </div>

                <button
                    type="button"
                    className="bg-accent text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-accent/90"
                >
                    Send message
                </button>

            </header>

            <section className="mt-8 bg-surface border border-border rounded-xl p-6">

                <h2 className="text-xl font-semibold">
                    About {studentfind.name}
                </h2>

                <p className="mt-3 text-muted">
                    {studentfind.bio}
                </p>

            </section>

            <section className="mt-8 bg-forest text-white rounded-xl p-6">

                <p className="text-sm text-white/70">
                    Roommate Compatibility
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                    You and {studentfind.name} are {studentfind.matchscore}% compatible
                </h2>

                <p className="mt-2 text-white/80">
                    Discover how well you match with your potential roommate.
                </p>

            </section>

            <div className="mt-8 grid grid-cols-2 gap-6">

                <section className="bg-surface border border-border rounded-xl p-6">

                    <h2 className="text-xl font-semibold">
                        Housing Preferences
                    </h2>

                    <div className="flex justify-between border-b border-border py-4">
                        <p className="text-muted">Target City</p>
                        <p className="font-medium">{studentfind.city}</p>
                    </div>

                    <div className="flex justify-between py-4">
                        <p className="text-muted">Monthly Budget</p>
                        <p className="font-medium">{studentfind.budget} MAD/mo</p>
                    </div>

                </section>

                <section className="bg-surface border border-border rounded-xl p-6">

                    <h2 className="text-xl font-semibold">
                        Lifestyle Attributes
                    </h2>

                    <div className="mt-4 grid grid-cols-2 gap-3">

                        {studentfind.preferences.map((pref) => {
                            return (
                                <div
                                    key={pref}
                                    className="bg-background border border-border rounded-lg p-4"
                                >
                                    <p>{pref}</p>
                                </div>
                            );
                        })}

                    </div>

                </section>

            </div>

        </section>
    );
}