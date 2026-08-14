import React, { useEffect, useState } from 'react'
import { completeTodo, deleteTodo, getAllTodos, unCompleteTodo } from '../services/TodoService'
import { useNavigate } from 'react-router-dom';

function ListTodoComponent() {
   
 const navigate = useNavigate();
   
    useEffect(() => {
     listTodos();
    }, [])

    function listTodos() {
            getAllTodos().then((response) => {
                setTodos(response.data);
            }).catch(error => {
                console.error(error);
            })
    }

    function addNewTodo() {
          navigate('/add-todo');
    }

    function updateTodo(id){
        console.log(id)
        navigate(`/update-todo/${id}`);
    }

  function removeTodo(id){
    deleteTodo(id).then((response)  =>{
        listTodos();
    }).catch(error =>{
        console.error(error);
    })
  }

  function markCompleteTodo(id){
     completeTodo(id).then((response) =>{
        listTodos();
     }).catch(error =>{
        console.error(error);
     })
  }

  function unmarkCompleteTodo(id){
      unCompleteTodo(id).then((response) =>{
        listTodos();
      }).catch(error =>{
        console.error(error);
      })
  }

    const [todos, setTodos] = useState([])

  return (
    <div className='container'>
        <h2 className='text-center'>Todo List</h2>
         <button className='btn btn-primary mb-2' onClick={addNewTodo}>Add Todo</button>
        <table className='table table-bordered table-striped'>
            <thead>
                <tr>
                    <th>Todo Title</th>
                    <th>Todo Description</th>
                    <th>Todo Completed</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    todos.map(todo => 
                        
                            <tr key={todo.id}>
                                <td>{todo.title}</td>
                                <td>{todo.description}</td>
                                <td>{todo.completed ? 'Yes' : 'No'}</td>
                                <td>
                                    <button className='btn btn-info' onClick = {() => updateTodo(todo.id)}>Update</button>
                                    <button className='btn btn-danger' onClick = {() => removeTodo(todo.id)} style = {{marginLeft: '10px'}}>Delete</button>
                                     <button className='btn btn-success' onClick = {() => markCompleteTodo(todo.id)} style = {{marginLeft: '10px'}}>Complete</button>
                                     <button className='btn btn-warning' onClick = {() => unmarkCompleteTodo(todo.id)} style = {{marginLeft: '10px'}}>in Complete</button>
                                </td>
                            </tr>
                        
                    )
                    
                }
                </tbody>
            </table>

    </div>
  )
}

export default ListTodoComponent