import Booklist from './BookList'
import Product from './Product'
import { Alert } from '/src/components/Alert'
import Button from './Button'

const favBooks = [
  { id: "id-1", name: "JS for beginners" },
  { id: "id-2", name: "React basics" },
  { id: "id-3", name: "React Router overview" }
];

// const messages = [
  
// ]

export default function App() {
  return (
    <>
      <h1>Best selling</h1>
      <Product name="Tacos With Lime" imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?dpr=2&h=480&w=640" price="10.99" />
      <Product name="Burger and Fries" imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?dpr=2&h=480&w=640" price="14.29" />
      <Product name="Waffles" imgUrl="https://images.pexels.com/photos/70499/pexels-photo-70499.jpeg?dpr=2&h=480&w=640" price="16.99" />
      
      <h1>Books of the week</h1>
      <Booklist books={favBooks} />
      <h1>Messages</h1>
      {/* <MessageList messages={messages}>Please update your email!</MessageList> */}
      <Alert variant='info'>Would you like to browse out recommended products?</Alert>
      <Alert variant='error'>There was an error during your last transaction</Alert>
      <Alert variant='success'>Payment received, thank you for your purchase</Alert>
      <Alert variant='warning'>Please updatr your profile contacts information!</Alert>
       <Button variant='primary'>Login</Button>
      <Button variant='secondary'>Follow</Button>
    </>
  );
}

