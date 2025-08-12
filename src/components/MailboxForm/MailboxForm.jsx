import { useNavigate } from "react-router"

const MailboxForm = (props) => {
    const navigate = useNavigate()

    function handelSubmit(event) {
        event.preventDefault()
        props.addBox(event)
        navigate('/mailboxes')
    }

    return (
        <>
            <h1>MailBox Form</h1>
            <form onSubmit={handelSubmit}>

                <label>Enter a boxholder:</label>
                <input value={props.newMailbox.boxOwner} name='boxOwner' onChange={props.handelChange}></input>

                <label> Select a box size</label>
                <select value={props.newMailbox.boxSize} name='boxSize' onChange={props.handelChange}>
                    <option value=''> Select size</option>
                    <option value='small' >Small</option>
                    <option value='medium' >Medium</option>
                    <option value='large' >Large</option>
                </select>

                <button type="submit">Submit</button>

            </form>
        </>
    )
}
export default MailboxForm