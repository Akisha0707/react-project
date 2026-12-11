export default function Mailbox({ username, messages }) {
    return (
        <div>
            <p>Hello {username}</p>
            {messages.length > 0 ? (
                <div>
                    <p>You have {messages.length} unred messages</p>
                </div>
            ) : (
                    <p>No unred messages</p>
            )}
        </div>
    );
}