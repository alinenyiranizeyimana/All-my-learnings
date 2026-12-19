const blog_list = document.querySelector('.blogs');
const search_bar = document.querySelector('.search_bar');

const renderposts = async (searchterm) => {
  let url = 'http://localhost:3000/posts?_sort=likes&_order=desc';

  if (searchterm) {
    url += `&q=${searchterm}`;
  }

  const response = await fetch(url);
  const posts = await response.json();

  let sample = '';
  posts.forEach((blogpost) => {
    sample += `
      <div class='blog_list'>
        <h2>${blogpost.title}</h2>
        <p><small>${blogpost.likes}</small></p>
        <p>${blogpost.body.slice(0, 50)}</p>
        <a href='http://127.0.0.1:5500/details.html?id=${blogpost.id}'>read more....</a>
      </div>

    `;
  });

  blog_list.innerHTML = sample;
};

// Call the renderposts() function when the user clicks on the search button.
search_bar.querySelector('button').addEventListener('click', (e) => {
  e.preventDefault();
  renderposts(search_bar.input.value.trim());
  search_bar.input.value = '';
});


// Render the posts on page load.
window.addEventListener('DOMContentLoaded', () => renderposts());
