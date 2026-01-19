package org.example.expensetracker.repository;

import org.example.expensetracker.model.Income;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IncomeRepository extends JpaRepository<Income, Long> {
    List<Income> findByUserEmail(String userEmail);
    void deleteByIdAndUserEmail(Long id, String userEmail);
}
