# Source extract: 3-Chapter Three - (Relational Database Design).pdf

_Pages: 67_


## Page 1

Chapter 3: Relational Database 
Design
Adama Science and Technology University 
School of Electrical Engineering and Computing
Department of CSE
CSEg 2208: Database Systems
(2022)

## Page 2

Outline
Mapping conceptual schema to a relational schema 
Integrity constraints 
Relational algebra and relational calculus 
Functional dependency 
Normalization and Normal Forms 
06/21/22
2

## Page 3

Relational Model: Logical 
Design
What is the Relational Model:
Relations,
Domain Constraints.
SQL
Integrity Constraints
Translating an ER diagram to the Relational Model and SQL
06/21/22
3

## Page 4

Relational Databases
A relational database consists of a collection of tables:
Each table has a unique name,
Each row represents a uidgle entity.
A table corresponds to the mathematical concept of a relation:
Relations corresponds to tables,
Tuples corresponds to rows.
06/21/22
4

## Page 5

Relations
The key construct in the relational model is a relation:
A DB is a collection of relations.
Relations consist of a relation instance and a relation schema:
A relation instance corresponds to an actual table with a set of 
rows.
A relation schema consists of the column headings of the table.
06/21/22
5

## Page 6

Relation Schema
A schema describes:
The relation's name,
The name of each column in the table, also known as a field, or 
attribute,
The domain of each field.
Each domain has a set of associated values like a type.
For example, the Customer relation:
Customer = (CID, fname, lname, age, income),
The schema should also specify the domain of each attribute,
06/21/22
6

## Page 7

Relation Schema
A domain of a field is similar to the type of a variable. 
The values that can appear in a field are restricted to the field's domain.
06/21/22
7

## Page 8

Relation Instance
A relation instance is a set of tuples, or records.
Each tuple has the same number of fields as the schema.
No two rows (tuples) are identical:
As each relation is defined to be a set of unique tuples or rows.
A set is a collection of distinct values.
In practice DBMS allow tables to have duplicate rows in some 
circumstances.
The order of the rows is not important.
06/21/22
8

## Page 9

More Terminology
The degree (or arity) of a relation is the number of fields (or 
columns)
The degree of the Customer relation is 5.
The cardinality of a relation instance is the number of tuples in it
The cardinality of the Customer relation instance is 4.
A relational database is a collection of relations with distinct 
relation names.
A relational database schema is the collection of schemas for all 
relations in the database.
06/21/22
9

## Page 10

SQL DDL: Creating Tables in 
SQL
SQL stands for Structured Query Language.
SQL is divided into two parts:
Data Manipulation Language (DML) which allows users to create, 
modify and query data.
Data Definition Language (DDL) which is used to define external 
and conceptual schemas.
The DDL supports the creation, deletion and modification of 
tables.
Including the specification of domain constraints and other 
constraints.
06/21/22
10

## Page 11

Creating Tables
To create a table use the CREATE TABLE statement.
Specify the table name, field names and domains.
For example, to create the Customer table:
06/21/22
11

## Page 12

Inserting Records
To insert a record into an existing table use the INSERT statement: 
The list of column names is optional.
If omitted the values must be in the same order as the columns.
06/21/22
12

## Page 13

Deleting Records
To delete a record use the DELETE statement:
The WHERE clause specifies the record(s) to be deleted.
06/21/22
13
Be careful, the following SQL query deletes all the records in a 
table.

## Page 14

Modifying Records
Use the UPDATE statement to modify a record, or records, in a 
table.
Note that the WHERE statement is evaluated before the SET 
statement.
An UPDATE statement may affect more than one record.
06/21/22
14

## Page 15

Deleting Tables
To delete a table use the DROP TABLE statement.
This not only deletes all of the records but also deletes the table 
schema.
06/21/22
15

## Page 16

Modifying Tables
Columns can be added or removed to tables using the ALTER 
TABLE statement:
ADD to add a column and,
DROP to remove a column.
06/21/22
16

## Page 17

Integrity Constraints
An integrity constraint restricts the data that can be stored in a 
DB.
To prevent invalid data being added to the DB.
E.g. two people with the same ID or
Someone with a negative age.
When a DB schema is defined, the associated integrity 
constraints should also be specified.
A DBMS checks every update to ensure that it does not violate 
any integrity constraints.
06/21/22
17

## Page 18

Types of Integrity Constraints
Domain Constraints:
Specified when tables are created by selecting the type of the data.
E.g. age INTEGER
Key Constraints:
Identifies primary keys and other candidate keys.
Foreign Key Constraints:
References primary keys of other tables.
06/21/22
18

