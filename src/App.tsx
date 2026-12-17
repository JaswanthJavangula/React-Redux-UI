
import ListGroup from './components/ListGroup';
function App() {
  let listItems = ["Item 1", "Item 2", "Item 4"];


  const handleItemClick = (item: string) => {
    console.log(item);
  }
  return <ListGroup items={listItems} title={'List Title'} onItemClick={handleItemClick} />
}
export default App;