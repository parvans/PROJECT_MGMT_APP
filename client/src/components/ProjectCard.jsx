import React from 'react'

export default function ProjectCard({project}) {
  return (
    <div className="col md-4 mt-3">
        <div className="card md-3">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                    <h5>{project.name}</h5>
                    <a href={`/project/${project.id}`} className="btn btn-light">View</a>
                </div>
                <p className="small">Status : <strong>{project.status}</strong></p>
            </div>
        </div>
    </div>
  )
}
