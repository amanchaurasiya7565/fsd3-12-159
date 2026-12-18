# Frontend using React 
## Create React Project
```
1. cd frontend #goto frontend folder (should be small case) folder
2. npm create vite@latest  # press y if asked to install 
3. press . to as project name
4. select react as framework
5. Select JavaScript as variant 
6. Select Eslint as Linter 
7. Select Yes and continue
```

## Add Tailwind CSS for ui
```
1. goto https://tailwind.com/ and ckick on get started 
2. install by 
npm.install.tailwindcss @tailwindcss/vite
3. open vite.config.js then add dependency as below 
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    
    tailwindcss(),

  ],
})
4. open src/index.css and remove alll contents then paste @import "tailwindcss"; as first line

```
# Flow of Rendering
```
index.html ->  main.jsx ->  render App component from App.jsx
```


# Creating a react Sample App
- run the command npm create vite@latest
- change the title of the index.html, the whole page resets
- inside the main.jsx->createRoot(document.getElementById('root')).render(   
    <App />
)

# React Components

1. js function that must return html contents
2. file must be saved with .jsx
3. filename must start with capital letter eg. App,
Book, User, Product, ProductList
4. component must be render as html tags 
eg <App/> </Book>, <User/> <Product/> <ProductList/>
5. must be closed during rendering

## Hooks 
UseState- it will return two state 
1. variable
2. function
The function can be used to update the variable value.
It is a function that is available in react and it takes default value of variable.

## useState()
It is a function of react package that will manage page state.State means update on page(html) of any thing like button click, validation error, variable value change etc.
It returns two things-
- A variable 
- A function 
example -
 `const[isLogin,setLogin]=useState(false);`

`const [count,setCount]=useState(0)`

`const[products,setProducts]=useState([])`
`const[error,setError]=useState;`
`const[loading,setLoading]=useState(false)`

- app->productList->product

## useEffect 
it is a functoin that will automatically execute some code after page load  it also contains a dependency array that will tell how many times use effect eill be execute if it is blank then it excute only ones 
