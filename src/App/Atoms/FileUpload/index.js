const FileUpload = (props) => {
    const {
        name,
        onChange,
        id } = props

    return (
        <input name={name || id} id={name || id} onChange={onChange} type="file" />
    )
}

export default FileUpload;