## Page 19

Key Constraints
A key constraint states that a minimal subset of the fields in a 
relation is unique.
I.e. a candidate key
SQL allows two sorts of key constraints.
The UNIQUE statement identifies candidate keys.
Records may not have duplicate values for the set of attributes 
specified in the UNIQUE statement.
A PRIMARY KEY identifies the primary key:
Records may not have duplicate primary keys and,
May not have null values for primary key attributes.
06/21/22
19

## Page 20

Identifying Key Constraints
Assume that a patient can be uniquely identified by either PID.  
Pid is chosen as the primary key.
06/21/22
20

## Page 21

Converting ERDs to a DB
Assume that a patient can be uniquely identified by either PID.  
Pid is chosen as the primary key.
06/21/22
21

## Page 22

Logical Database Design
The ER model is an initial high level design which can be 
translated into a relational schema.
And therefore into SQL.
Each entity and relationship set can be represented by a unique 
relation:
Although some relationship sets do not need to be represented by 
separate relations.
SQL constraints should be included in DB tables to represent 
constraints identified in the ERD.
06/21/22
22

## Page 23

Three basic rules to convert ER 
into tables or relations:
Rule 1: Entity Names will automatically be table names.
Rule 2: Mapping of attributes: attributes will be columns of the 
respective tables.
Atomic or single-valued or derived or stored attributes will be 
columns
Composite attributes: the parent attribute will be ignored and the 
decomposed attributes (child attributes) will be columns of the 
table.
Multi-valued attributes: will be mapped to a new table where the 
primary key of the main table will be posted for cross referencing.
06/21/22
23

## Page 24

Three basic rules to convert ER 
into tables or relations:
Rule 3: Relationships: relationship will be mapped by using a 
foreign key attribute. Foreign key is a primary or candidate key of 
one relation used to create association between tables. 
One-to-One Cardinality: post the primary or candidate key of one 
of the table into the other as a foreign key.
One-to-Many Cardinality: Post the primary key or candidate key 
from the “one” side as a foreign key attribute to the “many” side. 
E.g.: For a relationship called “Belongs To” between Employee 
(Many) and Department (One) the primary or candidate key of the 
one side which is Department should be posted to the many side 
which is Employee table.
06/21/22
24

## Page 25

Three basic rules to convert ER 
into tables or relations:
Many-to-Many Cardinality: for relationships having many to 
many cardinality, one has to create a new table (which is the 
associative entity) and post primary key or candidate key from 
the participant entities as foreign key attributes in the new table 
along with some additional attributes (if applicable).
06/21/22
25

## Page 26

Translating Entity Sets…..
A table that represents a (strong) entity set should have the 
following characteristics.
One column for each attribute,
Each row represents a unique entity,
The domain of each attribute should be known and specified in the 
table,
The primary key should be specified in the table,
Other constraints that have been identified outside the ER model 
should also be created where possible,
06/21/22
26

## Page 27

Entity Sets
06/21/22
27

## Page 28

Relationship Sets
The attributes of a relationship set are:
The primary keys of the participating entity sets, and
Any descriptive attributes of the relationship set.
The mapping cardinalities of the entities involved in a relationship 
determine:
The primary key of the relationship set and,
Whether or not the relationship set needs to be represented as a 
separate table.
Foreign keys should be created for the attributes derived from the 
participating entity sets.
06/21/22
28

## Page 29

Relationship Sets With No 
Cardinality Constraints
A separate table is required to represent a relationship set with 
no cardinality constraints.
I.e. relationships that are many to many.
The primary key of the relationship set is the union of the 
attributes derived from its entity sets.
A compound key made up of the primary keys of the participating 
entity sets.
Attributes derived from its entity sets should be declared as 
foreign keys.
06/21/22
29

## Page 30

Relationship Set to Table
06/21/22
30

## Page 31

Relationship Set to Table …
06/21/22
31

## Page 32

Many-to-One Relationship
06/21/22
32

## Page 33

Example 2: Map ER Diagram to 
Tables
06/21/22
33
Example to illustrate the major rules in 
mapping ER to relational schema:

## Page 34

Example 2: Map ER Diagram to 
Tables
06/21/22
34

## Page 35

Example 2: Map ER Diagram to 
Tables
06/21/22
35

## Page 36

Example 2: Map ER Diagram to 
Tables
06/21/22
36

## Page 37

