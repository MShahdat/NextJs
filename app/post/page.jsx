import React from 'react';
import GetAllPost from '../../lib/GetAllPost';
import Link from 'next/link';

const page = async () => {
  const post = await GetAllPost();
  // console.log(post);

  return (
    <div>
      this is the post page
      <div className='mt-8'>
        {
          post.map((po) => (
            <div key={po.id} className='pb-8'>
              <p><Link href={`/post/${po.id}`}>Title: {po.title}</Link></p>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default page;