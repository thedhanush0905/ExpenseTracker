package org.example.expensetracker.repository;

import org.example.expensetracker.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByUserEmail(String userEmail);
    void deleteByIdAndUserEmail(Long id, String userEmail);
}