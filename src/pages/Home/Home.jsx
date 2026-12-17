import Hero from '../../components/Hero/Hero.jsx'
import StatusBar from '../../components/StatusBar/StatusBar.jsx'
import GameModes from '../../components/GameModes/GameModes.jsx'
import Shop from '../../components/Shop/Shop.jsx'
import './Home.scss'

function Home() {
  return (
    <>
      <Hero />
      <StatusBar />
      <GameModes />
      <div className="container">
        <div className="home-divider">
          <div className="pixel-divider pixel-divider--accent" aria-hidden="true" />
        </div>
        <Shop />
      </div>
    </>
  )
}

export default Home
