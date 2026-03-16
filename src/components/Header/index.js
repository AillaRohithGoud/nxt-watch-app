import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {FaMoon} from 'react-icons/fa'
import {FiSun} from 'react-icons/fi'
import NxtWatchContext from '../../context/NxtWatchContext'

class Header extends Component {
  onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/login')
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme, toggleTheme}) => (
          <nav
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0 24px',
              height: '60px',
              backgroundColor: isDarkTheme ? '#212121' : '#ffffff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              position: 'sticky',
              top: 0,
              zIndex: 100,
            }}
          >
            <Link to="/">
              <img
                src={
                  isDarkTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                }
                alt="website logo"
                style={{height: '32px'}}
              />
            </Link>

            <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
              <button
                type="button"
                data-testid="theme"
                onClick={toggleTheme}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
                  color: isDarkTheme ? '#ffffff' : '#212121',
                }}
              >
                {isDarkTheme ? <FiSun /> : <FaMoon />}
              </button>

              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
                style={{height: '32px', borderRadius: '50%'}}
              />

              <Popup
                modal
                trigger={
                  <button
                    type="button"
                    style={{
                      backgroundColor: 'transparent',
                      border: `1px solid ${
                        isDarkTheme ? '#ffffff' : '#3b82f6'
                      }`,
                      color: isDarkTheme ? '#ffffff' : '#3b82f6',
                      padding: '6px 16px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                    }}
                  >
                    Logout
                  </button>
                }
                className="popup-content"
              >
                {close => (
                  <div
                    style={{
                      backgroundColor: isDarkTheme ? '#212121' : '#ffffff',
                      padding: '32px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      width: '320px',
                    }}
                  >
                    <p
                      style={{
                        color: isDarkTheme ? '#ffffff' : '#1e293b',
                        marginBottom: '24px',
                        fontSize: '16px',
                      }}
                    >
                      Are you sure, you want to logout
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        gap: '16px',
                        justifyContent: 'center',
                      }}
                    >
                      <button
                        type="button"
                        onClick={close}
                        style={{
                          padding: '8px 24px',
                          border: '1px solid #94a3b8',
                          backgroundColor: 'transparent',
                          color: isDarkTheme ? '#ffffff' : '#1e293b',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={this.onClickLogout}
                        style={{
                          padding: '8px 24px',
                          backgroundColor: '#4f46e5',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                )}
              </Popup>
            </div>
          </nav>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default withRouter(Header)
