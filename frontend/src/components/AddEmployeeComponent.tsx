import { useForm } from "react-hook-form"
import type { EmployeeType } from "../types/EmployeeType"
interface AddEmployeeComponent{
    handleClick: (newEmployee: EmployeeType) => void;
}

const AddEmployeeComponent = ({handleClick}:AddEmployeeComponent) => {
    const { register, handleSubmit } = useForm<EmployeeType>()

    // const onClick = () => {
    //     handleClick();
    // }

    return (
        <div>
            <h1 className="flex items-center justify-center mb-2">Add Employee</h1>
            <form onSubmit={handleSubmit(handleClick)} className="flex flex-col max-w-md mx-auto gap-2 p-2 border rounded">
                <label>Name</label>
                <input
                    {...register("name", { required: true })}
                    type="text"
                    placeholder="Enter Name"
                    className="border p-1 px-2" />
                <label>Salary</label>
                <input
                    {...register("salary", { required: true })}
                    type="text"
                    placeholder="e.g., 100000"
                    className="border p-1 px-2" />
                <label>Address:</label>
                <label>City</label>
                <input
                    {...register("address.city", { required: true })}
                    type="text"
                    placeholder="City"
                    className="border p-1 px-2" />
                <label>Country</label>
                <input
                    {...register("address.country", { required: true })}
                    type="text"
                    placeholder="Country"
                    className="border p-1 px-2" />
                <button type="submit" className=" px-4 py-2 rounded w-1/2 bg-blue-500 text-white">ADD EMPLOYEE</button>
            </form>
        </div>
    )
}

export default AddEmployeeComponent
