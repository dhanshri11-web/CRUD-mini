import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes ,Route} from 'react-router-dom';
import Book_disp from './Book_disp';
import Nav_bar from './Nav_bar';

function App() {
  return (
    <>
    <BrowserRouter>
    <Nav_bar/>
    <Routes>
      <Route path='/' element={<Book_disp/>}/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
