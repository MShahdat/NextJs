import React, { Suspense } from 'react';
import GetPost from '../../../lib/GetPost';
import { GetComments } from '../../../lib/GetComments';
import Comments from '../../component/Comments';
import GetAllPost from '../../../lib/GetAllPost';


export async function generateMetadata({ params }) {

  const { id } = await params;
  const post = await GetPost(id)

  return {
    title: post.title,
    description: post.body,
  }
}

const page = async ({ params }) => {

  const { id } = await params;

  const postPromise = GetPost(id)
  const commentsPromise = GetComments(id)
  // console.log(comments)
  // console.log('single post', post)

  // const [post, comments] = await Promise.all([postPromise, commentsPromise]); 

  const post = await postPromise;


  return (
    <div className='mt-8'>
      <p className='font-semibold text-lg underline uppercase'>Post details:</p>
      <div className='mt-2 space-y-2'>
        <p>id: {post.id}</p>
        <p>Title: {post.title}</p>
        <p>Body: {post.body}</p>
      </div>
      <div className='mt-12'>
        <Suspense fallback = {
          <div className='py-8 text-center text-red-600'>comments loading....</div>
        }>
          <Comments promise = {commentsPromise} />
        </Suspense>
      </div>
    </div>
  );
};

export default page;


export async function generateStaticParams() {
  const post = await GetAllPost();

  return post.map((post) => ({
    id: post.id.toString(),
  }))
}