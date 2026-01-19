import express from 'express'

const app = express()

const url = "https://jsonplaceholder.typicode.com/";


setTimeout(() => {
  console.log("Loading users..."),
    setTimeout(() => {
      console.log("Loading posts..."),
        setTimeout(() => {
          console.log("Done");
        }, 1000);
    }, 1000)
},1000)


async function getUsers() {
    try {
    const response = await fetch(url + '/users');
    return await response.json();
  } catch (error) {
    console.error("Xatolik:", error);
    return [];
  }
}

app.get("/posts", (req, res) => {
  getUsers()
    .then((users) => {
      const firstUserId = users[0].id;
      return fetch(url + "/posts?userId=" + firstUserId);
    })
    .then((fetchRes) => fetchRes.json())
    .then((data) => {
      const titles = data.slice(0, 5).map((el,index) => `Title${index + 1}: ${el.title}`);

      res.send(titles.join("<br>"));
    })
    .catch((err) => {
      console.error(err);
      res.status(500).send("Xatolik yuz berdi");
    });
});



app.get('/data', (req, res) => {
  Promise.all([
    fetch(url + "/users").then((response) => response.json()),
    fetch(url + "/posts").then((response) => response.json()),
    fetch(url + "/comments").then((response) => response.json()),
  ]).then(([users, posts, comments]) => {
    res.json({
      Users: users,
      Posts: posts,
      Comments: comments,
    });
  }).catch(err => {
    console.log(err)
  });
})




app.get('/', (req, res) => {
    res.send(
      "Server ishlamoqda... <a href='http://localhost:4200/posts'>http://localhost:4200/posts</a>"
    );
})

app.listen(4200, () => {
    console.log("Server http://localhost:4200 da ishlamoqda.")
})