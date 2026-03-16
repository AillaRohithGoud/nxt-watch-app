import {Link} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'
import NxtWatchContext from '../../context/NxtWatchContext'

const Sidebar = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => (
      <div
        style={{
          width: '240px',
          minHeight: 'calc(100vh - 60px)',
          backgroundColor: isDarkTheme ? '#212121' : '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px 0',
          position: 'sticky',
          top: '60px',
          flexShrink: 0,
        }}
      >
        <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
          {[
            {to: '/', icon: <AiFillHome />, label: 'Home'},
            {to: '/trending', icon: <HiFire />, label: 'Trending'},
            {to: '/gaming', icon: <SiYoutubegaming />, label: 'Gaming'},
            {
              to: '/saved-videos',
              icon: <MdPlaylistAdd />,
              label: 'Saved videos',
            },
          ].map(item => (
            <li key={item.to}>
              <Link
                to={item.to}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  color: isDarkTheme ? '#ffffff' : '#212121',
                  fontSize: '15px',
                }}
              >
                <span style={{fontSize: '20px'}}>{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div style={{padding: '16px 24px'}}>
          <p
            style={{
              color: isDarkTheme ? '#ffffff' : '#212121',
              fontWeight: 'bold',
              marginBottom: '12px',
            }}
          >
            CONTACT US
          </p>
          <div style={{display: 'flex', gap: '12px', marginBottom: '12px'}}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
              alt="facebook logo"
              style={{width: '32px'}}
            />
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
              alt="twitter logo"
              style={{width: '32px'}}
            />
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
              alt="linked in logo"
              style={{width: '32px'}}
            />
          </div>
          <p
            style={{
              color: isDarkTheme ? '#94a3b8' : '#616e7c',
              fontSize: '13px',
            }}
          >
            Enjoy! Now to see your channels and recommendations!
          </p>
        </div>
      </div>
    )}
  </NxtWatchContext.Consumer>
)

export default Sidebar
