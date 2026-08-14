package net.javaguade.todo_management.controller;

import lombok.AllArgsConstructor;
import net.javaguade.todo_management.dto.TodoDto;
import net.javaguade.todo_management.service.TodoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin("*")
@RestController
@RequestMapping("api/todos")
@AllArgsConstructor
public class TodoController {
    private TodoService todoService;

    //Build Add todo Rest api
    @PostMapping
    public ResponseEntity<TodoDto> addTodo(@RequestBody TodoDto todoDto) {
       TodoDto savedTodo = todoService.addTodo(todoDto);
       return new ResponseEntity<>(savedTodo, HttpStatus.CREATED);
    }

    //Build Get todo Rest Api
  @GetMapping("{id}")
    public ResponseEntity<TodoDto> getTodo(@PathVariable("id") Long todoId) {
      TodoDto todoDto = todoService.getTodo(todoId);
      return new ResponseEntity<>(todoDto, HttpStatus.OK);
  }
         //Build Get All todo Rest Api

      @GetMapping
      public ResponseEntity<List<TodoDto>> getAllTodos(){
          List<TodoDto> todos = todoService.getAllTodos();
          return new ResponseEntity<>(todos, HttpStatus.OK);
      }

      //Build Update todo Rest Api
    @PutMapping("{id}")
      public ResponseEntity<TodoDto> updateTodo(@RequestBody TodoDto todoDto,@PathVariable("id") Long todoId) {
        TodoDto updatedTodo = todoService.updateTodo(todoDto, todoId);
      return ResponseEntity.ok(updatedTodo);
      }

      //Build Delete todo Rest Api
    @DeleteMapping("{id}")
     public ResponseEntity<String> deleteTodo(@PathVariable("id") Long todoId) {
        todoService.deleteTodo(todoId);
        return ResponseEntity.ok("Todo Deleted successfully");
     }

     //Build Completed todo Rest Api
    @PatchMapping("{id}/complete")
    public ResponseEntity<TodoDto> completeTodo(@PathVariable("id") Long todoId) {
        TodoDto updatedTodo = todoService.completeTodo(todoId);
        return ResponseEntity.ok(updatedTodo);
    }

    //Build InComplete todo Rest Api
    @PatchMapping("{id}/in-complete")
    public ResponseEntity<TodoDto> inComplete(@PathVariable("id") Long todoId) {
     TodoDto updatedTodo =   todoService.inCompleteTodo(todoId);
        return ResponseEntity.ok(updatedTodo);
    }
    }

