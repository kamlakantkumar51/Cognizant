COGNIZANT CAMPUS DRIVE - SQL PYQ (Theory + Queries + Coding Problems)
Source topics: candidate-reported questions (Glassdoor, Scribd, Naukri Code360).
Answers are written for practice; verify syntax for your DB (MySQL/Oracle/SQL Server).

SAMPLE TABLES
employees(emp_id, name, salary, dept_id, join_date, manager_id, gender)
departments(dept_id, dept_name)
orders(order_id, customer_id, order_date, amount)
customers(customer_id, cust_name, city)
students(student_id, name, marks)

=====================================================
SECTION A: THEORY
=====================================================

Q1. Types of SQL commands?
DDL: CREATE, ALTER, DROP, TRUNCATE
DML: INSERT, UPDATE, DELETE
DQL: SELECT
DCL: GRANT, REVOKE
TCL: COMMIT, ROLLBACK, SAVEPOINT

Q2. DELETE vs TRUNCATE vs DROP?
DELETE: removes selected rows, supports WHERE, can be rolled back.
TRUNCATE: removes all rows, faster, usually can't be rolled back.
DROP: removes the entire table including structure.

Q3. Primary key vs Unique key vs Foreign key?
Primary: unique + not null, one per table.
Unique: unique, allows a NULL, many per table.
Foreign: refers to another table's primary key.

Q4. WHERE vs HAVING?
WHERE filters rows before grouping. HAVING filters groups after GROUP BY.

Q5. Types of joins?
INNER, LEFT, RIGHT, FULL, CROSS, SELF.

Q6. Normalization?
1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency. BCNF: every determinant is a candidate key.

Q7. Star vs Snowflake schema?
Star: fact table + denormalized dimensions, faster queries.
Snowflake: normalized dimensions, less space, more joins.

Q8. Index and View?
Index speeds up lookups but slows writes. View is a stored query acting as a virtual table.

Q9. UNION vs UNION ALL?
UNION removes duplicates. UNION ALL keeps them and is faster.

Q10. RANK vs DENSE_RANK vs ROW_NUMBER?
ROW_NUMBER: unique sequence, no ties.
RANK: ties get the same rank, then gaps (1,1,3).
DENSE_RANK: ties get the same rank, no gaps (1,1,2).

=====================================================
SECTION B: BASIC QUERIES
=====================================================

Q11. Maximum salary.
SELECT MAX(salary) FROM employees;

Q12. 2nd highest salary (most reported).
-- Method 1
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
-- Method 2
SELECT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rnk
  FROM employees
) t WHERE rnk = 2;
-- Method 3 (MySQL/PostgreSQL)
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC LIMIT 1 OFFSET 1;

Q13. Nth highest salary.
SELECT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rnk
  FROM employees
) t WHERE rnk = N;

Q14. Employees who joined after 1 Jan 2023.
SELECT * FROM employees WHERE join_date > '2023-01-01';

Q15. Count employees in each department.
SELECT dept_id, COUNT(*) AS total FROM employees GROUP BY dept_id;

Q16. Count employees with salary above 50000.
SELECT COUNT(*) FROM employees WHERE salary > 50000;

Q17. Departments with more than 5 employees.
SELECT dept_id, COUNT(*) FROM employees
GROUP BY dept_id HAVING COUNT(*) > 5;

Q18. Employee name with department name.
SELECT e.name, d.dept_name
FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id;

Q19. Departments with no employees.
SELECT d.dept_name FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;

Q20. Find duplicate names.
SELECT name, COUNT(*) FROM employees
GROUP BY name HAVING COUNT(*) > 1;

Q21. Names starting with 'A'.
SELECT * FROM employees WHERE name LIKE 'A%';

=====================================================
SECTION C: SQL CODING PROBLEMS
=====================================================

P1. Create the table, insert data, and display it.
CREATE TABLE employees (
  emp_id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  salary DECIMAL(10,2),
  dept_id INT,
  join_date DATE,
  manager_id INT,
  gender CHAR(1)
);
INSERT INTO employees VALUES
(1,'Aman',55000,10,'2022-03-15',NULL,'M'),
(2,'Rahul',28000,20,'2023-06-01',1,'M'),
(3,'Priya',72000,10,'2021-01-20',1,'F'),
(4,'Neha',30000,20,'2023-09-10',3,'F');
SELECT * FROM employees;

P2. Employees earning more than their department's average salary.
SELECT e.name, e.salary, e.dept_id
FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees
                  WHERE dept_id = e.dept_id);

P3. Second highest salary in each department.
SELECT dept_id, salary FROM (
  SELECT dept_id, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) rnk
  FROM employees
) t WHERE rnk = 2;

P4. Employees who earn more than their manager.
SELECT e.name AS employee, e.salary, m.name AS manager, m.salary
FROM employees e
JOIN employees m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;

P5. Department with the highest total salary.
SELECT dept_id, SUM(salary) AS total_salary
FROM employees
GROUP BY dept_id
ORDER BY total_salary DESC
LIMIT 1;   -- Oracle: FETCH FIRST 1 ROW ONLY

P6. Customers who have never placed an order.
SELECT c.cust_name FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;

