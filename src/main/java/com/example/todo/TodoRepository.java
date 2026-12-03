package com.example.todo;

import org.springframework.data.jpa.repository.JpaRepository;

// JpaRepository already gives us save(), findAll(), findById(), deleteById() ...
// so we don't have to write any SQL.
public interface TodoRepository extends JpaRepository<Todo, Long> {
}
