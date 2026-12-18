// import MyButton from "./MyButton";

// function Hello() {
//   return (
//     <>
//       <h1> Learning React is Easy</h1>
//       <p>
//         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quasi, quae!
//       </p>
//     </>
//   );

// }
// function Product(props) {
//   return (
//     <>
//       <h2>{props.name}</h2>
//       <h3>{props.price}</h3>
//      <h3>{props.rating}</h3>
//      <h3>{props.review}</h3>
//     </>
//   )
// }

// const User = () => {
//   const data = {
//     name: "Rajesh khanna ",
//     age: 32,
//     isAdmin: false,
//     theme: "dark",
//   };
//   return (
//     <>
//       <h1>Name : {data.name}</h1>
//       <h2>Age : { data.age}</h2>
//     </>
//   )
// }

// const Book = (props)=>  {
//   return (
//     <>
//       <p>Let us C</p>;
//       <h1>Book Name : {props.name}</h1>
//       <h1>Book Price :{props.price}</h1>
//       <h1>Book Author :{props.author}</h1>

//     </>
//   )
// }
// function App() {
//   const item = {
//     name: "Mobile Phone",
//     price: 25000,
//     rating: 4.6,
//     review: 1500,
//   };
//   const item2 = {
//     name: "laptop",
//     price: 250000,
//     rating: 4.9,
//     review: "This is best laptop",
//   };

//   const bookData = [
//     {
//     name: "c++",
//     author: "atrl",
//     price :" 324",
//     },
//     {
//     name: "pyhton",
//     author: "chaiaurcode",
//     price :" 524",
//   },
//     {
//     name: "js",
//     author: "rmrn",
//     price :" 234875",
//   },
//   ]
//   return (
//     <>

//       {/* <h1>hello meri jaan</h1>
//       <Product{...item}/>
//       <Hello />
//       <Book name="let us c" author=" Yashwant " price="355" />
//       <Book {...bookData[0]}/>
//       <Book {...bookData[1]}/>
//       <Book {...bookData[2]}/>
//       <User/>
//       <Product{...item2} /> */}

//       <MyButton/>
//     </>
//   )
// }
// // when any js function return html contents directly , called components
// // components must return html and start with capital letter
// //

// export default App

import React from "react";
import ProductList from "./components/ProductList";
import Login from "./components/Login";
import Login19 from "./components/Login19";
import Registration from "./components/Registration";

const App = () => {
  return <Registration/>;
};

export default App;
