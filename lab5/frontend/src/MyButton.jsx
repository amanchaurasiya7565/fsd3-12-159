import React from 'react'

const MyButton = () => {
    let click = 0;
    const handleClick = () => {
        alert("button Clicked");
        click++;
        console.log("Button Clicked", click)
   }
  return (
      <>
          <h1>❤️❤️Hello meri Jaan❤️❤️</h1>
          <p> Click on the button </p>
          <button onClick={handleClick}>Click me</button>
          <h2>Button Clicked :{click}</h2>
      </>
  )
}

export default MyButton