Enforcing Integrity Constraints
Whenever a table with a constraint is modified the constraint must be 
checked.
A modification can be a deletion, a change (update) or an insertion of a 
record.
If a transaction violates a constraint what happens?
Primary key constraints:
A primary key constraint can be violated in two ways:
A record can be changed or inserted so that it duplicates the primary key of 
another record in the table or
A record can be changed or inserted so that (one of) the primary key 
attribute(s) is null.
In either case the transaction is rejected.
06/21/22
37

## Page 38

Enforcing Foreign Keys
Consider these schema:
Customer = (cid, fname, lname, age, income)
Account = (accnum, balance, type, cid)
cid in Account is a foreign key referencing Customer.
06/21/22
38

## Page 39

Foreign Keys – Insertions in the 
Referencing Table
06/21/22
39

## Page 40

Foreign Keys – Updates to the 
Referencing Table
06/21/22
40

## Page 41

Foreign Keys – Deletions in the 
Referenced Table
06/21/22
41

## Page 42

Foreign Keys – Updates to the 
Referenced Table
06/21/22
42

## Page 43

Foreign Key Violations
A deletion or update transaction in the referenced table may violate 
a foreign key.
Different responses can be specified in SQL:
Reject the transaction (the default) – NO ACTION
Delete or update the referencing record – CASCADE
Set the referencing record's foreign key attribute(s) to null (only on 
deletion) – SET NULL
Set the referencing record's foreign key attribute(s) to a default 
value (only on deletion) – SET DEFAULT
The default value must be specified in the foreign key.
06/21/22
43

## Page 44

Class Hierarchies
There are two basic approaches to translating class hierarchies to 
tables.
Create separate tables for the superclass and for each subclass:
The superclass table only contains attributes of the superclass entity.
The subclass tables contain their own attributes, and the primary key 
attributes of the superclass.
Superclass attributes are declared as both the primary key and a foreign 
key in the subclasses.
Cascade deletion of superclass records to subclasses.
Or …
06/21/22
44

## Page 45

Class Hierarchies …
Create tables for the subclasses only:
The subclass tables contain their attributes, and all of the attributes 
of the superclass.
The primary key of the subclass is the primary key of the 
superclass.
This assumes that there are no entities in the superclass that are not 
entities in a subclass:
i.e. That a coverage constraint exists.
06/21/22
45

## Page 46

Subclasses … Either
06/21/22
46

## Page 47

Subclasses … Or
06/21/22
47

## Page 48

Functional Dependencies and 
Normalization
Functional Dependencies (FDs)
Definition of FD
Inference Rules for FDs
Equivalence of Sets of FDs
Minimal Sets of FDs 
Normal Forms
First Normal Form
Second Normal Form
Third Normal Form
Boyce-Codd Normal Form
06/21/22
48

## Page 49

Functional Dependencies and 
Normalization
Simplified version of the COMPANY relational databases schema 
06/21/22
49

## Page 50

