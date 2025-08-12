import { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from 'react-router'

import NavBar from "./components/NavBar/NavBar"
import MailboxDetails from "./components/MailboxDetails/MailboxDetails"
import MailboxForm from "./components/MailboxForm/MailboxForm"
import MailboxList from "./components/MailboxList/MailboxList"

const App = () => {

  const [mailboxes, setMailboxes] = useState([])
  const [newMailbox, setNewMailbox] = useState({
    boxSize: '',
    boxOwner: ''
  })

  function handelChange(event) {
    setNewMailbox({ ...newMailbox, [event.target.name]: event.target.value })
  }


  const addBox = (event) => {

    event.preventDefault()
    const mailboxToAdd = { _id: mailboxes.length + 1, ...newMailbox }

    setMailboxes([...mailboxes, mailboxToAdd])
  }

  return (

    <>
      <Router>
        <NavBar />
        <Routes>
          <Route path='/' element={<main><h1>Post Office</h1></main>}></Route>
          <Route path='/mailboxes' element={<MailboxList mailboxes={mailboxes} />}></Route>
          <Route path='/new-mailbox' element={<MailboxForm newMailbox={newMailbox} handelChange={handelChange} addBox={addBox} />}></Route>
          <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes} />}></Route>
          <Route path="*" element={<h1>404 Page not found</h1>} />
        </Routes>
      </Router>
    </>
  )

}

export default App