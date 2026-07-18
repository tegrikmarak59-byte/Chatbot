const container = document.querySelector(".js-container");
const msgcontainer = document.querySelector(".message-container");

function ChatInput ({ chatMessages, setChatMessages }) {

    const [inputText, setInputText] = React.useState('');

    function saveInputText (event) {
        setInputText(event.target.value);
    }

    function sendMessage () {
        const newChatMessages = [
            ...chatMessages, 
            {
                message: inputText, 
                sender: 'user', 
                id: crypto.randomUUID()
            }
        ];
        setChatMessages(newChatMessages);
        const response = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages, 
            {
                message: response, 
                sender: 'robot', 
                id: crypto.randomUUID()
            }
        ]);
        setInputText('');
    }

    return (
        <div className="chat-input-container">
            <input 
                placeholder="Send a message to Chatbot" 
                size="30" 
                onChange={saveInputText}
                value = {inputText}
            />
            <button
                onClick={sendMessage}
                className="send-button"
            >Send</button>
        </div>
    );
}

function ChatMessage ({ sender, message }) {

    //const { sender, message } = props;
    // const msg = props.message;
    // const sender = props.sender;
    //let imglink = "user.jpg";

    /*
    if(sender === "robot"){
        return (
        <div>
            <img src="bot.jpg" width="50" />
            {message}
        </div>
        );
    }
    */

    return (
        <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
            {sender === "robot" && (
                <img src="bot.jpg" />
            )}
            <div className="chat-message-text">
                {message}
            </div>
            {sender === "user" && (
                <img src="user.jpg" />
            )}
        </div>
    );
}

function ChatMessages ({ chatMessages }) {
    const chatMessagedRef = React.useRef(null);
    React.useEffect(() => {
        const containerElem = chatMessagedRef.current;
        if(containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
        }
    }, [chatMessages]);
    return (
        <div 
        className="chat-messages-container" 
        ref={chatMessagedRef}
        >
            {chatMessages.map((chatMessage) => {
                return (
                <ChatMessage
                    message = {chatMessage.message}
                    sender = {chatMessage.sender}
                    key = {chatMessage.id}
                />
                );
            })}
        </div>
    );

}



function App () {

    const [chatMessages, setChatMessages] = React.useState([]);
    
    return (
        <div className="app-container">
            <ChatMessages
                chatMessages = {chatMessages} 
             />
        
            <ChatInput
                chatMessages = {chatMessages}
                setChatMessages = {setChatMessages}
             />
        
        </div>
    );
}

ReactDOM.createRoot(container).render(<App />);