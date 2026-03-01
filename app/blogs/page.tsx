import Link from 'next/link';
import React from 'react';
import BackBtn from '@/app/component/BackBtn.jsx'
const page = () => {
  const blgos = [
    {
      id: 1,
      title: 'blog 1',
      des: 'blog 1 description',
    },
    {
      id: 2,
      title: 'blog 2',
      des: 'blog 2 description',
    },
    {
      id: 3,
      title: 'blog 3',
      des: 'blog 3 description',
    },
    {
      id: 4,
      title: 'blog 4',
      des: 'blog 4 description',
    },
  ]
  return (
    <div>
      <BackBtn/>
      <span>this is the blogs page</span>
      <div className='flex gap-4 mt-8'>
        {
          blgos.map((item) => (
            <Link href={`/blogs/${item.id}`} key={item.id} className='bg-white text-black px-4 py-2 rounded-lg'>
              <h1>{item.title}</h1>
            </Link>
          ))
        }
      </div>
    </div>
  );
};

export default page;