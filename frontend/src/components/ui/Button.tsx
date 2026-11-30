type ButtonProps = React.ComponentProps<'button'> & {
    variant?: 'primary' | 'secondary'| 'danger'
    size?: 'sm' | 'md' | 'lg'
}

function getVariantClass(variant: ButtonProps['variant']){
    switch(variant){
        case 'secondary':
        return 'bg-gray-200 text-gray-900 hover:bg-gray-300'

        case 'danger':
        return 'bg-red-600 text-white hover:bg-red-700'

        default:
        return 'bg-green-700 text-white hover:bg-green-800                           '
 }
}

function getSizeClass(size: ButtonProps['size']){
    switch(size){
        case 'sm': 
        return 'px-3 py-1.5 text-sm'

        case 'md':
        return 'px-4 py-2 text-base'
        
        case 'lg':
        return 'px-6 py-3 text-lg'
    }
}



function Button({ children, size = 'md', variant = 'primary', ...props}: ButtonProps){
    return(
        <button className= {`rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${getVariantClass(variant)} ${getSizeClass(size)}`}  {...props}>
            {children}
        </button>
    )
}

export default Button 