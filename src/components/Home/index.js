import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineSearch, AiOutlineClose} from 'react-icons/ai'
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

class Home extends Component {
  state = {
    videos: [],
    status: apiStatus.initial,
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: apiStatus.loading})
    const {searchInput} = this.state
    const token = Cookies.get('jwt_token')
    const response = await fetch(
      `https://apis.ccbp.in/videos/all?search=${searchInput}`,
      {headers: {Authorization: `Bearer ${token}`}},
    )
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

  onClickSearch = () => this.fetchVideos()

  onKeyDown = e => {
    if (e.key === 'Enter') this.fetchVideos()
  }

  onCloseBanner = () => this.setState({showBanner: false})

  render() {
    const {videos, status, searchInput, showBanner} = this.state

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
                data-testid="home"
                style={{
                  flex: 1,
                  backgroundColor: isDarkTheme ? '#181818' : '#f9f9f9',
                  overflowY: 'auto',
                }}
              >
                {showBanner && (
                  <div
                    data-testid="banner"
                    style={{
                      backgroundImage:
                        'url(https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png)',
                      backgroundSize: 'cover',
                      padding: '32px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div>
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                        style={{width: '140px', marginBottom: '16px'}}
                      />
                      <p style={{color: '#1e293b', marginBottom: '16px'}}>
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </p>
                      <button
                        type="button"
                        style={{
                          border: '1px solid #1e293b',
                          backgroundColor: 'transparent',
                          padding: '8px 16px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                        }}
                      >
                        GET IT NOW
                      </button>
                    </div>
                    <button
                      type="button"
                      data-testid="close"
                      onClick={this.onCloseBanner}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '20px',
                      }}
                    >
                      <AiOutlineClose />
                    </button>
                  </div>
                )}

                <div style={{padding: '24px'}}>
                  <div style={{display: 'flex', marginBottom: '24px'}}>
                    <input
                      type="search"
                      value={searchInput}
                      onChange={e =>
                        this.setState({searchInput: e.target.value})
                      }
                      onKeyDown={this.onKeyDown}
                      placeholder="Search"
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: `1px solid ${
                          isDarkTheme ? '#424242' : '#cbd5e1'
                        }`,
                        backgroundColor: isDarkTheme ? '#181818' : '#ffffff',
                        color: isDarkTheme ? '#ffffff' : '#212121',
                        borderRadius: '4px 0 0 4px',
                        outline: 'none',
                        maxWidth: '400px',
                      }}
                    />
                    <button
                      type="button"
                      data-testid="searchButton"
                      onClick={this.onClickSearch}
                      style={{
                        padding: '8px 16px',
                        border: `1px solid ${
                          isDarkTheme ? '#424242' : '#cbd5e1'
                        }`,
                        backgroundColor: isDarkTheme ? '#313131' : '#f1f5f9',
                        color: isDarkTheme ? '#ffffff' : '#212121',
                        borderRadius: '0 4px 4px 0',
                        cursor: 'pointer',
                      }}
                    >
                      <AiOutlineSearch />
                    </button>
                  </div>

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
                        style={{width: '320px', marginBottom: '24px'}}
                      />
                      <h1 style={{color: isDarkTheme ? '#ffffff' : '#212121'}}>
                        Oops! Something Went Wrong
                      </h1>
                      <p style={{color: isDarkTheme ? '#94a3b8' : '#616e7c'}}>
                        We are having some trouble to complete your request.
                        Please try again.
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

                  {status === apiStatus.success && videos.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px'}}>
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                        alt="no videos"
                        style={{width: '320px', marginBottom: '24px'}}
                      />
                      <h1 style={{color: isDarkTheme ? '#ffffff' : '#212121'}}>
                        No Search Results Found
                      </h1>
                      <p style={{color: isDarkTheme ? '#94a3b8' : '#616e7c'}}>
                        Try different key words or remove search filter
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

                  {status === apiStatus.success && videos.length > 0 && (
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
                        <li key={video.id} style={{width: '280px'}}>
                          <Link
                            to={`/videos/${video.id}`}
                            style={{textDecoration: 'none'}}
                          >
                            <img
                              src={video.thumbnailUrl}
                              alt="video thumbnail"
                              style={{width: '100%', borderRadius: '8px'}}
                            />
                            <div
                              style={{
                                display: 'flex',
                                gap: '12px',
                                marginTop: '8px',
                              }}
                            >
                              <img
                                src={video.channelProfileImageUrl}
                                alt="channel logo"
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  borderRadius: '50%',
                                }}
                              />
                              <div>
                                <p
                                  style={{
                                    color: isDarkTheme ? '#ffffff' : '#212121',
                                    fontWeight: 'bold',
                                    fontSize: '14px',
                                    margin: 0,
                                  }}
                                >
                                  {video.title}
                                </p>
                                <p
                                  style={{
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    fontSize: '12px',
                                    margin: '4px 0 0',
                                  }}
                                >
                                  {video.channelName}
                                </p>
                                <p
                                  style={{
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    fontSize: '12px',
                                    margin: '2px 0 0',
                                  }}
                                >
                                  {video.viewCount} views
                                </p>
                                <p
                                  style={{
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    fontSize: '12px',
                                    margin: '2px 0 0',
                                  }}
                                >
                                  {video.publishedAt}
                                </p>
                              </div>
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

export default Home