Functional Dependencies and 
Normalization
Redundant Information in rows and Update Anomalies: 
Mixing attributes of multiple entities may cause problems.
Information is stored redundantly wasting storage.
Problems with update anomalies: Insertion, Deletion  and 
Modification anomalies .
UPDATE ANOMALY - Consider the relation:
EMP_PROJ ( Emp#, Proj#, Ename, Pname, No_hours)
Update Anomaly: Changing the name of  project number P1 from 
“Billing” to “Customer-Accounting” may cause this update to be 
made for all 100 employees working on project P1. 
06/21/22
50

## Page 51

Functional Dependencies and 
Normalization
Insert  Anomaly: Cannot insert a project unless an employee is 
assigned to 
Inversely - Cannot insert an employee unless an he/she is 
assigned to a project. 
Delete Anomaly: When a project is deleted, it will result in 
deleting all the employees who work on that project. Alternately, 
if an employee is the sole employee on a project, deleting that 
employee would result in deleting the corresponding project.
06/21/22
51

## Page 52

Functional Dependencies and 
Normalization
06/21/22
52

## Page 53

Functional Dependencies and 
Normalization
06/21/22
53

## Page 54

Functional Dependencies and 
Normalization
Guideline to Redundant Information in Tuples.
GUIDELINE 1: Design a schema that does not suffer from the insertion, 
deletion and update anomalies. If there are any present, then note them so that 
applications can be made to take them into account.
GUIDELINE 2: Relations should be designed such that their tuples will have 
as few NULL values as possible.
Attributes that are NULL frequently could be placed in separate relations 
(with the primary key).
Reasons for nulls:

Attribute not applicable or invalid,

Attribute value unknown  (may exist),

Value known to exist, but unavailable. 
 
06/21/22
54

## Page 55

Functional Dependencies
Functional dependencies (FDs) are used to specify formal measures  of the 
"goodness" of relational designs.
FDs are constraints that are derived from the meaning  and interrelationships  
of the data attributes.
A set of attributes X functionally determines  a set of attributes Y if the value 
of X determines a unique value for Y.
X -> Y holds if whenever two tuples have the same value for X, they must 
have  the same value for Y
For any two tuples t1 and t2 in any relation instance r(R): If  t1[X]=t2[X], 
then  t1[Y]=t2[Y]
X -> Y in R specifies a constraint  on all relation instances r(R)
Written as X -> Y; can be displayed graphically on a relation schema  which 
is  denoted by the arrow: 
FDs are derived from the real-world constraints on the attributes. 
06/21/22
55

## Page 56

Functional Dependencies: 
Examples
Social security number determines employee name SSN -> 
ENAME.
Project number determines project name and location 
PNUMBER -> {PNAME, PLOCATION}.
Employee ssn and project number determines the hours per week 
that the employee works on the project {SSN, PNUMBER} -> 
HOURS.  
If K is a key of R, then K functionally determines all attributes 
in R (since we never have two distinct tuples with t1[K]=t2[K]). 
06/21/22
56

## Page 57

Normal Forms
Normalization of Relations
Normalization: The process of decomposing unsatisfactory "bad" 
relations by breaking up their attributes into smaller relations.
Normal form: Condition using keys and FDs of a relation to certify 
whether a relation schema is in a particular normal form. 
1NF,2NF, 3NF, BCNF based on keys and FDs of a relation schema. 
Denormalization: the process of storing the join of higher normal 
form relations as a base relation—which is in a lower normal form. 
06/21/22
57

## Page 58

Keys and Attributes 
Participating
A super-key of a relation schema R = {A1, A2, ...., An} is a set 
of attributes S subset-of R with the property that no two tuples t1 
and t2 in any legal relation state r of R will have t1[S] = t2[S] 
A key K is a super-key with the additional property that removal 
of any attribute from K will cause K not to be a superkey any 
more. 
 If a relation schema has more than one key, each is called a 
candidate key. One of the candidate keys is arbitrarily designated 
to be the primary key, and the others are called secondary keys.
A Prime attribute must be a member of some candidate key
06/21/22
58

## Page 59

First Normal Form 
Disallows composite attributes and multivalued attributes , whose 
values for an individual tuple are non-atomic.
06/21/22
59

## Page 60

First Normal Form 
06/21/22
60

## Page 61

Disadvantages of INF
Introduces redundancy
Much of the data needs to be repeated.
Insert anomalies
A Project cannot be inserted if it doesn't have at least one empoyee
Delete anomalies
Deleting the last employee of a project also deletes the project.
Update anomalies
Many records may have to be changed to change the value of one 
attribute.
06/21/22
61

## Page 62

Second Normal Form
Prime attribute - attribute that is member of the primary key K.
Full functional dependency - a FD  Y -> Z where removal of any 
attribute from Y means the FD does not hold any more.
Examples:
- {SSN, PNUMBER} -> HOURS is a full FD 
since neither SSN -> HOURS nor PNUMBER -> HOURS hold. 
- {SSN, PNUMBER} -> ENAME is not  a full FD (it is called a 
partial dependency ) since SSN -> ENAME also holds 
 A relation schema R is in second normal form (2NF) if every 
non-prime attribute A in R is fully functionally dependent on the 
primary key.
06/21/22
62

## Page 63

Second Normal Form
06/21/22
63

## Page 64

Disadvantages of 2NF
Second Normal Form only considers partial key dependencies. 
And ignores any non-key dependencies.
Therefore 2NF may still result in the same problems observed 
with 1NF, that is:
Redundancy,
Insert, delete and update anomalies.
06/21/22
64

## Page 65

Third Normal Form
Transitive functional dependency - a FD  X -> Z that can be 
derived from two FDs   X -> Y and Y -> Z. 
Examples:
SSN -> DMGRSSN is a transitive FD since SSN -> DNUMBER 
and DNUMBER -> DMGRSSN hold. 
SSN -> ENAME is non-transitive  since there is no set of 
attributes X where SSN -> X and X -> ENAME.
A relation schema R is in third normal form (3NF) if it is in 2NF 
and  no non-prime attribute A in R is transitively dependent on 
the primary key.
06/21/22
65

## Page 66

Question & Answer
06/21/22
66

## Page 67

Thanks !!!
06/21/22
67