P7. Month-wise total sales for the year 2024.
SELECT MONTH(order_date) AS month, SUM(amount) AS total_sales
FROM orders
WHERE YEAR(order_date) = 2024
GROUP BY MONTH(order_date)
ORDER BY month;
-- Oracle: EXTRACT(MONTH FROM order_date)

P8. Delete duplicate rows using ROW_NUMBER (keep the first).
DELETE FROM employees WHERE emp_id IN (
  SELECT emp_id FROM (
    SELECT emp_id,
           ROW_NUMBER() OVER (PARTITION BY name ORDER BY emp_id) rn
    FROM employees
  ) t WHERE rn > 1
);

P9. Swap gender values ('M' <-> 'F') with a single UPDATE.
UPDATE employees
SET gender = CASE WHEN gender = 'M' THEN 'F'
                  WHEN gender = 'F' THEN 'M' END;

P10. Running (cumulative) total of salary ordered by join date.
SELECT name, join_date, salary,
       SUM(salary) OVER (ORDER BY join_date) AS running_total
FROM employees;

P11. Rank students by marks (ties get the same rank, no gaps).
SELECT name, marks,
       DENSE_RANK() OVER (ORDER BY marks DESC) AS rank_no
FROM students;

P12. Year-wise count of employees joined.
SELECT YEAR(join_date) AS yr, COUNT(*) AS joined
FROM employees
GROUP BY YEAR(join_date)
ORDER BY yr;

P13. Employees who joined in the last 6 months.
SELECT * FROM employees
WHERE join_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH);
-- Oracle: join_date >= ADD_MONTHS(SYSDATE, -6)
-- SQL Server: join_date >= DATEADD(MONTH, -6, GETDATE())

P14. Salary category using CASE.
SELECT name, salary,
  CASE WHEN salary >= 60000 THEN 'High'
       WHEN salary >= 35000 THEN 'Medium'
       ELSE 'Low' END AS category
FROM employees;

P15. Count of employees in each salary band (pivot style).
SELECT
  SUM(CASE WHEN salary < 30000 THEN 1 ELSE 0 END) AS below_30k,
  SUM(CASE WHEN salary BETWEEN 30000 AND 60000 THEN 1 ELSE 0 END) AS mid_band,
  SUM(CASE WHEN salary > 60000 THEN 1 ELSE 0 END) AS above_60k
FROM employees;

P16. City names starting AND ending with a vowel (HackerRank classic).
SELECT DISTINCT city FROM customers
WHERE LOWER(LEFT(city,1)) IN ('a','e','i','o','u')
  AND LOWER(RIGHT(city,1)) IN ('a','e','i','o','u');
-- Oracle: SUBSTR(city,1,1) and SUBSTR(city,-1,1)

P17. Customers with total order amount above 10000, highest first.
SELECT c.cust_name, SUM(o.amount) AS total
FROM customers c JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.cust_name
HAVING SUM(o.amount) > 10000
ORDER BY total DESC;

P18. Find missing employee IDs in a sequence.
SELECT e1.emp_id + 1 AS missing_id
FROM employees e1
WHERE NOT EXISTS (SELECT 1 FROM employees e2
                  WHERE e2.emp_id = e1.emp_id + 1)
  AND e1.emp_id < (SELECT MAX(emp_id) FROM employees);

P19. Top 2 highest-paid employees in each department.
SELECT * FROM (
  SELECT name, dept_id, salary,
         ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) rn
  FROM employees
) t WHERE rn <= 2;

P20. Create a view showing the employee name and department name.
CREATE VIEW emp_dept_view AS
SELECT e.name, d.dept_name
FROM employees e JOIN departments d ON e.dept_id = d.dept_id;

=====================================================
SECTION D: PL/SQL (for Oracle / PL-SQL roles)
=====================================================

Q22. Procedure vs Function?
Function must return a value and can be used in SELECT. Procedure may return values via OUT parameters and is called as a statement.

Q23. What is a cursor?
Pointer to a query's result set. Implicit: auto-created for DML. Explicit: declared by the programmer to process rows one by one.

Q24. What is a trigger?
Code that runs automatically on INSERT/UPDATE/DELETE, e.g. audit logging.

P21. Procedure to raise salary of a department by 10%.
CREATE OR REPLACE PROCEDURE raise_salary(p_dept IN NUMBER) AS
BEGIN
  UPDATE employees SET salary = salary * 1.10 WHERE dept_id = p_dept;
  COMMIT;
END;
/

P22. Function that returns the total salary of a department.
CREATE OR REPLACE FUNCTION dept_total(p_dept IN NUMBER) RETURN NUMBER AS
  v_total NUMBER;
BEGIN
  SELECT SUM(salary) INTO v_total FROM employees WHERE dept_id = p_dept;
  RETURN v_total;
END;
/

=====================================================
TIPS
=====================================================
- Practise first: 2nd/Nth highest salary, joins, GROUP BY + HAVING, duplicates, window functions.
- Be ready to give more than one method for a query.
- Date functions differ per DB (MySQL / Oracle / SQL Server), so state which one you use.
- GenC interviews often mix SQL with Java basics, OOPs and string reversal.
- Practise coding problems on HackerRank SQL, LeetCode Database and SQLZoo.