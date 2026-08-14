
import './App.css'
import ListTodoComponent from './components/ListTodoComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import TodoComponent from './components/TodoComponent'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <FooterComponent />
    <HeaderComponent />
    <Routes>
      //http://localhsot:8080
          <Route path='/' element={<ListTodoComponent />} />
      //http://localhsot:8080/todos
          <Route path='/todos' element={<ListTodoComponent />} /> 
      //http://localhsot:8080/add-todo
          <Route path='/add-todo' element={<TodoComponent />} />
        //http://localhsot:8080/update-todo/1
          <Route path='/update-todo/:id' element={<TodoComponent />} />
      
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
