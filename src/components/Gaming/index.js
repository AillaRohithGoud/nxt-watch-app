import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'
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

class Gaming extends Component {
  state = {videos: [], status: apiStatus.initial}

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: apiStatus.loading})
    const token = Cookies.get('jwt_token')
    const response = await fetch('https://apis.ccbp.in/videos/gaming', {
      headers: {Authorization: `Bearer ${token}`},
    })
    if (response.ok) {
      const data = await response.json()
      const formatted = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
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
                data-testid="gaming"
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
                    <SiYoutubegaming
                      style={{fontSize: '28px', color: '#ff0000'}}
                    />
                  </div>
                  <h1
                    style={{
                      color: isDarkTheme ? '#ffffff' : '#212121',
                      margin: 0,
                    }}
                  >
                    Gaming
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
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '16px',
                      }}
                    >
                      {videos.map(video => (
                        <li key={video.id} style={{width: '160px'}}>
                          <Link
                            to={`/videos/${video.id}`}
                            style={{textDecoration: 'none'}}
                          >
                            <img
                              src={video.thumbnailUrl}
                              alt="video thumbnail"
                              style={{width: '100%', borderRadius: '8px'}}
                            />
                            <p
                              style={{
                                color: isDarkTheme ? '#ffffff' : '#212121',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                margin: '8px 0 4px',
                              }}
                            >
                              {video.title}
                            </p>
                            <p
                              style={{
                                color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                fontSize: '12px',
                                margin: 0,
                              }}
                            >
                              {video.viewCount} Watching Worldwide
                            </p>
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

export default Gaming
