import {useState, useEffect} from 'react'
import './index.css'

const PasswordItem = ({details, deleteItemPassword, showPassword}) => {
  const {id, websiteName, userName, password} = details
  const firstLetter = websiteName[0].toUpperCase()
  function deleteItem() {
    deleteItemPassword(id)
  }
  const stars = '*'.repeat(password.length)
  const colors = [
    '#c3caea',
    '#5763a5',
    '#454f84',
    '#0b69ff',
    '#94a3b8',
    '#b6c3ca',
    '#7683cb',
    '#f59e0b',
    '#10b981',
    '#f97316',
    '#14b8a6',
    '#b91c1c',
    '#9ba9eb',
    '#0ea5e9',
    '#64748b',
  ]
  const [bgColor, setBgColor] = useState('')
  useEffect(() => {
    const random = colors[Math.floor(Math.random() * colors.length)]
    setBgColor(random)
  }, [])
  const onDelete = () => {
    deleteItemPassword(id)
  }
  return (
    <li className="item">
      <div className="left-section">
        <div className="person-icon" style={{backgroundColor: bgColor}}>
          {firstLetter}
        </div>
        <div className="details-cont">
          <p>{websiteName}</p>
          <p>{userName}</p>
          {showPassword ? (
            <p>{password}</p>
          ) : (
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
              alt="stars"
              className="stars"
            />
          )}
        </div>
      </div>
      <button className="delete-icon" data-testid="delete" onClick={onDelete}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem
