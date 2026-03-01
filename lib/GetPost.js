


export default async function GetPost (id) {

  // console.log(id)
  
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: 'force-cache',
  });

  // console.log(res)

  return res.json()
}