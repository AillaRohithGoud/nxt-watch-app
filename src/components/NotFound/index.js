import NxtWatchContext from '../../context/NxtWatchContext'

const NotFound = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isDarkTheme ? '#181818' : '#f9f9f9',
          textAlign: 'center',
          padding: '40px',
        }}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
          alt="not found"
          style={{width: '320px', marginBottom: '24px'}}
        />
        <h1 style={{color: isDarkTheme ? '#ffffff' : '#212121'}}>
          Page Not Found
        </h1>
        <p style={{color: isDarkTheme ? '#94a3b8' : '#616e7c'}}>
          We are sorry, the page you requested could not be found.
        </p>
      </div>
    )}
  </NxtWatchContext.Consumer>
)

export default NotFound
