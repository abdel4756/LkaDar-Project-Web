

export default function Conversation({conversation})
{ 
    return(
        <div className="flex items-center gap-6 rounded-xl p-3 mt-4">
            <img src={conversation.avatar} alt={conversation.name} 
                className="w-12 h-12 rendoud-full object-cover"/>
            <div className="flex-1">
                <p className="font-semibold">
                    {conversation.name}
                </p>
                <p className="text-sm">
                    {conversation.lastMessage}
                </p>
            </div>
            <span className="text-xs">
                {conversation.time}
            </span>
        </div>
    );
}