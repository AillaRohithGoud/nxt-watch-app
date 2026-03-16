import {Link} from 'react-router-dom'
import {MdPlaylistAdd} from 'react-icons/md'
import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'

const SavedVideos = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme, savedVideosList}) => (
      <div
        style={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}
      >
        <Header />
        <div style={{display: 'flex', flex: 1}}>
          <Sidebar />
          <div
            data-testid="savedVideos"
            style={{
              flex: 1,
              backgroundColor: isDarkTheme ? '#0f0f0f' : '#f9f9f9',
            }}
          >
            {savedVideosList.length === 0 ? (
              <div style={{textAlign: 'center', padding: '80px 40px'}}>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                  alt="no saved videos"
                  style={{width: '320px', marginBottom: '24px'}}
                />
                <h1 style={{color: isDarkTheme ? '#ffffff' : '#212121'}}>
                  No Saved Videos Found
                </h1>
                <p style={{color: isDarkTheme ? '#94a3b8' : '#616e7c'}}>
                  You can save your videos while watching them
                </p>
              </div>
            ) : (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '24px',
                    backgroundColor: isDarkTheme ? '#181818' : '#f1f1f1',
                  }}
                >
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      backgroundColor: isDarkTheme ? '#0f0f0f' : '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MdPlaylistAdd
                      style={{fontSize: '28px', color: '#ff0000'}}
                    />
                  </div>
                  <h1
                    style={{
                      color: isDarkTheme ? '#ffffff' : '#212121',
                      margin: 0,
                    }}
                  >
                    Saved Videos
                  </h1>
                </div>
                <ul style={{listStyle: 'none', padding: '24px', margin: 0}}>
                  {savedVideosList.map(video => (
                    <li key={video.id} style={{marginBottom: '24px'}}>
                      <Link
                        to={`/videos/${video.id}`}
                        style={{
                          textDecoration: 'none',
                          display: 'flex',
                          gap: '16px',
                        }}
                      >
                        <img
                          src={video.thumbnailUrl}
                          alt="video thumbnail"
                          style={{
                            width: '240px',
                            borderRadius: '8px',
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <p
                            style={{
                              color: isDarkTheme ? '#ffffff' : '#212121',
                              fontWeight: 'bold',
                              margin: '0 0 8px',
                            }}
                          >
                            {video.title}
                          </p>
                          <p
                            style={{
                              color: isDarkTheme ? '#94a3b8' : '#616e7c',
                              margin: '0 0 4px',
                              fontSize: '14px',
                            }}
                          >
                            {video.channelName}
                          </p>
                          <p
                            style={{
                              color: isDarkTheme ? '#94a3b8' : '#616e7c',
                              fontSize: '14px',
                              margin: '0 0 4px',
                            }}
                          >
                            {video.viewCount} views
                          </p>
                          <p
                            style={{
                              color: isDarkTheme ? '#94a3b8' : '#616e7c',
                              fontSize: '14px',
                              margin: 0,
                            }}
                          >
                            {video.publishedAt}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    )}
  </NxtWatchContext.Consumer>
)

export default SavedVideos
