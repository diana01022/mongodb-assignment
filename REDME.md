
# MongoDB E-commerce Database Assignment

## Author
Diana Bohutska

## Description
This project is an e-commerce database created using MongoDB.
It contains 20 products divided into four categories:
- 5 laptops
- 5 phones
- 5 clothing items
- 5 books

## Technologies Used
- MongoDB
- Docker
- MongoDB Shell (mongosh)
- MongoDB Compass
- JavaScript

## How to Run

1. Start Docker Desktop.
2. Start the MongoDB container.
3. Open MongoDB Shell using `mongosh`.
4. Switch to the database:

```javascript
use ecommerce
```

5. Run the commands from `seed.js` to insert the products.
6. Run the queries from `queries.js` to search, update and delete products.

## Database Structure

Database: ecommerce

Collection: products

Each product contains:
- name (String)
- category (String)
- price (Number)
- available (Boolean)
- tags (Array)
- specifications (Object)
- createdAt (Date)
- _id (ObjectId)

## Testing Results

| Test | Result |
|---|---|
| Product without name | Accepted |
| Price as text | Accepted |
| Empty document | Accepted |
| Duplicate _id | Rejected |
| Additional field | Accepted |
| Negative price | Accepted |

MongoDB allows different fields and data types by default. However, each document must have a unique `_id`.

## Research Questions

### 1. What is a database, collection and document?
A database stores information. A collection stores related documents. A document represents one individual record, such as a product.

### 2. What is the difference between JSON and BSON?
JSON is a text format used to store and exchange data. BSON is a binary format used by MongoDB. BSON supports additional data types, such as Date and ObjectId.

### 3. What is _id?
_id is a unique identifier for every document. MongoDB creates it automatically if it is not provided.

### 4. Do all documents need the same fields?
No. Documents in the same collection can have different fields.

### 5. How would you do the same thing in a relational database?
I would use tables, rows and columns. Each product would be stored as a row in a products table.

### 6. How can you prevent invalid data in MongoDB?
You can use schema validation to require fields and restrict data types and values.

## Conclusion

In this assignment, I learned how to create a MongoDB database, insert documents, find products, sort data, update documents, delete documents and test data validation.
