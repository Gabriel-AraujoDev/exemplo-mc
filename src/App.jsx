import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import StatusBar from './components/StatusBar/StatusBar.jsx'
import GameModes from './components/GameModes/GameModes.jsx'
import Shop from './components/Shop/Shop.jsx'
import News from './components/News/News.jsx'
import Footer from './components/Footer/Footer.jsx'
import './App.scss'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatusBar />
        <GameModes />
        <div className="container">
          <div className="split">
            <Shop />
            <News />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
