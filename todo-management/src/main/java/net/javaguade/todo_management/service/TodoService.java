package net.javaguade.todo_management.service;

import net.javaguade.todo_management.dto.TodoDto;

import java.util.List;

public interface TodoService {
    TodoDto addTodo(TodoDto todoDto);

    TodoDto getTodo(Long id);

    List<TodoDto> getAllTodos();

    TodoDto updateTodo(TodoDto todoDto, long id);

    void deleteTodo(Long id);

    TodoDto completeTodo(Long id);
    TodoDto inCompleteTodo(Long id);
}
