import type { Schema } from '../../amplify/data/resource'
import { generateClient } from 'aws-amplify/data'
import { useAuthenticator } from '@aws-amplify/ui-react'
import { useEffect, useState } from 'react';
import { StorageImage, FileUploader } from '@aws-amplify/ui-react-storage';
import { downloadData } from 'aws-amplify/storage';

const client = generateClient<Schema>()

export default function Posts() {
  const { user } = useAuthenticator();
  const [posts, setPosts] = useState<Schema["Post"]["type"][]>([]);

  const isAuthor = (author: string) => {
    if (user.userId == author) {
      return true
    } else {
      return false
    }
  }

  useEffect(() => {
    const sub = client.models.Post.observeQuery().subscribe({
      next: ({ items }) => {
        setPosts([...items]);
      },
    });

    return () => sub.unsubscribe();
  }, []);

  const createPost = async (path: string | undefined) => {
    const title = window.prompt("Title: ");
    if (!title) return;

    const newPost = await client.models.Post.create({
      title,
      email: user.signInDetails?.loginId,
      userId: user.userId,
      date: new Date().toLocaleString(),
      imagePath: path || undefined,
    })

    console.log("Create Post Result: ", newPost)
  };

  const editPost = async (id: string) => {
    const editedPost = await client.models.Post.update({
      id,
      title: window.prompt("Title?"),
      date: new Date().toLocaleString(),
    })

    console.log("Edit Post Result: ", editedPost)
  }

  const deletePost = async (id: string) => {
    const deletedPost = await client.models.Post.delete({ id })

    console.log("Delete Post Result: ", deletedPost)
  }

  const downloadPost = async (imagePath: string) => {
    const { body } = await downloadData({ path: imagePath }).result;
    const blob = await body.blob();

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = imagePath.split("/").pop() ?? "download";
    link.click();

    URL.revokeObjectURL(url);
  };


  return (


    <div className="posts-container">
      <FileUploader
        acceptedFileTypes={['.jpg', '.gif', '.png']}
        path={({ identityId }) => `post-pictures/${identityId}/${Date.now()}-`}
        maxFileCount={1}
        maxFileSize={5000000} // In bytes
        onUploadSuccess={({ key }) => createPost(key)}
      />
      <div className='posts'>
        {posts.map(({ id, title, email, userId, date, imagePath }) => (
          <div className="post" key={id}>
            {imagePath && (
              <StorageImage alt={title} path={imagePath} />
            )}
            <h1 className="title">{title}</h1>
            <p className="user">{email}</p>
            <p className="date">{date}</p>
            {imagePath && (
              <div className="post-buttons">
                {/* Author-only actions */}
                {isAuthor(userId!) && (
                  <>
                    <button onClick={() => editPost(id)}>Edit</button>
                    <button onClick={() => deletePost(id)}>Remove</button>
                  </>
                )}
                {/* Download for everyone */}
                <button onClick={() => downloadPost(imagePath)}>↓</button>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  )
}
