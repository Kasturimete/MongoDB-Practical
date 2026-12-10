

// 1. Create database
use studentdb

// 2. Create collection
db.createCollection("student")

// 3. Insert student records
db.student.insertMany([
    { id: 1, name: "Rahul", course: "BCA", marks: 85 },
    { id: 2, name: "Priya", course: "BCA", marks: 90 },
    { id: 3, name: "Amit", course: "BSc", marks: 75 },
    { id: 4, name: "Sneha", course: "BSc", marks: 80 },
    { id: 5, name: "Rohit", course: "BCA", marks: 70 }
])

// 4. Display all records
db.student.find()

// 5. Calculate average marks
db.student.aggregate([
    {
        $group: {
            _id: null,
            averageMarks: { $avg: "$marks" }
        }
    }
])

// 6. Group students by course
db.student.aggregate([
    {
        $group: {
            _id: "$course",
            averageMarks: { $avg: "$marks" }
        }
    }
])

// 7. Create index on name
db.student.createIndex({ name: 1 })

// 8. Display indexes
db.student.getIndexes()
