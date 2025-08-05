import { useEffect, useState } from "react";
import axios from "axios";

const Students = () => {
    const [user, setUser] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const response = await axios.get('/users.json'); // Assuming file is in public folder
            console.log("Data:", response.data);
            setUser(response.data.user); // Use `.user` based on the corrected JSON
        } catch (error) {
            console.log("Exception Error: ", error);
        }
    };

    return (
        <div>
            <h2>Student List</h2>
            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Rollno</th>
                        <th>Name</th>
                        <th>Class</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        user.length > 0 ? (
                            user.map((stud) => (
                                <tr key={stud.rollno}>
                                    <td>{stud.rollno}</td>
                                    <td>{stud.name}</td>
                                    <td>{stud.class}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3">Students not found</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
};

export default Students;
