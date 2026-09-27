// style
import './App.css'
import { useState } from 'react'
// components
import Navbar from './components/navbar/navbar'
import Footer from './components/footer/Footer'
import UserList from './components/userList/userList'
import NewUser from './components/newuser/NewUser'


function App() {
  const [showModal, setShowModal] = useState(false)
  const [users, setUsers] = useState([])

  // delete user
  const deleteUser = (id) => {
    setUsers((prev) => {
      return prev.filter((user) => {
        return user.id !== id
      })
    })
  }

  // add user
  const addUser = (user) => {
    setUsers((prev) => {
      return [...prev, user]
    })
    setShowModal(false)
  }
  

  // overlay
  const closeModal = (e) => {
    if (e.target.className === 'overlay') setShowModal(false)
    if (e.keyCode === 27) setShowModal(false)
  }
  return (
    <div onClick={closeModal} onKeyDown={closeModal} className='App'>
      <Navbar usersLenght={users.length}/>
      <main>
        <div className="no-users">
          {users.length === 0 && <h2>No Users</h2>}
        </div>
        <UserList users={users} deleteUser={deleteUser}/>
      </main>
      {showModal && <NewUser addUser={addUser}/>}
    <button onClick={() => setShowModal(true)} className='create-user'>Create User</button>
      <Footer/>
    </div>
  )
}

export default App
