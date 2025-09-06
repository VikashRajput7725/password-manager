import { useState } from "react";
import "./index.css";

function App() {
  const [password, setPassword] = useState("");
  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordList, setPasswordList] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();
    if (website && username && password) {
      const newPassword = {
        id: Date.now(),
        website,
        username,
        password,
      };
      setPasswordList([...passwordList, newPassword]);
      setWebsite("");
      setUsername("");
      setPassword("");
    }
  }

  function handleDelete(id) {
    setPasswordList(passwordList.filter((item) => item.id !== id));
  }

  const filteredPasswords = passwordList.filter((eachPassword) =>
    eachPassword.website.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <div className="app-container">
      <img
        className="app-logo"
        alt="app logo"
        src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
      />
      <div className="password-manager-container">
        <div className="add-password-container">
          <form className="form" onSubmit={handleSubmit}>
            <h1 className="add-new-password-heading">Add New Password</h1>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="input-icon"
              />
              <input
                type="text"
                className="input-field"
                placeholder="Enter Website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="input-icon"
              />
              <input
                type="text"
                className="input-field"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="input-icon"
              />
              <input
                type="password"
                className="input-field"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="add-button-container">
              <button type="submit" className="add-button">
                Add
              </button>
            </div>
          </form>
        </div>
        <img
          className="password-manager-lg-image"
          alt="password manager"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
        />
      </div>

      <div className="passwords-container">
        <div className="passwords-header">
          <div className="passwords-count-container">
            <h1 className="your-passwords-heading">Your Passwords</h1>
            <p className="passwords-count">{filteredPasswords.length}</p>
          </div>
          <div className="search-input-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
              alt="search"
              className="search-icon"
            />
            <input
              type="search"
              className="search-input-field"
              placeholder="Search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
        </div>

        <hr className="separator" />

        <div className="show-passwords-container">
          <input
            type="checkbox"
            id="showPasswords"
            className="show-passwords-checkbox"
            checked={showPasswords}
            onChange={() => setShowPasswords(!showPasswords)}
          />
          <label htmlFor="showPasswords" className="show-passwords-label">
            Show Passwords
          </label>
        </div>

        {filteredPasswords.length === 0 ? (
          <div className="no-passwords-container">
            <img
              className="no-passwords-image"
              alt="no passwords"
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
            />
            <p className="no-passwords-text">No Passwords</p>
          </div>
        ) : (
          <ul className="passwords-list">
            {filteredPasswords.map((eachPassword) => (
              <li className="password-item" key={eachPassword.id}>
                <div className="password-item-details">
                  <p className="password-website-initial">
                    {eachPassword.website[0].toUpperCase()}
                  </p>
                  <div className="password-details-container">
                    <p className="password-website">{eachPassword.website}</p>
                    <p className="password-username">{eachPassword.username}</p>
                    {showPasswords ? (
                      <p className="password-password">
                        {eachPassword.password}
                      </p>
                    ) : (
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                        alt="stars"
                        className="stars-image"
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="delete-button"
                  data-testid="delete"
                  onClick={() => handleDelete(eachPassword.id)}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                    alt="delete"
                    className="delete-icon"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
