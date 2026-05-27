import useState from 'react';
interface ButtonProps {
    text: string| number| boolean;  //Defining the type of the 'text' prop
}
const MyButton: React.FC<ButtonProps> = (props) => {  //TypeScript syntax for defining a functional component
    return (
        <button>{props.text}</button>
    ) 
}

export default MyButton;