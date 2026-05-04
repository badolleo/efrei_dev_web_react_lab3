export const Button = ({ text, onClick, color = "blue" }: { text: string; onClick: () => void; color?: string }) => {

    function action() {
        console.log(`Button clicked: ${text}`);
        onClick();
    }

return (
    <button
    onClick={action}
    style={{ backgroundColor: color, color: 'white', padding: '10px' }}>
            {text}
    </button>
    );
};