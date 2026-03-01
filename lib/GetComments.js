

export async function GetComments (id) {

  // console.log(id)
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
    cache: 'force-cache',
  });
  
  return res.json()
}