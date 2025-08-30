let searchName=document.querySelector('#user-name');
let searchBtn=document.querySelector('.search');

// user variables 

let userAvatar=document.querySelector("#avatar");
let userName=document.querySelector("#name");
let githubName=document.querySelector("#github-name");
let userDecription=document.querySelector("#decription");
let userRepos=document.querySelector("#repos");
let userFollowers=document.querySelector("#followers");
let userFollowing=document.querySelector("#following");
let userGithubLink=document.querySelector("#github-link");
let toggle=document.querySelector("#toggle");
toggle.style.display="none";

const repoUrl="https://api.github.com/users/<username>/repos";


async function getUser(userName) {
  try {
    const userUrl = `https://api.github.com/users/${userName}`;
    const response = await fetch(userUrl);
    const data = await response.json();

    if (data.name != null) {
      return {
        name: data.name,
        avatar: data.avatar_url,
        user: data.login,
        bio: data.bio,
        repo: data.public_repos,
        following: data.following,
        follower: data.followers,
        profileLink: data.html_url,
      };
    } else {
      alert("user not found");
      return null;
    }
  } catch {
    alert("user not found");
    return null;
  }
}

searchBtn.onclick = async () => {
  const inputValue = searchName.value;
  const detail = await getUser(inputValue); 
  userAvatar.src=detail.avatar;
  userName.innerText=detail.name;
  githubName.innerHTML=detail.user;
  userDecription.innerHTML=detail.bio;
  userRepos.firstElementChild.innerHTML=detail.repo;
  userFollowers.firstElementChild.innerHTML=detail.follower;
  userFollowing.firstElementChild.innerText=detail.following;
  userGithubLink.href=detail.profileLink;
  toggle.style.display="block";
  toggle.classList="transition-transform duration-500 ease-out "
};