import developerImage from './image/developerImge.avif'
import './App.css';
import Header from "./components/header/Header.js";
import About from "./components/about/About.js"
import Form from './components/form/Form.js';
import Footer from "./components/footer/Footer.js"
import Card from './components/cards/Card.js';
import Title from './components/title/Title.js';
import Search from './components/search/Search.js';

function App() {
  return (
    <div className="Parent">
      <Header />
      <Title />
      <div className='d-flex'>
        <About />
        <img src={developerImage} alt="Developer" className='developer-image' />
      </div>
      <div className='search-inp'>
        <Search />
      </div>
      <div className='my-cards'>
      <Card />
      <Card />
      <Card />

      </div>
      <Form />
      <br />
      <Footer />
    </div>
  );
}

export default App;
