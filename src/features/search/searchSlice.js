const filteredPosts = posts.filter(post =>
  post.data.title.toLowerCase().includes(searchTerm)
);