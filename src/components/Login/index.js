import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'

const LoginButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
`

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    showError: false,
  }

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onToggleShowPassword = () =>
    this.setState(prev => ({showPassword: !prev.showPassword}))

  onSubmitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify({username, password}),
    })
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({showError: true, errorMsg: data.error_msg})
    }
  }

  render() {
    const {username, password, showPassword, errorMsg, showError} = this.state

    if (Cookies.get('jwt_token') !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <div
            style={{
              minHeight: '100vh',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: isDarkTheme ? '#181818' : '#f9f9f9',
            }}
          >
            <div
              style={{
                backgroundColor: isDarkTheme ? '#0f0f0f' : '#ffffff',
                padding: '40px',
                borderRadius: '8px',
                width: '380px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              }}
            >
              <img
                src={
                  isDarkTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                }
                alt="website logo"
                style={{width: '180px', marginBottom: '30px'}}
              />
              <form onSubmit={this.onSubmitForm}>
                <div style={{marginBottom: '16px'}}>
                  <label
                    htmlFor="username"
                    style={{
                      display: 'block',
                      fontWeight: 'bold',
                      marginBottom: '6px',
                      color: isDarkTheme ? '#ffffff' : '#1e293b',
                      fontSize: '12px',
                    }}
                  >
                    USERNAME
                  </label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={this.onChangeUsername}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '4px',
                      border: '1px solid #cbd5e1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      backgroundColor: isDarkTheme ? '#0f0f0f' : '#ffffff',
                      color: isDarkTheme ? '#ffffff' : '#212121',
                    }}
                  />
                </div>
                <div style={{marginBottom: '16px'}}>
                  <label
                    htmlFor="password"
                    style={{
                      display: 'block',
                      fontWeight: 'bold',
                      marginBottom: '6px',
                      color: isDarkTheme ? '#ffffff' : '#1e293b',
                      fontSize: '12px',
                    }}
                  >
                    PASSWORD
                  </label>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={this.onChangePassword}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '4px',
                      border: '1px solid #cbd5e1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      backgroundColor: isDarkTheme ? '#0f0f0f' : '#ffffff',
                      color: isDarkTheme ? '#ffffff' : '#212121',
                    }}
                  />
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <input
                    id="showPassword"
                    type="checkbox"
                    checked={showPassword}
                    onChange={this.onToggleShowPassword}
                  />
                  <label
                    htmlFor="showPassword"
                    style={{
                      marginLeft: '8px',
                      color: isDarkTheme ? '#ffffff' : '#1e293b',
                      fontSize: '14px',
                    }}
                  >
                    Show Password
                  </label>
                </div>
                {showError && (
                  <p
                    style={{
                      color: '#ff0b37',
                      fontSize: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    *{errorMsg}
                  </p>
                )}
                <LoginButton type="submit">Login</LoginButton>
              </form>
            </div>
          </div>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Login
