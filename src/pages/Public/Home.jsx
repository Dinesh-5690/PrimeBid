import React from 'react'
import HomeView from '../../components/HomeView'

export default function Home(props) {
  // Pass all props from App.jsx to HomeView, including onListItem
  return <HomeView {...props} />
}
