
export default function Messages()
{
    return(
        <div className="flex flex-[600px]">    
            <div className="w-[38%] bg-accent/10 border-border border-r p-6">
                
                <h1 className="text-2xl font-bold text-foredground">
                    Message
                </h1>
                <input type="text" placeholder="search conversations..."
                    className="mt-4 w-full border border-border rounded-lg p-3"/>
                
                <div>
                    <div className="flex items center bg-forest text-white gap-6 rounded-xl p-3 mt-4">
                        <img src="/avatar/yasmine.jpg" alt="Yasmine" 
                            className="w-12 h-12 rendoud-full object-cover"/>
                        <div className="flex-1">
                            <p className="font-semibold">Yasmine Bennani</p>
                            <p className="text-sm text-white/70">Is The studio still available</p>
                        </div>
                    </div>
                    
                    
                    <p>Mehdi Alami</p>
                    <p>Salma Tazi</p>
                </div>
            
            </div>
            
            <div>
                
                <div>
                    <h2>Yasmine Bennani</h2>
                    <p>Active now</p>
                </div>
                <div className="flex-1">
                    <p>Hello! Is the studio still available?</p>
                    <p>hi! Yes, it's currently available</p>
                </div>
                <form>
                    <input type="text" placeholder="Write a message..." />
                    <button type="submet">Send</button>
                </form>
            
            </div>
        </div>
    );

}