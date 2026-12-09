export const getDestinations = async()=>{
    const res = await fetch(`http://localhost:5000/destinations`)
    const data = await res.json()
    return data
}

export const getSingleDestination = async(id)=>{
    const res = await fetch(`http://localhost:5000/destinations/${id}`)
    const data = await res.json()
    return data
}