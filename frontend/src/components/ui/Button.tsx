type ButtonProps = React.ComponentProps<'button'> & {
    variant?: 'primary' | 'secondary'| 'danger'
}

function getVariantClass(variant: ButtonProps['variant']){
    switch(variant){
        case 'secondary':
        return 'button-secondary'

        case 'danger':
        return 'button-danger'

        default:
        return 'button-primary'
 }
}

function Button({ children, variant = 'primary', ...props}: ButtonProps){
    return(
        <button className={getVariantClass(variant)} {...props}>
            {children}
        </button>
    )
}

export default Button 