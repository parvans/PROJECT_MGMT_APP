import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import { UPDATE_PROJECT } from '../mutations/projectMutations';
import { GET_PROJECT } from '../queries/projectQueries';
import { useMutation } from '@apollo/client';

export default function EditProjectButton({ data, setMode }) {

    const [name,setName] = useState(data.name);
    const [description,setDescription] = useState(data.description);
    const [status, setStatus] = useState(() => {
    if (data.status === "Not Started") return "new";
    if (data.status === "In Progress") return "progress";
    if (data.status === "Completed") return "completed";
    return "new";
    });

    const [updateProject] = useMutation(UPDATE_PROJECT, {
        variables:{ id: data.id, name, description, status },
        refetchQueries:[{query:GET_PROJECT, variables:{id: data.id}}]
    });

    const handleSubmit = async(e) => {
        e.preventDefault();
        if(name === '' || description === '' || status === '') return toast.error('Please fill in all fields');
        await updateProject(data.id,name,description,status);
        toast.success('Successfully Updated Project');
        setMode(false);
    
    }

    return (
        <div className="mt-5">
            <h3>Update Project Details</h3>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className='form-label'>Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id='name'
                        value={name}
                        placeholder='Name'
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className='form-label'>Description</label>
                    <textarea
                        className="form-control"
                        id='description'
                        value={description}
                        placeholder='Description'
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className='form-label'>Status</label>
                    <select
                        id="status"
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="new">Not started</option>
                        <option value="progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <button type='submit' className="btn btn-primary">Submit</button>
            </form>
            <Toaster 
                position="top-center"
                reverseOrder={false}
            />
        </div>
    )
}
