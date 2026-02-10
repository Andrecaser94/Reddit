import './Post.css';
import { useDispatch } from 'react-redux';
import { upvote, downvote } from '../features/posts/postsSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons';

export default function Post({ post }) {
    const { title, author, subreddit, score, num_comments, thumbnail  } = post.data;
    
    const hasImage = thumbnail && thumbnail.startsWith('http');
    const dispatch = useDispatch();
   
    return (
    <div className="post">
      <div className="post-votes">
        <button onClick={() => dispatch(upvote(post.data.id))}>
         <FontAwesomeIcon icon={faArrowUp} />
        </button>

       <span>{post.votes}</span>

       <button onClick={() => dispatch(downvote(post.data.id))}>
         <FontAwesomeIcon icon={faArrowDown} />
       </button>
      </div>

      <div className="post-content">
        <h3>{post.data.title}</h3>
        <p>u/{post.data.author}</p>
      </div>
    </div>
  );
}

