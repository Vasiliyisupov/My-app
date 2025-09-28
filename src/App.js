import React from 'react';
import './App.css';
import Header from './components/Header';
import Naw from './components/Nawbar';
import Nawbar from './components/Nawbar';
import Profile from './components/Profile';


const App = () => {
  return (
    <div className='app-wrapper'>
      <Header/>
      <Nawbar/>
      <Profile/>
    </div>
  );
}


export default App;
