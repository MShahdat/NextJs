


export default async function GetAllPost () {
  
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10', {
    cache: 'force-cache',
    // cache: 'no-store',
    next: {
      revalidate: 30,
    }
  });

  // console.log(res)

  return res.json()
}