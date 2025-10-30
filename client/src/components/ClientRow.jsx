import { useMutation } from '@apollo/client'
import React from 'react'
import { FaTrash } from 'react-icons/fa'
import { DELETECLIENT } from '../mutations/clientMutations'
import { GET_CLIENTS } from '../queries/clientQueries';
import { getAvatarColor } from './Clients';
import { GET_PROJECTS } from '../queries/projectQueries';

export default function ClientRow({client}) {
  const [deleteClient] = useMutation(DELETECLIENT,{
    variables:{ id: client.id },
     refetchQueries: [{query: GET_CLIENTS}, {query: GET_PROJECTS}],

    // update(cache, {data:{deleteClient}}){
    //   const {clients} = cache.readQuery({query:GET_CLIENTS});
    //   cache.writeQuery({
    //     query:GET_CLIENTS,
    //     data:{clients:clients.filter(client=>client.id !== deleteClient.id)},
    //   });
    // }
  });
  return (
    <tr>
        <td className='d-flex align-items-center gap-1'>
          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              backgroundColor: getAvatarColor(client.name),
              color: "white",
              fontWeight: "bold",
              fontSize: "16px",
              textTransform: "uppercase",
              flexShrink: 0, //prevent shrinking
            }}>
            {client.name ? client.name.charAt(0).toUpperCase() : "?"}
            </div>
          {client.name}
          </td>
        <td>{client.email}</td>
        <td>{client.phone}</td>
        <td>
            <button className="btn btn-danger btn-sm" onClick={deleteClient}>
                <FaTrash/>
            </button>
        </td>
    </tr>
  )
}
