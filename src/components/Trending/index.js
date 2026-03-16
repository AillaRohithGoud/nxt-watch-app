import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'
import {Link} from 'react-router-dom'
import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'

const apiStatus = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Trending extends Component {
  state = {videos: [], status: apiStatus.initial}

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: apiStatus.loading})
    const token = Cookies.get('jwt_token')
    const response = await fetch('https://apis.ccbp.in/videos/trending', {
      headers: {Authorization: `Bearer ${token}`},
    })
    if (response.ok) {
      const data = await response.json()
      const formatted = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        channelName: v.channel.name,
        channelProfileImageUrl: v.channel.profile_image_url,
        viewCount: v.view_count,
        publishedAt: v.published_at,
      }))
      this.setState({videos: formatted, status: apiStatus.success})
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  render() {
    const {videos, status} = this.state
    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
            }}
          >
            <Header />
            <div style={{display: 'flex', flex: 1}}>
              <Sidebar />
              <div
                data-testid="trending"
                style={{
                  flex: 1,
                  backgroundColor: isDarkTheme ? '#0f0f0f' : '#f9f9f9',
                }}
              >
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
                    <HiFire style={{fontSize: '28px', color: '#ff0000'}} />
                  </div>
                  <h1
                    style={{
                      color: isDarkTheme ? '#ffffff' : '#212121',
                      margin: 0,
                    }}
                  >
                    Trending
                  </h1>
                </div>

                <div style={{padding: '24px'}}>
                  {status === apiStatus.loading && (
                    <div className="loader-container" data-testid="loader">
                      <Loader
                        type="ThreeDots"
                        color={isDarkTheme ? '#ffffff' : '#3b82f6'}
                        height="50"
                        width="50"
                      />
                    </div>
                  )}
                  {status === apiStatus.failure && (
                    <div style={{textAlign: 'center', padding: '40px'}}>
                      <img
                        src={
                          isDarkTheme
                            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                        }
                        alt="failure view"
                        style={{width: '320px'}}
                      />
                      <h1 style={{color: isDarkTheme ? '#ffffff' : '#212121'}}>
                        Oops! Something Went Wrong
                      </h1>
                      <p style={{color: isDarkTheme ? '#94a3b8' : '#616e7c'}}>
                        We are having some trouble. Please try again.
                      </p>
                      <button
                        type="button"
                        onClick={this.fetchVideos}
                        style={{
                          backgroundColor: '#4f46e5',
                          color: '#ffffff',
                          border: 'none',
                          padding: '10px 24px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          marginTop: '16px',
                        }}
                      >
                        Retry
                      </button>
                    </div>
                  )}
                  {status === apiStatus.success && (
                    <ul style={{listStyle: 'none', padding: 0}}>
                      {videos.map(video => (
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
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Trending
