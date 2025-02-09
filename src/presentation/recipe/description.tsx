interface DescriptionProperties {
    description: string, 
    setDescription: (description: string) => void;
}

const Description = (props: DescriptionProperties) => {
    const { description, setDescription } = props;
    
    return (
        <>
            <div>Description</div>
            <textarea
                style={{width: '100%'}}
                rows={4}
                placeholder="Add a comment"
                value={description}
                onChange={(e) => setDescription(e.target.value)} 
            />
        </>
        
    )
}

export default Description;