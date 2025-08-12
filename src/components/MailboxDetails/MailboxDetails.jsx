import { useParams } from "react-router"

const MailboxDetails = ({ mailboxes }) => {

    const { mailboxId } = useParams()
    const selectedMail = mailboxes.find(
        (mailbox) => mailbox._id === Number(mailboxId)
    )

    return (
        <>
            {
                selectedMail
                    ?
                    <>
                        <h1>MailBox {selectedMail._id}</h1>
                        <h3>Details:</h3>
                        <p>box Owner: {selectedMail.boxOwner}</p>
                        <p>box size: {selectedMail.boxSize}</p>
                    </>
                    :
                    <h1>MailBox Not Found</h1>
            }
        </>
    )

}
export default MailboxDetails