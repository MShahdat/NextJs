import React from 'react';

const Comments = async ({promise}) => {
  const comments = await promise
  console.log(comments)

  
  return (
    <div>
      <p className='font-semibold text-lg uppercase underline'>all comments</p>
        <div>
          {comments.map((co) => (
            <div key={co.id} className='space-y-1 pb-8'>
              <p>Name: {co.name}</p>
              <p>Email: {co.email}</p>
              <p>comment: {co.body}</p>
            </div>
          ))}
        </div>
    </div>
  );
};

export default Comments;