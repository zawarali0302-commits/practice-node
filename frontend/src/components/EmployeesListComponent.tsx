import type { EmployeeType } from "../types/EmployeeType"
import EmployeeCardComponent from "./EmployeeCardComponent";


interface EmployeesListComponentProps {
    employeesList: EmployeeType[];
}

const EmployeesListComponent = ({ employeesList }: EmployeesListComponentProps) => {
    return (
        <div>
            <ul className="flex flex-wrap">
                {employeesList.map((emp) => (

                    <li key={emp.id}>
                        <EmployeeCardComponent employeeData={emp} />
                    </li>

                ))}
            </ul>
        </div>
    )
}

export default EmployeesListComponent
