import express from "express";
const app = express();

app.use(express.urlencoded({ extended: true }));

const users = ["Ali", "Vali", "Abbos"];

app.get("/users", (req, res) => {
  let listHtml = "";
  for (let user of users) {
    listHtml += `<li>${user}</li>`;
  }

  res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Mini CRUD</title>
        </head>
        <body>
            <h1>Users List</h1>
            <ul>
                ${listHtml}
            </ul>
            <form action="/users" method="POST">
                <input type="text" name="name" placeholder="Ism kiriting">
                <button type="submit">Qo'shish</button>
            </form>
        </body>
        </html>
    `);
});

app.post("/users", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).send("Name required");
  }

  if (name.length < 3) {
    return res.status(400).send("Min 3 chars");
  }

  if (users.includes(name)) {
    return res.status(400).send("Already exists");
  }

  users.push(name);

  let listHtml = "";
  for (let user of users) {
    listHtml += `<li>${user}</li>`;
  }

  res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Mini CRUD</title>
        </head>
        <body>
            <h1>Users List</h1>
            <ul>
                ${listHtml}
            </ul>
            <p style="color: green; font-weight: bold;">✅ Qo‘shildi</p>
            <form action="/users" method="POST">
                <input type="text" name="name" placeholder="Ism kiriting">
                <button type="submit">Qo'shish</button>
            </form>
        </body>
        </html>
    `);
});

app.listen(3001, () => {
  console.log("Server 3001-portda ishlayapti...");
});
