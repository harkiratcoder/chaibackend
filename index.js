require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000
const githubData = 
    {
  "login": "harkiratcoder",
  "id": 175579684,
  "node_id": "U_kgDOCnciJA",
  "avatar_url": "https://avatars.githubusercontent.com/u/175579684?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/harkiratcoder",
  "html_url": "https://github.com/harkiratcoder",
  "followers_url": "https://api.github.com/users/harkiratcoder/followers",
  "following_url": "https://api.github.com/users/harkiratcoder/following{/other_user}",
  "gists_url": "https://api.github.com/users/harkiratcoder/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/harkiratcoder/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/harkiratcoder/subscriptions",
  "organizations_url": "https://api.github.com/users/harkiratcoder/orgs",
  "repos_url": "https://api.github.com/users/harkiratcoder/repos",
  "events_url": "https://api.github.com/users/harkiratcoder/events{/privacy}",
  "received_events_url": "https://api.github.com/users/harkiratcoder/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Harkirat Singh",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 5,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-07-15T04:07:09Z",
  "updated_at": "2025-10-27T20:20:39Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/twitter',(req,res)=>{
    res.send('harkiratdotcom')
})

app.get('/login',(req,res)=>{
    res.send('<h1>please login at chai aur code</h1>')
})
app.get('/youtube',(req,res)=>{
    res.send("<h2>Chai aur code</h2>")
})
app.get('/github',(req,res)=>{
    res.json(githubData)
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
