import Name from './Name.jsx'
import Price from './Price.jsx'
import Description from'./Description.jsx'
import Image from'./Image.jsx'
import Card from 'react-bootstrap/Card';
import'./App.css'

export default function App() {
  
  const Fname= 'Lisa';
  return (
    <main className="product-page">
      <Card className="product-card shadow-sm">
      <Image/>
      <Card.Body>
        <Name/>
        <Description/>
          <Price/>
        
      </Card.Body>
    </Card>
    <div className="greeting">
      <p> {Fname?`Hello, ${Fname}!`: `Hello, there!`}</p>
      {name && (
          <img
            className="greeting-image"
            src="https://farsimonde.com/hello-goodbye-in-farsi-greeting/"
            alt="nothing"
          />
        )}

    </div>
    </main>
  );
}