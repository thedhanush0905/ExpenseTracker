package org.example.expensetracker.controller;

import org.example.expensetracker.model.Expense;
import org.example.expensetracker.service.ExpenseService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping
    public Expense addExpense(@RequestBody Expense expense,
                              Authentication authentication) {
        String email = authentication.getName();
        return expenseService.addExpense(expense, email);
    }

    @GetMapping
    public List<Expense> getExpenses(Authentication authentication) {
        String email = authentication.getName();
        return expenseService.getExpenses(email);
    }

    @DeleteMapping("/{id}")
    public void deleteExpense(@PathVariable Long id,
                              Authentication authentication) {
        String email = authentication.getName();
        expenseService.deleteExpense(id, email);
    }

}
