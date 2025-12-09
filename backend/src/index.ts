import express from 'express'
import cors from 'cors'
import { EmployeeType } from '../types/EmployeeType';


const employees: EmployeeType[] = [
    {
        id: 1,
        name: "zawar",
        salary: 50000,
        address: {
            city: "Lahore",
            country: "Pakistan"
        }
    },
    {
        id: 2,
        name: "zawar",
        salary: 50000,
        address: {
            city: "Lahore",
            country: "Pakistan"
        }
    },
    {
        id: 3,
        name: "zawar",
        salary: 50000,
        address: {
            city: "Lahore",
            country: "Pakistan"
        }
    }
]


const app = express();
const PORT = 3000;

app.use(cors());

app.get('/employees', (req, res) => {
    res.send(employees)
})


app.get('/employees/:id', (req, res) => {
    const employeeId = Number(req.params.id);

    const employee: EmployeeType | undefined = employees.find((emp) => emp.id == employeeId)

    if(!employee){
        return res.status(404).send("employee not found")
    }

    res.json(employee)
})



app.listen(PORT, () => console.log("server is running at http://localhost:3000/"))