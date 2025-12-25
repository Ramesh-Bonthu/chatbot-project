import user from '../assets/user.png';
import robot from '../assets/robot.png';

export function ChatMessage({message,sender}){
    return (
        <div className={
            sender === 'user'  
            ? 'chat-message-user' 
            : 'chat-message-robot'
            }>
            {sender === 'robot' && (
                <img src={robot} alt="not coming" className='chat-message-profile' />
            )}
            <div className = "chat-message-text">{message}</div>
            {sender === 'user' && (
                <img src={user} alt="not coming" className='chat-message-profile'/>
            )}
        </div>
    );
}