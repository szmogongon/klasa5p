import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hello from "./cwiczenia1/Hello.jsx";
import Greeting from "./cwiczenia1/Greeting.jsx";
import Owoce from "./cwiczenia1/Owoce.jsx";
import Counter from "./cwiczenia1/Counter.jsx";
import UserCard from "./cwiczenia1/UserCard.jsx";

function App() {


  return (
    <>
      <h1>SIEMA KONFI</h1>
      <UserCard imie={"Zbigniwe"} wiek={50} miasto={"Łąmża"}/>
      <img src={viteLogo} alt="czarnuh"/>
      <h5>Witaj w react</h5>

        <Hello/>
        <Greeting imie={"Aro"} wiek={50}/>
        <Greeting imie={"Ryszard"} wiek={90}/>
        <Counter/>
    </>
  )
}

export default App
