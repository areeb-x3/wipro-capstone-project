-- Wipro Capstone Project - MySQL Database Initialization Script
-- Run with: mysql -u root -p < database/init.sql
-- Note: Spring Boot services also auto-create these databases and tables via Hibernate ddl-auto=update.

-- =========================================================
-- 1. Auth Service Database (auth_db)
-- =========================================================
CREATE DATABASE IF NOT EXISTS auth_db;
USE auth_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL,
    displayname VARCHAR(255),
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'STUDENT',
    phone VARCHAR(50),
    PRIMARY KEY (id)
);

-- =========================================================
-- 2. Course Service Database (course_db)
-- =========================================================
CREATE DATABASE IF NOT EXISTS course_db;
USE course_db;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(255),
    description VARCHAR(2000),
    duration VARCHAR(255),
    trainer VARCHAR(255),
    fee DOUBLE,
    PRIMARY KEY (id)
);

-- Seed sample courses (only if table is empty)
INSERT INTO courses (title, category, description, duration, trainer, fee)
SELECT * FROM (
    SELECT 'Java Full Stack with Spring Boot' AS title,
           'Backend' AS category,
           'Master Core Java, Spring Boot microservices, REST APIs, and Spring Data JPA with MySQL.' AS description,
           '8 Weeks' AS duration,
           'Rajesh Sharma' AS trainer,
           4999 AS fee
    UNION ALL
    SELECT 'React.js Modern Frontend Development',
           'Frontend',
           'Build responsive single-page applications using React components, hooks, React Router, and Axios.',
           '6 Weeks',
           'Ananya Verma',
           3999
    UNION ALL
    SELECT 'MySQL & Database Design Essentials',
           'Database',
           'Learn relational database modeling, SQL queries, indexing, transactions, and JPA integration.',
           '4 Weeks',
           'Vikram Nair',
           2499
    UNION ALL
    SELECT 'Microservices Architecture & Security',
           'Architecture',
           'Design scalable microservices with JWT authentication, role-based access control, and inter-service REST calls.',
           '6 Weeks',
           'Priya Iyer',
           5499
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM courses LIMIT 1);

-- =========================================================
-- 3. Enrollment Service Database (enrollment_db)
-- =========================================================
CREATE DATABASE IF NOT EXISTS enrollment_db;
USE enrollment_db;

CREATE TABLE IF NOT EXISTS enrollments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    enrollment_date DATE,
    status VARCHAR(50),
    PRIMARY KEY (id),
    UNIQUE KEY uk_student_course (student_id, course_id)
);
