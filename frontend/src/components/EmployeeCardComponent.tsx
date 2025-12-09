import type { EmployeeType } from "../types/EmployeeType";

interface EmployeeCardProps{
    employeeData: EmployeeType;
}

const EmployeeCardComponent = ({employeeData}:EmployeeCardProps) => {
    const {name, salary, address} = employeeData;
  return (
    <div className="m-2 p-2 border rounded gap-2 w-fit">
      <h1>Name: {name}</h1>
      <h1>Salary: {salary}</h1>
      <h1>Address: {address.city}, {address.country}</h1>
    </div>
  )
}

export default EmployeeCardComponent
