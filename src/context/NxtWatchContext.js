import React from 'react'

const NxtWatchContext = React.createContext({
  isDarkTheme: false,
  savedVideosList: [],
  toggleTheme: () => {},
  addToSavedVideos: () => {},
  removeFromSavedVideos: () => {},
})

export default NxtWatchContext
