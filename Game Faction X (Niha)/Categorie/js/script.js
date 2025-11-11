// Optional small animation when clicking post
document.querySelectorAll('.post').forEach(post => {
  post.addEventListener('click', () => {
    alert('Opening full article...');
  });
});


function showThanks() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if (name === "" || email === "") {
    alert("Please fill out both fields before subscribing!");
  } else {
    document.getElementById('thankMsg').style.display = 'block';
  }
}