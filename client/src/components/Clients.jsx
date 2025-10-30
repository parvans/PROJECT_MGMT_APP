import { useQuery } from '@apollo/client';
import ClientRow from './ClientRow';
import { GET_CLIENTS } from '../queries/clientQueries';
import Spinner from './Spinner';

// Simple color palette
const avatarColors = [
  "#FF6B6B", "#FF8C42", "#FFD93D", "#6BCB77", "#4D96FF",
  "#845EC2", "#FF9671", "#FFC75F", "#008E9B", "#C34A36"
];

// Function to pick a color based on name's first letter
export const getAvatarColor = (name) => {
  if (!name) return "#6C757D";
  const charCode = name.toUpperCase().charCodeAt(0);
  const index = charCode % avatarColors.length;
  return avatarColors[index];
};

// Function to get the first letter
export const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "?");


export default function Clients() {
    const {loading, error, data} = useQuery(GET_CLIENTS);
    if(loading) return <Spinner/>
    if(error) return <p>Something Went Wrong</p>
    
  return (
    <>
    {!loading && !error && (
        <table className='table table-hover mt-3'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {
                    data.clients.map((client)=>(
                        <ClientRow key={client.id} client={client}/>
                    ))
                }
            </tbody>
        </table>
    )}
    </>
  )
}
