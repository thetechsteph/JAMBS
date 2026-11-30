type InputProps = React.ComponentProps<'input'>

function Input ({ className = '', ...props}: InputProps){
    return <input
    className={`w-full rounded-lg border border-gray-300 px-4 py-2 text-base outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/20 ${className}`}/>
    
}

export default Input