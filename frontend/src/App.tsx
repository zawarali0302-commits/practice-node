import { useEffect, useState } from "react";
import EmployeesListComponent from "./components/EmployeesListComponent"
import type { EmployeeType } from "./types/EmployeeType"
import AddEmployeeComponent from "./components/AddEmployeeComponent";





function App() {
  const [employees, setEmployees] = useState<EmployeeType[]>([])


  const fetchData = async () => {
    const response = await fetch("http://localhost:3000/employees");
    const data = await response.json();
    setEmployees(data);
  }

  useEffect(() => {
    fetchData()
  }, [])


  const addEmployee = (newEmployee: EmployeeType) => {
    console.log("employee added")
    setEmployees((prev) => [...prev ,newEmployee])
  }

  return (
    <>
      <AddEmployeeComponent handleClick = {addEmployee}/>
      <hr />
      <EmployeesListComponent employeesList={employees} />
    </>
  )
}

export default App
