import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ItemListing from './itemList/itemListing';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import InfoIcon from '@mui/icons-material/Info';
import ResponsiveAppBar from './header/header';
import Footer from './footer/footer';


function App() {
  const [value, setValue] = useState(0)

  return (
  
  <>
    <ResponsiveAppBar/>
  <ItemListing/>
  
{/* <Footer/> */}
  </>
  )
}

export default App

