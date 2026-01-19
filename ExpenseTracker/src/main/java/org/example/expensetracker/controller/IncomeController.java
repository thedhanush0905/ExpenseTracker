package org.example.expensetracker.controller;


import org.example.expensetracker.model.Income;
import org.example.expensetracker.service.IncomeService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incomes")
public class IncomeController {

    private final IncomeService incomeService;

    public IncomeController(IncomeService incomeService) {
        this.incomeService = incomeService;
    }

    @PostMapping
    public Income addIncome(@RequestBody Income income,
                            Authentication authentication) {
        return incomeService.addIncome(income, authentication.getName());
    }

    @GetMapping
    public List<Income> getIncomes(Authentication authentication) {
        return incomeService.getIncomes(authentication.getName());
    }

    @DeleteMapping("/{id}")
    public void deleteIncome(@PathVariable Long id,
                             Authentication authentication) {
        incomeService.deleteIncome(id, authentication.getName());
    }
}
