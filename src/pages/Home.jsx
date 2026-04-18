import { useEffect, useState } from "react";
import axios from 'axios'
import { Link, useSearchParams } from "react-router-dom";
import Banner from "../components/homeComponents/Banner";

export default function Home() {
  const [users, setUsers] = useState();
  const [searchParams, setSearchParams] = useSearchParams();

  const fetchUsers = () => {
    axios.get('https://jsonplaceholder.typicode.com/users')
    .then(({data}) => setUsers(data))
    .catch((e) => console.log(e))
  }

  const search = searchParams.get('search') || ''

  const handleSearch = (e) => {
    const value = e.target.value;

    if (value) {
      setSearchParams({search: value})
  }
  else {
    setSearchParams({})
  }}

const filteredUsers = users?.filter((user) => user?.name?.toLowerCase().includes(search?.toLowerCase()))

  useEffect(() => { 
    fetchUsers();
  }, [])
  return (
    <div>
        Home
        <Banner />
        <h1>Users: </h1>
        <p>Search</p>
        <input value={search} onChange={handleSearch} type="text" placeholder="Search users..." />
        {
          filteredUsers?.map((user) =>(
            <Link to={`/users-detail/${user.id}`}>
              <h2>{user.name}</h2>
            </Link>
          ))
        }
    </div>
  )
  }