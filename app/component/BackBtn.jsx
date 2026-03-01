'use client'

import { useRouter } from "next/navigation";

const BackBtn = () => {
  const router = useRouter();

  return (
    <div onClick={() => {
      router.back();
    }} className='px-4 py-1 bg-blue-500 w-fit rounded-lg'>
      <button>Back</button>
    </div>
  );
};

export default BackBtn;