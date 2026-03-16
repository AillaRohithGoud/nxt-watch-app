import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ReactPlayer from 'react-player'
import {BiLike, BiDislike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'
import styled from 'styled-components'
import Header from '../Header'
import Sidebar from '../Sidebar'
import NxtWatchContext from '../../context/NxtWatchContext'

const apiStatus = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const LikeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  font-weight: bold;
  font-family: 'Roboto', sans-serif;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
`

const DislikeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  font-weight: bold;
  font-family: 'Roboto', sans-serif;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
`

const SaveButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  font-weight: bold;
  font-family: 'Roboto', sans-serif;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
`

class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    status: apiStatus.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.fetchVideoDetails()
  }

  fetchVideoDetails = async () => {
    this.setState({status: apiStatus.loading})
    const {match} = this.props
    const {id} = match.params
    const token = Cookies.get('jwt_token')
    const response = await fetch(`https://apis.ccbp.in/videos/${id}`, {
      headers: {Authorization: `Bearer ${token}`},
    })
    if (response.ok) {
      const data = await response.json()
      const v = data.video_details
      this.setState({
        videoDetails: {
          id: v.id,
          title: v.title,
          videoUrl: v.video_url,
          thumbnailUrl: v.thumbnail_url,
          channelName: v.channel.name,
          channelProfileImageUrl: v.channel.profile_image_url,
          subscriberCount: v.channel.subscriber_count,
          viewCount: v.view_count,
          publishedAt: v.published_at,
          description: v.description,
        },
        status: apiStatus.success,
      })
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  onClickLike = () => {
    this.setState(prev => ({isLiked: !prev.isLiked, isDisliked: false}))
  }

  onClickDislike = () => {
    this.setState(prev => ({isDisliked: !prev.isDisliked, isLiked: false}))
  }

  render() {
    const {videoDetails, status, isLiked, isDisliked} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({
          isDarkTheme,
          savedVideosList,
          addToSavedVideos,
          removeFromSavedVideos,
        }) => {
          const isSaved = savedVideosList.some(v => v.id === videoDetails.id)

          const onClickSave = () => {
            if (isSaved) {
              removeFromSavedVideos(videoDetails.id)
            } else {
              addToSavedVideos(videoDetails)
            }
          }

          return (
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
                  data-testid="videoItemDetails"
                  style={{
                    flex: 1,
                    backgroundColor: isDarkTheme ? '#0f0f0f' : '#f9f9f9',
                    padding: '24px',
                    overflowY: 'auto',
                  }}
                >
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
                        onClick={this.fetchVideoDetails}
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
                    <div>
                      <ReactPlayer
                        url={videoDetails.videoUrl}
                        controls
                        width="100%"
                        style={{marginBottom: '24px'}}
                      />
                      <p
                        style={{
                          color: isDarkTheme ? '#ffffff' : '#212121',
                          fontSize: '18px',
                          fontWeight: 'bold',
                          marginBottom: '8px',
                        }}
                      >
                        {videoDetails.title}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '16px',
                          flexWrap: 'wrap',
                          gap: '12px',
                        }}
                      >
                        <p
                          style={{
                            color: isDarkTheme ? '#94a3b8' : '#616e7c',
                            margin: 0,
                            fontSize: '14px',
                          }}
                        >
                          {videoDetails.viewCount} views •{' '}
                          {videoDetails.publishedAt}
                        </p>
                        <div style={{display: 'flex', gap: '16px'}}>
                          <LikeButton
                            type="button"
                            isActive={isLiked}
                            onClick={this.onClickLike}
                          >
                            <BiLike /> Like
                          </LikeButton>
                          <DislikeButton
                            type="button"
                            isActive={isDisliked}
                            onClick={this.onClickDislike}
                          >
                            <BiDislike /> Dislike
                          </DislikeButton>
                          <SaveButton
                            type="button"
                            isActive={isSaved}
                            onClick={onClickSave}
                          >
                            <MdPlaylistAdd /> {isSaved ? 'Saved' : 'Save'}
                          </SaveButton>
                        </div>
                      </div>
                      <hr
                        style={{
                          borderColor: isDarkTheme ? '#424242' : '#e2e8f0',
                          marginBottom: '16px',
                        }}
                      />
                      <div
                        style={{
                          display: 'flex',
                          gap: '16px',
                          alignItems: 'flex-start',
                        }}
                      >
                        <img
                          src={videoDetails.channelProfileImageUrl}
                          alt="channel logo"
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                          }}
                        />
                        <div>
                          <p
                            style={{
                              color: isDarkTheme ? '#ffffff' : '#212121',
                              fontWeight: 'bold',
                              margin: '0 0 4px',
                            }}
                          >
                            {videoDetails.channelName}
                          </p>
                          <p
                            style={{
                              color: isDarkTheme ? '#94a3b8' : '#616e7c',
                              margin: '0 0 12px',
                              fontSize: '14px',
                            }}
                          >
                            {videoDetails.subscriberCount} subscribers
                          </p>
                          <p
                            style={{
                              color: isDarkTheme ? '#94a3b8' : '#616e7c',
                              fontSize: '14px',
                              margin: 0,
                            }}
                          >
                            {videoDetails.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoItemDetails
