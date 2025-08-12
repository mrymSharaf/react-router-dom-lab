import { Link } from "react-router"

const MailboxList = ({ mailboxes }) => {

    return (
        <>
            <h1>MailBox List</h1>
            <ul>
                {
                    mailboxes.map((box) => (
                        <li key={box._id} className="mail-box">
                            <Link to={`/mailboxes/${box._id}`}> MailBox {box._id}</Link>
                        </li>
                    ))
                }
            </ul>
        </>
    )

}
export default MailboxList