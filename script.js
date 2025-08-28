let searchName=document.querySelector('#user-name');
let searchBtn=document.querySelector('.search');

// user variables 

let userAvatar=document.querySelector("#avatar");
let userName=document.querySelector("#user-name");
let githubName=document.querySelector("#github-name");
let userDecription=document.querySelector("#decription");
let userRepos=document.querySelector("#repos");
let userFollowers=document.querySelector("#followers");
let userFollowing=document.querySelector("#following");
let userGithubLink=document.querySelector("#github-link");

const userUrl="https://api.github.com/users/abhiyadav05";
const repoUrl="https://api.github.com/users/<username>/repos";
console.log(userUrl);

fetch(userUrl).then((resolve)=>{
    return resolve.json();
}).then((data)=>{
    console.log(data);
    return data;
}).catch((error)=>{
    alert("data not found");
})

// console.log(data.login);
