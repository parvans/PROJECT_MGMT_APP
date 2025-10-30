import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GET_PROJECT } from '../queries/projectQueries';
import { useQuery } from '@apollo/client';
import Spinner from '../components/Spinner';
import ClientInfo from '../components/ClientInfo';
import DeletePrjButton from '../components/DeletePrjButton';
import EditProjectButton from '../components/EditProjectButton';

export default function Project() {
    const { id } = useParams();
    const { loading, error, data } = useQuery(GET_PROJECT, { variables: { id } });
    const [editMode, setEditMode] = useState(false);

    if(loading) return <Spinner/>
    if(error) return <p>Something Went Wrong</p>
    let color = ""
    if(data.project.status === 'new') color = 'blue'
    else if(data.project.status === 'progress') color = 'yellow'
    else if(data.project.status === 'completed') color = 'green'

  return (
    <>
    {
        !loading && !error && (
            <div className="mx-auto w-75 card p-5">
                <Link to="/" className="btn btn-light btn-sm w-25 d-inline ms-auto">Back</Link>
                {editMode ? (
                    
                    <EditProjectButton data={data.project} setMode ={setEditMode}/>
                ):(
                    <>
                        <h1>{data.project.name}</h1>
                        <p>{data.project.description}</p>
                        <h5 className="mt-3">Project Status</h5>
                        <p className="lead" style={{color:`${color}`}}>
                            {data.project.status}
                            </p>
                        <ClientInfo client={data.project.client}/>
                        {/* <EditProjectButton data={data.project} setMode ={setEditMode}/> */}
                            
                            <DeletePrjButton id={data.project.id} setMode={setEditMode}/>

                    </>
                )}
            </div>
        )
    }
    </>
  )
}
