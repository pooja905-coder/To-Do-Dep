package com.example.todo;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TodoService {

    @Autowired
    private TodoRepository todoRepository;

    // READ: get all todos
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // CREATE: add a new todo
    public Todo addTodo(Todo todo) {
        todo.setId(null);   // make sure the database creates a new row
        return todoRepository.save(todo);
    }

    // UPDATE: change title, description or completed status
    public Optional<Todo> updateTodo(Long id, Todo newData) {
        Optional<Todo> existing = todoRepository.findById(id);

        if (existing.isEmpty()) {
            return Optional.empty();
        }

        Todo todo = existing.get();
        todo.setTitle(newData.getTitle());
        todo.setDescription(newData.getDescription());
        todo.setCompleted(newData.isCompleted());

        return Optional.of(todoRepository.save(todo));
    }

    // DELETE: remove a todo. Returns false if it doesn't exist.
    public boolean deleteTodo(Long id) {
        if (!todoRepository.existsById(id)) {
            return false;
        }
        todoRepository.deleteById(id);
        return true;
    }
}
