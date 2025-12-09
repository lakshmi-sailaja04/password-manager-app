import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

const PasswordManager = () => {
  const [websiteName, setWebsiteName] = useState('')
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordList, setPasswordList] = useState([])
  const [searchInput, setSearchInput] = useState('')

  const submitForm = e => {
    e.preventDefault()

    const newItem = {
      id: uuidv4(),
      websiteName,
      userName,
      password,
    }
    setPasswordList(prev => [...prev, newItem])
    setWebsiteName('')
    setPassword('')
    setUserName('')
  }
  const onDeletePassword = id => {
    setPasswordList(prevList => prevList.filter(item => item.id !== id))
  }
  const filteredList = passwordList.filter(each =>
    each.websiteName.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="bg">
      <div className="heading-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png "
          alt="app logo"
          className="app-logo"
        />
      </div>
      <div className="top-container">
        <form className="container" onSubmit={submitForm}>
          <h1 className="sub-heading">Add New Password</h1>
          <div className="item-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
              alt="website"
              className="logo"
            />
            <input
              type="text"
              className="input-field"
              placeholder="Enter Website"
              value={websiteName}
              onChange={e => setWebsiteName(e.target.value)}
            />
          </div>
          <div className="item-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
              alt="username"
              className="logo"
            />
            <input
              type="text"
              className="input-field"
              placeholder="Enter Username"
              value={userName}
              onChange={e => setUserName(e.target.value)}
            />
          </div>
          <div className="item-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
              alt="password"
              className="logo"
            />
            <input
              type="password"
              className="input-field"
              placeholder="Enter Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button className="btn" type="submit">
            Add
          </button>
        </form>
        <div className="top-img-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png "
            alt="password manager"
            className="top-img"
          />
        </div>
      </div>
      <div className="bottom-container">
        <div className="header-section">
          <div className="passwords-header">
            <h1 className="sub-heading">Your Passwords</h1>
            <p className="count">{passwordList.length}</p>
          </div>
          <div className="search-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png "
              alt="search"
              className="search-icon"
            />
            <input
              type="search"
              placeholder="Search"
              className="search-input"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
            />
          </div>
        </div>
        <hr />
        <div className="show-password-container">
          <input
            type="checkbox"
            id="show-password"
            className="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(prev => !prev)}
          />
          <label htmlFor="show-password" className="showpassword">
            Show Passwords
          </label>
        </div>
        <ul
          className={`passwords-list ${
            passwordList.length === 0 ? 'center-content' : ''
          }`}
        >
          {filteredList.length > 0 ? (
            filteredList.map(each => (
              <PasswordItem
                key={each.id}
                details={each}
                showPassword={showPassword}
                deleteItemPassword={onDeletePassword}
              />
            ))
          ) : (
            <div className="no-passwords">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="no-passwords-img"
              />
              <p className="no-passwords-text">No Passwords</p>
            </div>
          )}
        </ul>
      </div>
    </div>
  )
}
export default PasswordManager
