---
course: Database Systems
blueprint_weight: 8.88% (9 items)
theme: System Development
exam_year: 2016 E.C.
source: Adama Science and Technology University — CSEg 2208
chapters: 1, 2, 3, 4, 5, 6 (ASTU lecture series)
tags: [database, sql, er-model, normalization, transactions, exit-exam, cse]
---

# Database Systems — Comprehensive Exit Exam Notes

> **Blueprint learning outcomes (LOs) — 9 items total:**
>
> 1. **LO1 — Describe** basic concepts of database systems, models (ERD, relational).
> 2. **LO2 — Apply** normalization theory to minimize redundancy in database design.
> 3. **LO3 — Apply** SQL commands to create, update, and operate a relational database.
> 4. **LO4 — Create** a database system using the 3-schema architecture.
>
> _Items are distributed across Bloom's levels: Understanding (Remembering/Understanding), Application, Evaluation, Creation. See [[Exam Strategy]] at end._

---

## 📑 Table of Contents

1. [[#1. Introduction to Databases]]
2. [[#2. Database Management System (DBMS)]]
3. [[#3. Database Development Life Cycle (DDLC)]]
4. [[#4. Roles in Database Design]]
5. [[#5. Data Abstraction & 3-Schema Architecture]] ⭐ _[LO4]_
6. [[#6. Data Modeling & the ER Model]] ⭐ _[LO1]_
7. [[#7. Entity Types, Attributes & Keys]] ⭐ _[LO1]_
8. [[#8. Relationships: Degree & Cardinality]] ⭐ _[LO1]_
9. [[#9. Weak Entities & Extended ER]] ⭐ _[LO1]_
10. [[#10. The Relational Model]] ⭐ _[LO1]_
11. [[#11. SQL DDL & DML]] ⭐ _[LO3]_
12. [[#12. Integrity Constraints]] ⭐ _[LO3]_
13. [[#13. Mapping ER → Relational Schema]] ⭐ _[LO1, LO3]_
14. [[#14. Functional Dependencies]] ⭐ _[LO2]_
15. [[#15. Normalization (1NF, 2NF, 3NF, BCNF)]] ⭐ _[LO2]_
16. [[#16. Transactions & ACID Properties]]
17. [[#17. Concurrency Control]]
18. [[#18. Recovery & Failure Handling]]
19. [[#19. Query Processing & Optimization]]
20. [[#20. Exam Strategy & Common Pitfalls]]
21. [[#21. Practice Problems]]
22. [[#22. Glossary of Key Terms]]

---

## 1. Introduction to Databases

> **Covers:** Background context, history, why databases matter.

### Definition

A **database** is a very large, integrated collection of related data, typically modeling a real-world enterprise (university, bank, hospital, etc.). It is used to:

- Maintain internal records
- Present data to customers/clients (e.g., on the web)
- Support commercial processes (reservations, billing, inventory)

**DBMS** (Database Management System) = the software that creates, manages, and provides access to the database.

> **Database System = DBMS + Database + Applications + Users**

### Why Databases? (Data Management Evolution)

There are three historical approaches to managing data, each with increasing capability and decreasing problems.

#### 1.1 Manual Approach

- **How:** Paper cards, file cabinets, diaries, libraries.
- **Operations:** Insertion/retrieval = find the right cabinet → find the right file → find the information.
- **Limitations:**
  - Prone to error
  - Difficult to update, retrieve, integrate
  - Hard to compile information from across files
  - Cross-referencing is hard

#### 1.2 Traditional File-Based Approach

- **How:** Each application defines and manages its **own** data files. Decentralized.
- **Core problem:** Every application has its own copy of the data → **redundancy**.

##### The Three Update Anomalies (memorize these!)

| Anomaly | Description | Example |
|---|---|---|
| **Modification Anomaly** | Same data value updated in one app but not in others that hold the same data. | Customer address updated in Sales DB but not in Billing DB. |
| **Deletion Anomaly** | Deleting a record in one app removes data needed by another app. | Deleting the only order for a customer also deletes the customer's address. |
| **Insertion Anomaly** | New data cannot be inserted in one app because it lacks required fields defined by another. | Cannot add a new department that has no employees yet — because "employee" field is mandatory. |

#### 1.3 Database Approach (the solution)

- Data is organized as **relations (tables)**.
- Integration and **sharing** of data throughout the organization.
- **Separation of data definition from application** — applications are insulated from data structure changes.

##### Benefits of the Database Approach

- **Data sharing** — multiple users can access the same data.
- **Improved accessibility** — SQL lets non-programmers query data.
- **Quality & integrity** — central constraints enforce validity.
- **Security** — different clearance levels for different users.
- **Speed** — fast storage/retrieval via indexes.
- **Centralized control** — single source of truth.

##### Limitations of the Database Approach

- Design and management complexity
- Cost and risk of conversion from old systems
- High development/maintenance cost
- Complex backup and recovery
- Reduced performance from centralization
- High impact when central system fails

> 🧠 **Exam tip:** You may be asked to **compare** file-based vs database approach. Always mention: data sharing, redundancy, integrity, the three anomalies. A good answer contrasts one benefit/limitation of each.

---

## 2. Database Management System (DBMS)

A **DBMS** is a software package for creating and managing large amounts of data efficiently and safely over long periods. It must provide these **services** to the user:

| Service | Purpose |
|---|---|
| **Data storage, retrieval, update** | Core CRUD on the database |
| **User-accessible catalog** | Metadata about schemas, tables, users |
| **Transaction support** | ALL-or-NONE execution (atomicity) |
| **Concurrency control** | Multiple users can read/write simultaneously without conflict |
| **Recovery** | Restore DB to consistent state after failure |
| **Authorization / Security** | Different access levels for different users |
| **Integrity** | Enforce business rules and constraints |
| **Data independence** | Application unaffected by changes in data structure |

### DBMS Languages

There are two main types of languages inside a DBMS:

- **DDL — Data Definition Language:** Defines schema/structure. Commands like `CREATE`, `ALTER`, `DROP`.
- **DML — Data Manipulation Language:** Manipulates data content. Commands like `SELECT`, `INSERT`, `UPDATE`, `DELETE`. Also called **Query Language**.

### The 5 Components of a DBMS Environment

A DBMS is the integration of **Hardware + Software + Data + Procedure + People**.

| Component | Description |
|---|---|
| **Hardware** | PCs, mainframes, servers, network infrastructure, storage |
| **Software** | DBMS itself + OS + application programs + network software |
| **Data** | Operational data (the actual stored data) + **Metadata** (data about the data — schema, constraints) |
| **Procedure** | Rules: how to log on, start/stop transactions, backup, handle failures |
| **People** | DBA, designers, programmers, end users |

> **Key insight:** A **schema** is the structure of the data: entities, their properties, relationships, and business constraints. A **relation instance** is the actual current rows in a table.

### Typical DBMS Internal Architecture

The DBMS is built from layered components. Each layer has a specific job:

```
┌──────────────────────────────────┐
│   Query Evaluation Engine        │  ← parses, optimizes, runs SQL
│   Transaction & Lock Manager     │  ← ACID + concurrency
│   Recovery Manager               │  ← crash recovery
├──────────────────────────────────┤
│   File & Access Code             │
│   Buffer Manager                 │  ← in-memory pages
│   Disk Space Manager             │  ← talks to OS file system
└──────────────────────────────────┘
```

> 🧠 **Tip:** For exam purposes, you don't need the full architecture, but you should be able to **name** at least 3 components and explain **one** in detail (e.g., Buffer Manager brings disk pages to memory).

---

## 3. Database Development Life Cycle (DDLC)

The 5 major phases of building a database:

```
   1. Planning
        ↓
   2. Analysis
        ↓
   3. Design ───┬──→ Conceptual Design
                ├──→ Logical Design
                └──→ Physical Design
        ↓
   4. Implementation
        ↓
   5. Operation and Support
```

### Phase Details

| Phase | What happens | Deliverable |
|---|---|---|
| **1. Planning** | Identify the information gap; propose a DB solution | Project plan |
| **2. Analysis** | Fact-finding, feasibility analysis, requirements, choose design method | Requirements doc |
| **3a. Conceptual Design** | Concise description of data, types, relationships, constraints — _no DBMS specifics_ | ER diagram |
| **3b. Logical Design** | Map conceptual to a chosen data model (usually relational). DBMS-independent. | Relational schema |
| **3c. Physical Design** | Physical storage, indexing, file structure for the **specific DBMS** | Physical storage spec |
| **4. Implementation** | Test + deploy | Live database |
| **5. Operation & Support** | Administer, maintain, support users | Ongoing |

> 🧠 **Exam tip:** A common question: "Describe the database design life cycle." Memorize the three **sub-phases of Design** and the **difference** between conceptual, logical, physical. Conceptual = what data, independent of any system. Logical = what schema, independent of DBMS. Physical = how stored, dependent on DBMS.

---

## 4. Roles in Database Design

There are five key stakeholders. Know what each does — common short-answer question.

| Role | Responsibility |
|---|---|
| **DBA** (Database Administrator) | Oversees, controls, manages DB resources. Authorizes access, monitors use, acquires hardware/software, accountable for security & performance, involved in all DDLC phases. |
| **DBD** (Database Designer) | Identifies data to store; chooses structures to represent and store it. Understands user requirements. Involved in design phase only. |
| **Systems Analyst** | Determines user requirements; designs how user views the database. Bridge between users and programmers. |
| **Application Programmer** | Implements specifications as programs; codes, tests, debugs, documents, maintains applications. Builds the interface for CRUD. |
| **End Users** | People who actually use the DB. **Naïve users** (e.g., bank teller) and **Sophisticated users** (e.g., analyst writing their own queries). |

---

## 5. Data Abstraction & 3-Schema Architecture ⭐ (Blueprint LO4)

> **This is one of the four blueprint learning outcomes.** Memorize the three levels and their independence properties.

### The Three Levels of Abstraction

```
┌────────────────────────────────────────┐
│   EXTERNAL SCHEMA (View level)         │  ← how each user/app sees data
│   Many views possible (View 1, 2, 3)   │
└──────────────┬─────────────────────────┘
               │ (External/Conceptual mapping)
┌──────────────▼─────────────────────────┐
│   CONCEPTUAL SCHEMA (Logical level)    │  ← global view of entire DB
│   Entities, attributes, relationships, │     Defined using a data model
│   constraints                          │
└──────────────┬─────────────────────────┘
               │ (Conceptual/Internal mapping)
┌──────────────▼─────────────────────────┐
│   INTERNAL SCHEMA (Physical level)     │  ← physical storage details
│   File organization, indexes,          │
│   disk blocks, access paths            │
└────────────────────────────────────────┘
```

### What Each Level Describes

| Level | Schema name | What it describes | Independent of… |
|---|---|---|---|
| **External** | External schema / View | How some users access the data; can have many views | Internal & physical storage |
| **Conceptual** | Conceptual schema | What data is stored; data types; relationships; constraints (the global view) | DBMS software & hardware |
| **Internal** | Internal schema | How data is stored on disk; indexing; access paths | Specific DBMS software |

### The Two Types of Data Independence

| Type | Means changes in … | Don't affect … |
|---|---|---|
| **Logical independence** | Internal schema | Conceptual schema |
| **Physical independence** | Physical storage | Internal (and thus conceptual) schema |

> 🧠 **Exam tip:** Blueprint LO4: "Create a database system using 3-schema architecture." You might be asked to:
> - **Name** the three schemas
> - **Explain** what each one does
> - **Show** the mapping between them
> - **Give** an example of logical vs physical independence

### Example

A university database might have:

- **External view 1** (registrar): Student grades, enrollment status
- **External view 2** (HR): Faculty records, salaries
- **Conceptual schema:** STUDENT, COURSE, ENROLL, INSTRUCTOR entities
- **Internal schema:** `STUDENT` stored as a B+-tree index on `student_id`; `ENROLL` hashed on `(student_id, course_id)`

Changing the indexing method (internal schema) does **not** affect the registrar or HR views (logical independence).

---

## 6. Data Modeling & the ER Model ⭐ (Blueprint LO1)

> **Blueprint LO1: "Describe basic concepts of database systems, models such as ERD and relational database."**

### Why Data Modeling?

Designers, programmers, and end users **see data differently**. Without a shared model, designs fail to match reality. A **data model** is a relatively simple, usually graphical, representation of complex real-world data.

> "Just as you are not likely to build a good house without a blueprint, you are equally unlikely to create a good database without first creating an appropriate data model."

### The Four Building Blocks of All Data Models

| Block | Definition | Example |
|---|---|---|
| **Entity** | Anything (person, place, thing, event) about which data is collected | EMPLOYEE, DEPARTMENT, COURSE |
| **Attribute** | A characteristic of an entity | Name, SSN, BirthDate |
| **Relationship** | An association among entities | EMPLOYEE _works for_ DEPARTMENT |
| **Constraint** | A restriction on the data | "Salary must be > 0" |

### The Three Levels of Data Models (Evolution)

| Model type | Focus | Examples |
|---|---|---|
| **Conceptual** | High-level, independent of software/hardware | ER model, Object model |
| **Logical** | Specific data model type, still DBMS-independent | Relational model, Network model, Hierarchical model |
| **Physical** | Lowest level: storage, indexing, file structure | Disk blocks, B-trees, hash indexes |

### Business Rules

A **business rule** is a description of a policy, procedure, or principle within an organization.

**Sources of business rules:**
- Company managers
- Policy makers
- Department managers
- Written documentation (procedures, standards, manuals)
- Direct end-user interviews

**Translating business rules to data model components:**
- **Nouns → entities** ("employee", "course")
- **Verbs → relationships** ("enrolls in", "teaches")

Two questions to identify relationship type:
1. How many instances of B are related to one instance of A?
2. How many instances of A are related to one instance of B?

---

## 7. Entity Types, Attributes & Keys ⭐ (Blueprint LO1)

### Entity Type vs Entity Set

- **Entity type:** A category/blueprint (e.g., `STUDENT`)
- **Entity set:** All entities of that type (e.g., all enrolled students)

### Types of Attributes

| Type | Definition | Example | Notation in ERD |
|---|---|---|---|
| **Simple / Atomic** | Single value, not divisible | SSN, Sex, Age | `SSN` |
| **Composite** | Made of sub-parts (can be broken down) | Address (Apt#, House#, Street, City, Region, Country) | `Address` with children |
| **Multi-valued** | Can have multiple values per entity | Phone numbers, Colors of a car, PreviousDegrees | `{Phone}` (double oval) |
| **Derived** | Computed from another attribute | Age (from BirthDate) | dashed oval |
| **Key** | Uniquely identifies an entity | SSN | underlined in ERD |

### Composite Attribute Example

```
Name
├── FirstName
├── MiddleName
└── LastName
```

`Name` itself is a composite attribute; the sub-parts are the actual columns when mapping to relations.

### Multi-valued Attribute Example

A `STUDENT` may have multiple `Phone` numbers and multiple `PreviousDegrees`. In an ERD, the multi-valued attribute is drawn with a **double oval** `{Phone}`.

### Key Attributes — Most Important Concept

- A **key attribute** is one whose value uniquely identifies an entity in the entity set.
- A **key may be composite**, e.g., `VehicleTagNumber(Number, Region)` for a `CAR`.
- An entity type may have **multiple keys** (e.g., `CAR` has both `VIN` and `VehicleTagNumber`).

#### Special Key Terms

| Term | Definition |
|---|---|
| **Super-key** | Any set of attributes that uniquely identifies an entity |
| **Candidate key** | A _minimal_ super-key — no attribute can be removed without losing uniqueness |
| **Primary key** | The candidate key chosen by the designer to be the main identifier |
| **Prime attribute** | An attribute that is part of _any_ candidate key |
| **Non-prime attribute** | An attribute that is _not_ part of any candidate key |
| **Foreign key** | A primary/candidate key of one relation used as an attribute in another (to create association) |

### Example: Primary Key Choice

`CUSTOMER` with attributes: `CID`, `first`, `last`, `birthday`, `income`

- **Candidate key 1:** `{CID}` (if we assume CID is unique)
- **Candidate key 2:** `{first, last, birthday}` (unrealistic but theoretically valid)
- **Primary key chosen:** `{CID}` — short, stable, never (or rarely) changes

> 🧠 **Rule:** Primary key attributes are **underlined** in ER diagrams.

---

## 8. Relationships: Degree & Cardinality ⭐ (Blueprint LO1)

### 8.1 Degree of a Relationship (number of participating entity types)

| Degree | Definition | Example |
|---|---|---|
| **Unary / Recursive** | One entity type, two roles | EMPLOYEE _supervises_ EMPLOYEE (one plays supervisor, other plays subordinate) |
| **Binary** | Two entity types | STUDENT _takes_ COURSE |
| **Ternary** | Three entity types | SUPPLIER _supplies_ PART _to_ PROJECT |
| **n-ary** | n entity types | Generalization of the above |

### 8.2 Cardinality of a Relationship (number of instances per participating entity)

For binary relationships, the three cardinalities:

```
One-to-One (1:1)
   A ──1── B
   An entity in A is related to at most one in B, and vice versa.
   Example: PERSON has PASSPORT

One-to-Many (1:N) — A "one" side, B "many" side
   A ──1──< B
   One A relates to many B, but each B relates to at most one A.
   Example: DEPARTMENT has EMPLOYEES (one dept, many employees)

Many-to-Many (M:N)
   A ──< >── B
   An A can relate to many B, and vice versa.
   Example: STUDENT takes COURSE (a student takes many courses; a course has many students)
```

**Notation in ERD:** Cardinality shown by **directed lines (arrows)** on the "one" side.

### 8.3 Worked Example

> "A branch can have many employees, but an employee can work in only one branch."

This is **one-to-many**: BRANCH (1) → EMPLOYEE (N). In the ERD, the arrow points from EMPLOYEE to BRANCH (the "one" side).

### 8.4 Mapping Cardinality Examples

| Scenario | Cardinality |
|---|---|
| Each employee works in exactly one department, but a department has many employees | 1:N (Department:Employee) |
| A course may have many students, and a student may take many courses | M:N (Student:Course) |
| Each employee has exactly one company car, and each company car is assigned to exactly one employee | 1:1 (Employee:Car) |

---

## 9. Weak Entities & Extended ER ⭐ (Blueprint LO1)

### 9.1 Weak Entity

A **weak entity** is one that:
- Cannot exist without the entity with which it has a relationship
- Has **no key attribute** of its own
- Participates in an **identifying relationship** with an **owner/identifying entity**
- Is identified by a **partial key** + the identifying entity's key

**ERD notation:** Double rectangle for weak entity, double diamond for identifying relationship.

**Rules:**
- The owner and weak entity participate in a **1:N identifying relationship**
- The weak entity has **total participation** in the identifying relationship

**Example:** A `DEPENDENT` entity is identified by `dependent_first_name` + `birthdate` **plus** the `SSN` of the `EMPLOYEE` they belong to. `DEPENDENT_OF` is the identifying relationship. If the employee is deleted, the dependent is deleted too (cascade).

### 9.2 Extended ER (EER) — Specialization & Generalization

**Specialization:** Top-down — identify sub-classes of an entity that have additional attributes. Example: `EMPLOYEE` is specialized into `SECRETARY`, `ENGINEER`, `TECHNICIAN`.

**Generalization:** Bottom-up — identify common attributes of several entity types and create a super-class. Example: `CAR` and `TRUCK` generalized to `VEHICLE`.

**Inheritance:** Subclasses inherit:
- All attributes of the superclass
- All relationships the superclass participates in

**"is-a" relationship:** `A is-a B` means A is a subclass of B. A specializes B; B generalizes A.

**Why use class hierarchies?**
- Common attributes don't have to be redefined for each subclass
- Subclasses can be created to identify a subset participating in a particular relationship

> 🧠 **Exam tip:** For "describe the ER model" questions, mention the **building blocks** (entity, attribute, relationship, constraint), the **types of attributes**, **key constraints**, and at least one example. For EER questions, contrast specialization vs generalization.

---

## 10. The Relational Model ⭐ (Blueprint LO1)

> **Blueprint LO1: "Describe basic concepts of database systems, models such as … relational database."**

### Core Concepts

- A **relational database** = a collection of **tables (relations)**.
- Each table has a **unique name**.
- Each **row** = one entity (called a **tuple**).
- Each **column** = one attribute (also called a **field**).
- The order of rows doesn't matter.

### Relation Schema

The **schema** describes:
- The relation's name
- The name of each column
- The **domain** (data type) of each column

**Example schema:**

```
Customer = (CID, fname, lname, age, income)
         = (INTEGER, STRING, STRING, INTEGER, NUMERIC)
```

A **domain** is the set of allowed values for an attribute (similar to a type). Constraints on a domain = **domain constraints**.

### Relation Instance

A **relation instance** is the actual current set of rows (tuples) in a table. The number of tuples is the **cardinality**. The number of columns is the **degree (arity)**.

> **Note:** In theory, a relation is a set of unique tuples. In practice, some DBMSs allow duplicate rows.

### More Terminology

| Term | Definition | Example for Customer above |
|---|---|---|
| **Degree / Arity** | Number of columns | 5 |
| **Cardinality** | Number of rows | 4 (if 4 customers) |
| **Relational DB** | Collection of relations with distinct names | {Customer, Account, Branch} |
| **Relational DB schema** | Collection of all relation schemas | {Customer, Account, Branch} |

---

## 11. SQL DDL & DML ⭐ (Blueprint LO3)

> **Blueprint LO3: "Apply SQL commands to create, update and operate a relational database."**

SQL has two major sub-languages:

| Sub-language | Use | Commands |
|---|---|---|
| **DDL** (Data Definition) | Define/modify schema | `CREATE`, `ALTER`, `DROP` |
| **DML** (Data Manipulation) | Query/modify data | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |

### 11.1 DDL — Creating Tables

```sql
CREATE TABLE Customer (
    CID    INTEGER PRIMARY KEY,
    fname  VARCHAR(50) NOT NULL,
    lname  VARCHAR(50) NOT NULL,
    age    INTEGER CHECK (age >= 0),
    income NUMERIC(10,2)
);
```

Components:
- **Table name** — `Customer`
- **Columns** with names and data types
- **Constraints** — `PRIMARY KEY`, `NOT NULL`, `CHECK`

### 11.2 DDL — Modifying & Deleting Tables

```sql
ALTER TABLE Customer ADD email VARCHAR(100);   -- add a column
ALTER TABLE Customer DROP COLUMN age;           -- remove a column

DROP TABLE Customer;                            -- delete table + data
```

### 11.3 DML — Inserting Records

```sql
-- Method 1: explicit column list (recommended)
INSERT INTO Customer (CID, fname, lname, age, income)
VALUES (101, 'Abel', 'Tesfaye', 30, 50000.00);

-- Method 2: values in column order (error-prone)
INSERT INTO Customer
VALUES (102, 'Sara', 'Lemma', 28, 60000.00);
```

### 11.4 DML — Updating Records

```sql
-- IMPORTANT: WHERE is evaluated BEFORE SET
UPDATE Customer
SET income = income * 1.10
WHERE age > 25;
-- Without WHERE, EVERY row is updated.
```

### 11.5 DML — Deleting Records

```sql
DELETE FROM Customer
WHERE CID = 101;

-- ⚠️ DANGER: no WHERE clause = deletes ALL rows
DELETE FROM Customer;   -- wipes the entire table
```

> 🧠 **Exam pitfall:** A common trick: "What does `DELETE FROM Customer;` do?" Answer: _deletes every row but keeps the table structure_. To remove the table itself, use `DROP TABLE`.

### 11.6 DML — The SELECT Statement (Query)

```sql
SELECT [DISTINCT] column1, column2, ...
FROM   table_name
WHERE  condition
GROUP BY column
HAVING group_condition
ORDER BY column [ASC | DESC];
```

#### SELECT Examples

```sql
-- All columns
SELECT * FROM Customer;

-- Specific columns
SELECT fname, lname FROM Customer;

-- With condition
SELECT fname, income
FROM   Customer
WHERE  age > 25 AND income > 50000;

-- Aggregates
SELECT AVG(income), COUNT(*) FROM Customer;

-- GROUP BY
SELECT age, AVG(income)
FROM   Customer
GROUP BY age
HAVING AVG(income) > 50000;

-- ORDER BY
SELECT * FROM Customer ORDER BY income DESC;
```

### 11.7 Multi-Table Queries (JOIN)

```sql
-- Inner join
SELECT c.fname, a.balance
FROM   Customer c INNER JOIN Account a
       ON c.CID = a.CID
WHERE  c.age > 25;
```

> **Joins** are combinations of Cartesian product + selection. Covered in detail in [[#19. Query Processing & Optimization]].

### 11.8 SQL Quick-Reference Cheat Sheet

| Task | SQL |
|---|---|
| Create table | `CREATE TABLE T (...)` |
| Add column | `ALTER TABLE T ADD col TYPE` |
| Drop column | `ALTER TABLE T DROP COLUMN col` |
| Delete table | `DROP TABLE T` |
| Insert row | `INSERT INTO T (cols) VALUES (vals)` |
| Update rows | `UPDATE T SET col = val WHERE cond` |
| Delete rows | `DELETE FROM T WHERE cond` |
| Select | `SELECT cols FROM T WHERE cond` |
| Sort | `ORDER BY col [ASC\|DESC]` |
| Aggregate | `COUNT, SUM, AVG, MIN, MAX` |
| Group | `GROUP BY col` + `HAVING cond` |

---

## 12. Integrity Constraints ⭐ (Blueprint LO3)

An **integrity constraint** restricts the data that can be stored. Prevents invalid data from being added. The DBMS checks every update to ensure no constraint is violated.

### 12.1 Types of Integrity Constraints

| Type | What it does | Example |
|---|---|---|
| **Domain constraint** | Restricts values of a column by type | `age INTEGER` |
| **Key constraint** | Identifies primary / candidate keys | `PRIMARY KEY (CID)` |
| **Foreign key constraint** | Refers to primary keys of other tables | `FOREIGN KEY (cid) REFERENCES Customer(CID)` |
| **CHECK constraint** | Custom boolean condition | `CHECK (age >= 0)` |
| **NOT NULL** | Disallows null values | `fname VARCHAR(50) NOT NULL` |

### 12.2 Key Constraints in SQL

```sql
CREATE TABLE Patient (
    PID        INTEGER,
    name       VARCHAR(50) NOT NULL,
    birthdate  DATE,
    -- Candidate key (alternate)
    UNIQUE (name, birthdate),
    -- Primary key
    PRIMARY KEY (PID)
);
```

- **`UNIQUE`:** marks candidate keys — no duplicates allowed.
- **`PRIMARY KEY`:** marks the primary key — no duplicates **and** no nulls.

### 12.3 Foreign Key Constraints

```sql
CREATE TABLE Account (
    accnum   INTEGER PRIMARY KEY,
    balance  NUMERIC(10,2),
    type     VARCHAR(20),
    cid      INTEGER,
    FOREIGN KEY (cid) REFERENCES Customer(CID)
);
```

Here `cid` in `Account` is a **foreign key** that references `Customer.CID`.

### 12.4 Foreign Key Violation Responses

When a `DELETE` or `UPDATE` in the **referenced** table would break a foreign key, SQL can react in four ways:

| Action | Behavior |
|---|---|
| **`NO ACTION`** (default) | Reject the transaction |
| **`CASCADE`** | Delete or update the referencing records too |
| **`SET NULL`** | Set the foreign key in referencing records to NULL (only on delete) |
| **`SET DEFAULT`** | Set to the default value (only on delete) |

**Example:**

```sql
FOREIGN KEY (cid) REFERENCES Customer(CID)
    ON DELETE CASCADE
    ON UPDATE SET NULL;
```

> 🧠 **Exam tip:** A question may show a foreign key with `ON DELETE CASCADE` and ask what happens when a parent row is deleted. Answer: _all child rows that reference it are also deleted_.

### 12.5 Enforcing Constraints

Whenever a table is modified (insert, update, delete), the DBMS checks every applicable constraint. If violated, the **transaction is rejected** and an error is returned.

**Primary key violations** can happen in 2 ways:
- Insert/update causes duplicate primary key value
- Insert/update sets a primary key attribute to NULL

Both → transaction is rejected.

---

## 13. Mapping ER → Relational Schema ⭐ (Blueprint LO1, LO3)

> **This is high-yield.** A common question: "Given an ER diagram, produce the relational schema."

### 13.1 The Three Basic Rules

#### Rule 1: Entities → Tables

Each entity type becomes a table.

```
ER:   EMPLOYEE (entity)
   ↓
SQL:  CREATE TABLE Employee (...);
```

#### Rule 2: Attributes → Columns

- **Simple / atomic / single-valued / derived** attributes → columns of the table.
- **Composite attributes** → ignore the parent; include the decomposed children as columns.

```
ER:   Address (Apt#, House#, Street, City, Region, Country)
   ↓
SQL:  apt_no, house_no, street, city, region, country
```

- **Multi-valued attributes** → create a **new table** with the primary key of the main table as a foreign key.

```
ER:   STUDENT has {Phone} (multi-valued)
   ↓
SQL:  CREATE TABLE Student_Phone (
        SID  INTEGER REFERENCES Student(SID),
        phone VARCHAR(20),
        PRIMARY KEY (SID, phone)
      );
```

#### Rule 3: Relationships → Foreign Keys (or New Tables)

The mapping depends on the **cardinality**:

| Cardinality | How to map |
|---|---|
| **1:1** | Post the primary key of one table as a foreign key in the other (choose which side based on participation). |
| **1:N** | Post the primary key of the **"one" side** as a foreign key in the **"many" side**. |
| **M:N** | Create a **new associative/bridge table** containing the primary keys of both sides as foreign keys (forming a composite primary key). |

**1:N example:**

> "Employee _belongs to_ Department" (Department : Employee = 1 : N)

```sql
CREATE TABLE Department (
    dept_id INTEGER PRIMARY KEY,
    name    VARCHAR(50)
);

CREATE TABLE Employee (
    emp_id  INTEGER PRIMARY KEY,
    name    VARCHAR(50),
    dept_id INTEGER REFERENCES Department(dept_id)  -- FK on the "many" side
);
```

**M:N example:**

> "Student _takes_ Course" (Student : Course = M : N)

```sql
CREATE TABLE Student (
    SID INTEGER PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE Course (
    CID INTEGER PRIMARY KEY,
    title VARCHAR(50)
);

CREATE TABLE Takes (
    SID INTEGER REFERENCES Student(SID),
    CID INTEGER REFERENCES Course(CID),
    grade CHAR(2),
    PRIMARY KEY (SID, CID)
);
```

### 13.2 Mapping Weak Entities

A weak entity is mapped to a table whose primary key is the **partial key + the primary key of the owner/identifying entity**.

```sql
CREATE TABLE Dependent (
    emp_ssn        CHAR(9) REFERENCES Employee(SSN),
    dependent_name VARCHAR(50),
    birthdate      DATE,
    relationship   VARCHAR(20),
    PRIMARY KEY (emp_ssn, dependent_name)
);
```

### 13.3 Mapping Class Hierarchies (Two Strategies)

#### Strategy A: Tables for Superclass and Each Subclass

```sql
CREATE TABLE Employee (
    SSN CHAR(9) PRIMARY KEY,
    name VARCHAR(50),
    salary NUMERIC(10,2)
);

CREATE TABLE Secretary (
    SSN CHAR(9) PRIMARY KEY REFERENCES Employee(SSN),
    typing_speed INTEGER
);

CREATE TABLE Engineer (
    SSN CHAR(9) PRIMARY KEY REFERENCES Employee(SSN),
    specialty VARCHAR(50)
);
```

- Superclass has superclass attributes only.
- Subclass has its own attributes + the superclass's primary key.
- Superclass PK = both PK and FK in subclasses.
- Cascade delete from superclass to subclasses.

#### Strategy B: Tables for Subclasses Only

```sql
CREATE TABLE Secretary (
    SSN CHAR(9) PRIMARY KEY,
    name VARCHAR(50),         -- all superclass attrs copied
    salary NUMERIC(10,2),
    typing_speed INTEGER
);

CREATE TABLE Engineer (
    SSN CHAR(9) PRIMARY KEY,
    name VARCHAR(50),
    salary NUMERIC(10,2),
    specialty VARCHAR(50)
);
```

- Subclass's PK = superclass's PK.
- Assumes a **coverage constraint** — every superclass entity is in some subclass.
- Disadvantage: redundant storage of shared attributes.

### 13.4 Mapping Relationship Sets With Cardinality Constraints

- **M:N relationship (no constraint) → must be a separate table.** PK is the union of participating PKs.
- **1:N relationship → can be folded into the "many" side** as a foreign key, no separate table needed.
- **1:1 relationship → can be folded into either side** as a foreign key.

### 13.5 Worked Example (Classic Company DB)

Entities: DEPARTMENT, EMPLOYEE, PROJECT, DEPENDENT.

| Relationship | Cardinality | Mapping |
|---|---|---|
| DEPARTMENT has EMPLOYEES | 1:N | FK `dept_id` in Employee |
| EMPLOYEE manages DEPARTMENT | 1:1 | FK `mgr_ssn` in Department |
| EMPLOYEE works on PROJECT | M:N | New `Works_On(ssn, proj_id, hours)` |
| EMPLOYEE supervises EMPLOYEE | 1:N (recursive) | FK `super_ssn` in Employee |
| EMPLOYEE has DEPENDENT | 1:N (weak) | `Dependent(emp_ssn, name, …)` with FK + partial key |

---

## 14. Functional Dependencies ⭐ (Blueprint LO2)

> **Blueprint LO2: "Apply principles of minimizing redundancy in a database, normalization theory for database design."**

### 14.1 What is a Functional Dependency (FD)?

A **functional dependency** is a constraint between two sets of attributes in a relation. It is derived from the meaning of the data.

**Notation:** `X → Y` reads as "X functionally determines Y" or "Y is functionally dependent on X."

**Definition:** `X → Y` holds in `R` if for any two tuples `t1` and `t2` in any relation instance `r(R)`:
- If `t1[X] = t2[X]`, then `t1[Y] = t2[Y]`.

In words: whenever two rows have the same value for `X`, they must have the same value for `Y`.

### 14.2 Examples

| FD | Meaning |
|---|---|
| `SSN → ENAME` | Knowing an SSN, the employee name is determined. |
| `PNUMBER → {PNAME, PLOCATION}` | Project number determines project name and location. |
| `{SSN, PNUMBER} → HOURS` | Combined SSN+Project# determines hours worked per week. |

> **Key fact:** If `K` is a key of `R`, then `K → all other attributes in R`.

### 14.3 Inference Rules (Armstrong's Axioms)

Used to derive all FDs that follow from a given set. Six rules:

1. **Reflexivity:** If `Y ⊆ X`, then `X → Y`.
2. **Augmentation:** If `X → Y`, then `XZ → YZ`.
3. **Transitivity:** If `X → Y` and `Y → Z`, then `X → Z`.
4. **Union:** If `X → Y` and `X → Z`, then `X → YZ`.
5. **Decomposition:** If `X → YZ`, then `X → Y` and `X → Z`.
6. **Pseudotransitivity:** If `X → Y` and `YW → Z`, then `XW → Z`.

> 🧠 **Exam tip:** You may be asked to compute the **closure** of an attribute set, or to derive new FDs from a given set.

### 14.4 Why FDs Matter

FDs formalize the "goodness" of a relational design. If we design relations that obey the FDs cleanly (i.e., no spurious FDs forced by the schema), we avoid:

- Redundancy
- Update / insert / delete anomalies

The **normalization** process (next section) is built on FDs.

---

## 15. Normalization ⭐ (Blueprint LO2)

> **Blueprint LO2: "Apply principles of minimizing redundancy in a database, normalization theory for database design."**

### 15.1 The Problem: Anomalies

Consider a poorly designed relation:

```
EMP_PROJ(Emp#, Proj#, Ename, Pname, No_hours)
```

| Anomaly | Example |
|---|---|
| **Update** | Changing the name of project P1 from "Billing" to "Customer-Accounting" requires updating the name in _every_ row for every employee on P1. |
| **Insert** | Cannot insert a new project until at least one employee is assigned to it. |
| **Delete** | Deleting the last employee on a project removes the project information too. |

The root cause: this relation **mixes attributes of two entities** (employees and projects).

### 15.2 Normalization — Definition

**Normalization** = the process of decomposing "bad" relations by splitting their attributes into smaller, well-structured relations.

**Normal form** = a condition (tested using keys and FDs) that certifies whether a relation schema is in that form.

The standard normal forms in increasing strictness: **1NF → 2NF → 3NF → BCNF**.

**Denormalization** = the reverse (intentionally re-joining relations for performance).

### 15.3 First Normal Form (1NF)

**Rule:** Disallows composite and multi-valued attributes. Every cell must contain a single atomic value.

**Violation example:**

```
STUDENT(SID, Name, {Phone1, Phone2, Phone3}, Courses{...})
                          ↑ multi-valued (illegal in 1NF)
```

**Fix:** Move `Phone` to a separate table with `SID` as a foreign key.

> Note: the source slides describe 1NF as "Disallows composite attributes and multivalued attributes, whose values for an individual tuple are non-atomic." In modern usage, composite attributes are fine if decomposed into simple attributes (e.g., Address → Street, City). The strict interpretation forbids nested relations.

##### Disadvantages of 1NF

- **Redundancy** — much data is repeated
- **Insert anomaly** — can't add a project without an employee
- **Delete anomaly** — deleting the last employee deletes the project
- **Update anomaly** — many records must change to update one attribute

### 15.4 Second Normal Form (2NF)

**Prerequisite:** 1NF.

**Definitions:**

- **Prime attribute** = an attribute that is a member of _any_ candidate key.
- **Full functional dependency** = a FD `Y → Z` such that removing _any_ attribute from `Y` makes it not hold. i.e., `Y → Z` and for no proper subset `Y' ⊂ Y` does `Y' → Z`.
- **Partial dependency** = a FD where part of a composite key determines a non-key attribute.

**Rule:** A relation is in 2NF if every **non-prime attribute** is **fully functionally dependent** on the **primary key**.

**Example:**

```
EMP_PROJ(SSN, PNUMBER, HOURS, ENAME, PNAME)
   PK = (SSN, PNUMBER)

{SSN, PNUMBER} → HOURS  (full FD) ✓
{SSN, PNUMBER} → ENAME  (partial FD, because SSN → ENAME) ✗
```

To fix: split into `Employee(SSN, ENAME)` and `Project(PNUMBER, PNAME)` and `Works_On(SSN, PNUMBER, HOURS)`.

##### Disadvantages of 2NF

- Only considers partial key dependencies.
- Ignores non-key dependencies.
- So 2NF can still have redundancy and the same three anomalies.

### 15.5 Third Normal Form (3NF)

**Prerequisite:** 2NF.

**Definitions:**

- **Transitive functional dependency** = an FD `X → Z` that can be derived from `X → Y` and `Y → Z` (where `Y` is not a candidate key).
- **Non-transitive** = there is no such intermediate `Y`.

**Rule:** A relation is in 3NF if it is in 2NF **and** no non-prime attribute is **transitively dependent** on the primary key.

**Example:**

```
EMP_DEPT(SSN, ENAME, DNUMBER, DNAME, DMGRSSN)
   PK = SSN
   SSN → DNUMBER → DMGRSSN   (transitive) ✗
```

To fix: split into `Employee(SSN, ENAME, DNUMBER)`, `Department(DNUMBER, DNAME, DMGRSSN)`.

### 15.6 Boyce-Codd Normal Form (BCNF)

**Prerequisite:** 3NF.

**Rule:** For every non-trivial FD `X → Y` in `R`, `X` must be a **superkey** of `R`.

(Stricter than 3NF: 3NF allows some exceptions when `Y` is a prime attribute; BCNF does not.)

### 15.7 Quick Reference: NF Rules

| NF | Requires | Cures |
|---|---|---|
| **1NF** | Atomic values only | Multi-valued attributes |
| **2NF** | 1NF + no partial dependencies on composite PK | Partial dependencies |
| **3NF** | 2NF + no transitive dependencies of non-key on PK | Transitive dependencies |
| **BCNF** | 3NF + every FD's LHS is a superkey | Remaining anomalies from overlapping candidate keys |

### 15.8 Normalization Guidelines (RULE OF THUMB)

1. Design a schema that does **not** suffer from the three anomalies. If any are unavoidable, document them in the application.
2. Relations should be designed so that tuples have **as few NULL values as possible**. Attributes that are often null should be placed in a separate relation.

**Reasons for NULLs:**
- Attribute not applicable or invalid
- Attribute value unknown (may exist)
- Value known to exist but currently unavailable

### 15.9 Worked Example: Normalize EMP_PROJ

**Starting relation:**

```
EMP_PROJ(SSN, PNUMBER, HOURS, ENAME, PNAME, PLOCATION)
```

**Step 1: 1NF** — already in atomic form. ✓

**Step 2: 2NF** — PK = `(SSN, PNUMBER)`. Detect partial FDs:
- `SSN → ENAME` (partial) ✗
- `PNUMBER → {PNAME, PLOCATION}` (partial) ✗

Split into:

```
Employee(SSN, ENAME)
Project(PNUMBER, PNAME, PLOCATION)
Works_On(SSN, PNUMBER, HOURS)   -- PK = (SSN, PNUMBER), HOURS fully depends
```

**Step 3: 3NF** — check for transitive FDs. None in the above. ✓

**Result:** Three relations, no anomalies.

> 🧠 **Exam tip:** When asked to normalize, **show every step explicitly**: state the candidate key, identify the FDs, find the violation, propose the split, and verify the new schemas.

---

## 16. Transactions & ACID Properties

> (Not directly in blueprint's 4 LOs, but supports understanding of "consistent data" mentioned in LO1 — high-value context.)

### 16.1 What is a Transaction?

A **transaction** is a logical unit of database processing that includes one or more access operations (read, write, insert, update, delete). Examples:

- ATM withdrawal
- Bank transfer
- Airline reservation
- Academic registration

**Transaction boundaries:** Defined by `BEGIN TRANSACTION` and `END TRANSACTION` (or `COMMIT`/`ROLLBACK`).

### 16.2 The ACID Properties

| Property | Meaning | Who enforces it |
|---|---|---|
| **Atomicity** | All or none of the operations execute. | Transaction management component |
| **Consistency** | A correct execution takes the DB from one consistent state to another. | Application programmer |
| **Isolation** | A transaction's updates are not visible to others until committed. | Concurrency control component |
| **Durability** | Once committed, changes survive any subsequent failure. | Recovery management component |

> 🧠 **Mnemonic:** **A**tomic, **C**onsistent, **I**solated, **D**urable.

### 16.3 Transaction States

```
        BEGIN
          ↓
      ┌────────┐  read/write    ┌─────────────────┐
      │ ACTIVE │───────────────→│ PARTIALLY       │
      │        │                │ COMMITTED       │
      └────┬───┘                └────────┬────────┘
           │ abort                        │ commit
           ↓                              ↓
      ┌────────┐                ┌─────────────────┐
      │ FAILED │                │ COMMITTED       │
      └────┬───┘                └─────────────────┘
           │ rollback
           ↓
      ┌────────┐
      │TERMINATED│
      └────────┘
```

### 16.4 Transaction Log

The system log records:

- `[start_transaction, T]` — T has started
- `[write_item, T, X, old_value, new_value]` — T changed X
- `[read_item, T, X]` — T read X
- `[commit, T]` — T completed successfully
- `[abort, T]` — T was rolled back

The log is critical for recovery and rollback.

---

## 17. Concurrency Control

> (Context for understanding ACID's Isolation.)

### 17.1 Why Concurrency Control is Needed

Three classic problems with concurrent transactions:

#### i. Lost Update Problem

```
Initial: A = 100
T1: read A=100, A = A-10 (=90)
T2: read A=100, A = A+100 (=200)
T1: write A=90
T2: write A=200      ← T1's update is LOST
Final: A = 200 (should have been 190)
```

#### ii. Temporary Update (Dirty Read) Problem

```
T1: read A=100, A = A+100, write A=200
T2: read A=200, A = A-10, write A=190
T1: abort (rollback to A=100)
Final: A = 190   ← T2 read T1's uncommitted value (which was wrong)
```

#### iii. Incorrect Summary Problem

```
T1: Sum = 0; read A=10, Sum = 10; read B=20, Sum = 30
T2: B = 50     ← update after T1 read
T1: read C=30, Sum = 60
Final: Sum = 60 (should be 90)
```

### 17.2 Schedules

A **schedule** is a sequence of operations from concurrent transactions that preserves the order of operations within each transaction.

| Type | Definition |
|---|---|
| **Serial schedule** | All operations of one transaction execute consecutively before any of another. |
| **Non-serial schedule** | Operations from multiple transactions are interleaved. |
| **Serializable schedule** | A non-serial schedule whose effect on the DB is identical to _some_ serial schedule. |

### 17.3 Recoverability

- **Recoverable schedule:** No committed transaction ever needs to be rolled back. i.e., T commits only after all T' that wrote values T read have committed.
- **Cascadeless schedule:** Every transaction reads only values written by committed transactions.
- **Strict schedule:** A transaction cannot read or write an item `X` until the last transaction that wrote `X` has committed or aborted.

### 17.4 Conflict Serializability

Two operations **conflict** if they:
- Belong to different transactions
- Access the same data item
- At least one is a write

**Conflict serializable** = a schedule that can be transformed into a serial schedule by **swapping consecutive non-conflicting operations**. The standard algorithm uses a **precedence graph**: one node per transaction, an edge `Ti → Tj` if `Ti` must precede `Tj`. If the graph has no cycle, the schedule is conflict serializable.

---

## 18. Recovery & Failure Handling

### 18.1 Why Recovery is Needed

The DBMS must ensure that either:
- All operations of a transaction complete successfully, **or**
- The transaction has no effect on the database.

A transaction may fail after some operations have been applied — the system must be able to roll back to a consistent state.

### 18.2 Causes of Transaction Failure

| Cause | Description |
|---|---|
| **Computer failure** | Hardware/software crash, main memory contents lost |
| **Transaction / system error** | Integer overflow, division by zero, logical programming error, user interrupt |
| **Exception conditions** | E.g., insufficient account balance → cancellation |
| **Concurrency control enforcement** | Abort because of serializability violation or deadlock |
| **Disk failure** | Read/write malfunction, head crash — disk block may be lost |
| **Physical problems** | Power loss, fire, theft, accidental overwrite |

### 18.3 Recovery Techniques

Typical techniques (covered in [[#16. Transactions]]):

- **Log-based recovery** — use the system log to UNDO or REDO operations.
- **Checkpoints** — periodically flush all modified buffers to disk and write a checkpoint record. After a crash, only re-process from the last checkpoint.

---

## 19. Query Processing & Optimization

> (Background for understanding "operate a relational database" in LO3.)

### 19.1 Why Optimize?

A query in SQL is **declarative** — it says _what_ data, not _how_ to retrieve it. The DBMS must figure out _how_. Many execution strategies are possible; optimization picks the most efficient one.

```sql
SELECT name FROM Staff WHERE gender = 'F';
```

### 19.2 Query Processing Steps

```
   SQL query
      ↓
   1. Scanner (lexical analysis)  → tokens
      ↓
   2. Parser (syntax check)       → parse tree
      ↓
   3. Validator (semantic check)  → checks names exist
      ↓
   4. Query Optimizer             → chooses best QEP
      ↓
   5. Code Generator              → execution code
      ↓
   6. Runtime DB Processor        → executes, returns results
```

### 19.3 Relational Algebra (the optimization language)

SQL is translated into **relational algebra** for optimization. The basic operations:

#### Unary Operations (on a single relation)

| Operation | Symbol | Purpose | Example |
|---|---|---|---|
| **SELECT** | `σ` (sigma) | Filter rows by a condition | `σ(dept=4)(Employee)` |
| **PROJECT** | `π` (pi) | Choose columns, remove duplicates | `π(name, salary)(Employee)` |

#### Binary Set Operations (on two relations, must be **union-compatible**)

| Operation | Symbol | Meaning |
|---|---|---|
| **UNION** | `R ∪ S` | Tuples in R or S or both |
| **INTERSECTION** | `R ∩ S` | Tuples in both R and S |
| **SET DIFFERENCE** | `R − S` | Tuples in R but not in S |

#### Other Binary Operations

| Operation | Symbol | Meaning |
|---|---|---|
| **CARTESIAN PRODUCT** | `R × S` | All pairs of tuples from R and S (degree = sum of degrees) |
| **JOIN** | `R ⋈ S` | Cartesian product + condition |
| **THETA JOIN** | `R ⋈θ S` | Join with condition `θ` (`=`, `<`, `≤`, `>`, `≥`, `≠`) |
| **NATURAL JOIN** | `R ⋈ S` | Join on common attributes |
| **OUTER JOIN** | LEFT/RIGHT/FULL | Includes unmatched rows, padded with NULL |

### 19.4 Query Tree

A **query tree** is a graphical representation of relational algebra operations:
- **Leaves** = base relations
- **Internal nodes** = operations
- **Root** = final result

Execution proceeds from leaves → root.

### 19.5 Optimization Heuristics

**Main heuristic:** Apply operations that **reduce the size of intermediate results** first.

> Apply **SELECT** and **PROJECT** _before_ **JOIN** or other binary operations.

**Example:** Three equivalent ways to write the same query, with different costs:

Given: `Staff` (1000 tuples), `Branch` (50 tuples), 50 Managers, 5 London branches.

| # | Expression | Cost (I/O) | Improvement |
|---|---|---|---|
| 1 | `σ(position=Manager ∧ city=London ∧ Staff.branchNo=Branch.branchNo)(Staff × Branch)` | 101,050 | baseline |
| 2 | `σ(position=Manager ∧ city=London)(Staff ⋈_{branchNo} Branch)` | 3,050 | 3300% |
| 3 | `[σ(position=Manager)(Staff)] ⋈_{branchNo} [σ(city=London)(Branch)]` | 1,160 | 8700% |

> 🧠 **Take-away:** The same query has many execution plans. The optimizer picks the cheapest. Be ready to compare them.

### 19.6 Transformation Rules (Heuristics)

Common algebraic transformations that preserve semantics but reduce cost:

- Commutativity of SELECT: `σ_c1(σ_c2(R)) = σ_c2(σ_c1(R))`
- Push SELECT inside JOIN: `σ_c(R ⋈ S) = σ_c(R) ⋈ S` (if c only involves R's attributes)
- Push PROJECT inside JOIN (remove unused attributes early)
- Combine cascaded SELECTs into a single SELECT with AND
- Reorder JOINs: `R ⋈ (S ⋈ T) = (R ⋈ S) ⋈ T`

### 19.7 Cost-Based Optimization

Uses statistics from the **DBMS catalog** (e.g., number of tuples per relation, distinct values per attribute, index heights) to estimate the cost of each candidate QEP and pick the cheapest.

---

## 20. Exam Strategy & Common Pitfalls

### 20.1 Blueprint Mapping Cheat Sheet

| LO | Weight | Topics to focus on | Bloom's level |
|---|---|---|---|
| **LO1** — Describe concepts, ERD, relational | 2 items | Data models, 3-schema, ER building blocks, relational terms | Remembering + Understanding |
| **LO2** — Normalization | 2 items | FDs, 1NF, 2NF, 3NF, BCNF — _be ready to normalize a given relation_ | Application + Creation |
| **LO3** — SQL | 2 items | DDL + DML: CREATE, INSERT, UPDATE, DELETE, SELECT, JOINs, FK constraints | Application + Creation |
| **LO4** — 3-schema architecture | 1 item | Three levels, mapping between them, two types of independence | Creation |

### 20.2 High-Yield Topics (memorize)

- Three levels of schema (external, conceptual, internal) + their mappings + two types of independence
- 3 update anomalies (modification, insertion, deletion) with examples
- 5 DBMS components and their jobs
- ER building blocks (entity, attribute, relationship, constraint) and their notations
- 4 attribute types (simple, composite, multi-valued, derived) + their notation
- Cardinality types (1:1, 1:N, M:N) and how to represent them
- Weak entity definition + identification
- 3 rules for ER → relational mapping
- 4 foreign key violation responses (NO ACTION, CASCADE, SET NULL, SET DEFAULT)
- ACID properties
- 4 normal forms (1NF, 2NF, 3NF, BCNF) and what each cures

### 20.3 Common Exam Pitfalls

| Pitfall | Correct understanding |
|---|---|
| "DELETE FROM T" deletes the table | It only deletes rows; use DROP TABLE for structure |
| A foreign key must have the same name as the referenced PK | No — same _type_ is required, not the same name |
| Composite attributes are always forbidden | No — they're fine as long as they're decomposed into simple attributes that become columns |
| "All relations must be in BCNF" | A 3NF relation that retains some redundancy is sometimes an acceptable trade-off |
| "Primary keys cannot be NULL" | Correct! |
| 2NF requires no partial dependencies on the **composite** PK | Correct — but if the PK is single, 2NF is automatically satisfied (no partial dep possible) |
| "A weak entity has a primary key" | A weak entity has a _partial key_ only; its full identifier is the owner's PK + the partial key |

### 20.4 Time Allocation (suggested)

For a 9-item test at 8.88% of 100 total items:
- 9 items × ~1.5 min = **~14 minutes** for this course
- For application/creation items (LO2, LO3, LO4), budget more time (~2-3 min each)

### 20.5 If You Get Stuck

- For "normalize this relation" → write out the FDs first, then identify violations one normal form at a time
- For "write SQL" → check the verbs: `CREATE` (schema) vs `INSERT` (data)
- For "draw an ER diagram from this text" → highlight all nouns (entities), all adjectives (attributes), and all verbs (relationships)

---

## 21. Practice Problems

### Problem 1 — Identify the Anomalies

Given `STUDENT_COURSE(SID, Name, Course#, CourseName, Grade)`:
- What anomalies can occur?
- Normalize to 3NF.

<details>
<summary>Solution</summary>

**Anomalies:**
- Update: changing CourseName for "Database" must be done in every row.
- Insert: cannot add a new course until a student enrolls.
- Delete: deleting the last student of a course deletes the course info.

**FDs:** `SID → Name`; `Course# → CourseName`; `{SID, Course#} → Grade`.

**2NF:** Split Student and Course info.
- `Student(SID, Name)`
- `Course(Course#, CourseName)`
- `Enrollment(SID, Course#, Grade)` — PK `(SID, Course#)`

**3NF:** No transitive FDs. Already in 3NF.
</details>

### Problem 2 — Map ER to SQL

Draw the relational schema for:
- `STUDENT` (with `SSN`, `Name`, `Major`)
- `COURSE` (with `CourseID`, `Title`, `Credits`)
- A many-to-many relationship `ENROLLS` with attribute `Grade` and `Semester`.

<details>
<summary>Solution</summary>

```sql
CREATE TABLE Student (
    SSN   CHAR(9) PRIMARY KEY,
    Name  VARCHAR(100) NOT NULL,
    Major VARCHAR(50)
);

CREATE TABLE Course (
    CourseID CHAR(6) PRIMARY KEY,
    Title    VARCHAR(100) NOT NULL,
    Credits  INTEGER CHECK (Credits > 0)
);

CREATE TABLE Enrolls (
    SSN      CHAR(9) REFERENCES Student(SSN),
    CourseID CHAR(6) REFERENCES Course(CourseID),
    Grade    CHAR(2),
    Semester VARCHAR(10),
    PRIMARY KEY (SSN, CourseID, Semester)
);
```
</details>

### Problem 3 — SQL Practice

For the schema above, write SQL to:
- (a) Insert a new student.
- (b) Find the names of all students enrolled in "Database" in Fall 2024.
- (c) Update a student's major.
- (d) Delete all enrollments with grade 'F'.

<details>
<summary>Solution</summary>

```sql
-- (a)
INSERT INTO Student (SSN, Name, Major)
VALUES ('123456789', 'Abebe Kebede', 'CS');

-- (b)
SELECT s.Name
FROM   Student s
       JOIN Enrolls e ON s.SSN = e.SSN
       JOIN Course c  ON e.CourseID = c.CourseID
WHERE  c.Title = 'Database' AND e.Semester = 'Fall 2024';

-- (c)
UPDATE Student SET Major = 'SE' WHERE SSN = '123456789';

-- (d)
DELETE FROM Enrolls WHERE Grade = 'F';
```
</details>

### Problem 4 — Functional Dependency Closure

Given R(A, B, C, D) and FDs:
- `A → B`
- `B → C`
- `C → D`

What is `A⁺`?

<details>
<summary>Solution</summary>

Starting: `{A}`
- `A → B`: add B → `{A, B}`
- `B → C`: add C → `{A, B, C}`
- `C → D`: add D → `{A, B, C, D}`

`A⁺ = {A, B, C, D}` — A is a superkey.
</details>

### Problem 5 — 3-Schema Architecture

A university DB has:
- An external view for the registrar showing only course enrollment
- A conceptual schema with `STUDENT`, `COURSE`, `ENROLL`
- An internal schema with B+-tree indexes on `STUDENT.SSN` and `ENROLL.SSN+CourseID`

(a) What is logical independence in this context?
(b) What is physical independence?

<details>
<summary>Solution</summary>

(a) **Logical independence:** The ability to change the internal schema (e.g., add a new index, change file organization) without affecting the conceptual schema or the external view. The registrar still sees the same data the same way.

(b) **Physical independence:** The ability to change the physical storage (e.g., move from one disk to another, change the block size) without affecting the internal schema or anything above it. The DBMS handles the translation.
</details>

---

## 22. Glossary of Key Terms

| Term | Definition |
|---|---|
| **ACID** | Atomicity, Consistency, Isolation, Durability — properties of a transaction |
| **Attribute** | A property of an entity |
| **BCNF** | Boyce-Codd Normal Form — every FD's LHS is a superkey |
| **Cardinality** | (1) Number of tuples in a relation instance. (2) In a relationship, the number of instances of B related to one A (1:1, 1:N, M:N) |
| **Candidate key** | Minimal superkey — no attribute can be removed without losing uniqueness |
| **Cartesian product** | R × S — all pairs of tuples from R and S |
| **Composite attribute** | Attribute made of sub-parts (e.g., Address) |
| **Conceptual schema** | The global view of the entire database — entities, relationships, constraints |
| **Concurrency control** | DBMS component that manages simultaneous access by multiple users |
| **Constraint** | A restriction on the data (domain, key, foreign key, check) |
| **DDL** | Data Definition Language — defines schema |
| **Degree** | (1) Number of participating entity types in a relationship. (2) Number of columns in a relation. |
| **Denormalization** | Re-joining relations in higher NF into a lower-NF base relation (for performance) |
| **Dependency (functional)** | X → Y means X's value determines Y's value |
| **DML** | Data Manipulation Language — manipulates data |
| **Domain** | The set of allowed values for an attribute |
| **Entity** | A thing (person, place, object, event) about which data is stored |
| **ER model** | Entity-Relationship model — conceptual data model using entities, attributes, relationships |
| **External schema** | A user's view of the database; can have many external schemas |
| **Foreign key** | An attribute in one table that is a primary/candidate key in another |
| **Functional dependency** | See Dependency |
| **Generalization** | Bottom-up identification of common attributes into a superclass |
| **Index** | A data structure to speed up data retrieval (e.g., B+-tree, hash) |
| **Instance** | The current set of tuples in a relation |
| **Integrity constraint** | A rule restricting the data that can be stored |
| **Internal schema** | The physical storage details — files, indexes, access paths |
| **Join** | Combining related tuples from two relations into one |
| **Key attribute** | An attribute that is part of some candidate key |
| **Logical data independence** | Internal schema can change without affecting conceptual schema |
| **Multi-valued attribute** | Attribute that can have multiple values per entity (e.g., Phone) |
| **Normalization** | Decomposing relations to reduce redundancy and anomalies |
| **NULL** | Special value meaning "unknown", "not applicable", or "unavailable" |
| **Physical data independence** | Physical storage can change without affecting internal schema |
| **Primary key** | The candidate key chosen to be the main identifier |
| **Prime attribute** | An attribute that is part of any candidate key |
| **Query optimization** | Choosing the most efficient execution strategy for a query |
| **Recovery** | Restoring the database to a consistent state after a failure |
| **Referencing table** | The table that contains the foreign key |
| **Referenced table** | The table whose primary key is referenced by a foreign key |
| **Relation** | A table — the basic structure in the relational model |
| **Schema** | The structure of a relation (or database) — names, types, constraints |
| **Serial schedule** | Schedule where one transaction runs completely before the next |
| **Serializable schedule** | Non-serial schedule whose effect equals some serial schedule |
| **Specialization** | Top-down identification of sub-classes with additional attributes |
| **SQL** | Structured Query Language — the standard language for relational DBs |
| **Strong entity** | An entity that has a primary key of its own |
| **Superkey** | Any set of attributes that uniquely identifies an entity |
| **Transaction** | A logical unit of work — all or none |
| **Tuple** | A row in a relation |
| **Weak entity** | An entity that has no primary key of its own; depends on an identifying entity |

---

## 🔗 Related Notes (links to be created as you build the rest)

- [[Fundamentals of Programming]]
- [[Data Structures & Algorithms]]
- [[Object Oriented Programming]]
- [[Computer Architecture & Organization]]
- [[Digital Logic Design]]
- [[Operating Systems]]
- [[Microcontroller & Interfacing]]
- [[Data Communication & Computer Networks]]
- [[Computer Systems Security]]
- [[Distributed Systems]]
- [[Compiler Design]]
- [[Introduction to AI]]

---

## 📋 Quick Recall Card (for final review)

```
Q: What are the 3-schema levels?
A: External (user view) → Conceptual (global logical) → Internal (physical storage)

Q: What are the 4 normal forms in order?
A: 1NF (atomic) → 2NF (no partial dep) → 3NF (no transitive dep) → BCNF (LHS is superkey)

Q: What are the ACID properties?
A: Atomicity, Consistency, Isolation, Durability

Q: What are the 3 update anomalies?
A: Modification, Insertion, Deletion

Q: 3 rules for ER → relational mapping?
A: (1) Entities → tables; (2) Attributes → columns (composite decomposed, multi-valued gets own table);
   (3) Relationships → FKs (1:1 / 1:N / M:N)

Q: 4 types of FK violation responses?
A: NO ACTION, CASCADE, SET NULL, SET DEFAULT
```
