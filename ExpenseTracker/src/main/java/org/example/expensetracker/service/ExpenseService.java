package org.example.expensetracker.service;

import jakarta.transaction.Transactional;
import org.example.expensetracker.model.Expense;
import org.example.expensetracker.repository.ExpenseRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;


import java.time.LocalDate;
import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public Expense addExpense(Expense expense, String email) {
        expense.setUserEmail(email);
        expense.setDate(LocalDate.now());
        return expenseRepository.save(expense);
    }

    public List<Expense> getExpenses(String email) {
        return expenseRepository.findByUserEmail(email);
    }

    @Transactional
    public void deleteExpense(Long id, String email) {
        expenseRepository.deleteByIdAndUserEmail(id, email);
    }

}
