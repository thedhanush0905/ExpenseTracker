package org.example.expensetracker.service;

import jakarta.transaction.Transactional;
import org.example.expensetracker.model.Income;
import org.example.expensetracker.repository.IncomeRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;

    public IncomeService(IncomeRepository incomeRepository) {
        this.incomeRepository = incomeRepository;
    }

    public Income addIncome(Income income, String email) {
        income.setUserEmail(email);
        income.setDate(LocalDate.now());
        return incomeRepository.save(income);
    }

    public List<Income> getIncomes(String email) {
        return incomeRepository.findByUserEmail(email);
    }

    @Transactional
    public void deleteIncome(Long id, String email) {
        incomeRepository.deleteByIdAndUserEmail(id, email);
    }
}
