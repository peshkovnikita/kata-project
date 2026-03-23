import cl from './App.module.scss'
import reactLogo from './assets/react.svg'

function App() {
  return (
    <>
      <h1>Hello!!!</h1>
      <img src={reactLogo} className={cl.framework} alt='React logo' />
    </>
  )
}

export default App
