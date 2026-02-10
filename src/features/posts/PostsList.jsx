import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './postsSlice';
import  Post  from '../../components/Post';

export default function PostsList() {
  const dispatch = useDispatch();

  const posts = useSelector(state => state.posts.posts);
  const status = useSelector(state => state.posts.status);

  useEffect(() => {
      dispatch(fetchPosts());
    }, [dispatch]);

    if (status === 'loading') return <div>Loading...</div>;
    if (status === 'failed') return <div>Error loading posts.</div>;

    return (
        <div className='feed'>
            {posts.map((post) => (
                <Post
                key={post.data.id} post={post}/>
            ))}
        </div>
    );
}