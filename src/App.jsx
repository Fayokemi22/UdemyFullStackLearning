import AppHeader from './AppHeader.jsx';
import Navbar from './Navbar.jsx';
import Card from './Card.jsx';
import Button from './Button.jsx';

const username = 'John Doe';
const day = new Date().toLocaleDateString();

function App() {
  const footer = (
    <footer>
      <p>© 2024 My React App</p>
    </footer>
  )
  return (
    <>
      {/* <h1>Hello, React!</h1> */}
      <Navbar />
      <AppHeader />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-4">
            <Card
        title="My Card is right here"
        description="This is a simple card component."
        emoji="😊"
        showExtra={true}
      />
          </div>
          <div className="col-md-4">
            <Card
      title="Another Card is here!!"
      description="This is another simple card component."
      emoji="😢"
      showExtra={false}
      />

          </div>
        </div>
      
        <div className="row justify-content-center mt-4">
          <div className="col-md-8 text-center">
          <Button text="Learn More" variant="primary" />
          <Button text="Delete"  variant="danger" />
          <Button text="Submit"  variant="success" />
          </div>
        </div>
      </div>
      
      <p>Hello, {username}!</p>
      <p>Today is {day}</p>
      {footer}
      
    </>
  );
}

export default App;