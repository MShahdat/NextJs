
import BlogBtn from '@/app/component/BlogBtn'

const page = async ({params} 
  : {
    params:Promise<{id: string}>
  }
) => {
  
  const id = (await params)
  console.log(id)

  return (
    <div>
      <h1>this blog id is: {id.id}</h1>
      <BlogBtn/>
    </div>
  );
};

export default page;