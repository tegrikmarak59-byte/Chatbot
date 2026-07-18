import RobotProfileImage from '../assets/bot.jpg';
import UserProfileImage from '../assets/user.jpg';
import './ChatMessage.css';
export function ChatMessage ({ sender, message }) {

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
                <img src={RobotProfileImage} />
            )}
            <div className="chat-message-text">
                {message}
            </div>
            {sender === "user" && (
                <img src={UserProfileImage} />
            )}
        </div>
    );
}
