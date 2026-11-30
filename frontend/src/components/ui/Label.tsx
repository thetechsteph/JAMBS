type LabelProps = React.ComponentProps<'label'>

function Label (props: LabelProps){
    return <label className=" mb-2 block text-sm font-medium text-gray-700" {...props}/>
}

export default Label