
'use client';

import Image from "next/image";
import { useState } from "react";
import shahdat from '@/public/shahdat1.png';


const BlogBtn = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => {
        console.log('clicked ');
        setShow(!show)
      }} className='mt-8 px-4 py-1 bg-amber-700'>
        {show ? 'hide image' : 'show image'}
        </button>

      <div className="">
        {
        show &&
        // <Image src={shahdat} quality={100} placeholder="blur" alt="shahdat"/>
        <Image src='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww' alt="image" width={200} height={300}/>
      }
      </div>
    </div>
  );
};

export default BlogBtn;