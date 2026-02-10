import { useDispatch, useSelector } from 'react-redux'
import { addPost } from './features/posts/PostsList';
import PostsList from './features/posts/PostsList'; 

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Reddit</h1>
        
      </header>

      <main className="main">
        <PostsList />
      </main>
    </div>
  );
}

export default App
