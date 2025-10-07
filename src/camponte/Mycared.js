import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
function Mycared() {
  return (
    <div style={{ display:'flex', justifyContent:'space-around', marginTop:'50px'}}> 
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://www.benbushlandscapes.com/wp-content/uploads/2016/07/white-lotus.jpg" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://www.fareastflora.com.my/cdn/shop/files/VH01_d0e6c9a6-6c6e-4395-98d7-769ac474b32d.jpg?v=1754875704" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://cdn.shopify.com/s/files/1/1634/9541/files/Lavender_079d15dd-5740-4434-bf4f-51f467abf2c5_1024x1024.png?v=1646353494" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></div>
  )
}

export default Mycared