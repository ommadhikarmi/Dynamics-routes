import express from 'express';
const app = express();

app.get('/users',(req,resp)=>{
    const users=['one','two','three','four','five']
    let data ='<ul>';
    for(let i=0;i<users.length;i++){
        //users[i];
    data+= `<li><a href='/users/${users[i]}'>${users[i]}</a></li>`


    }
    data+= "</ul>"
    resp.send(data)
});

app.get('/users/:name',(req,resp)=>{
    let username = req.params.name
    username = username.charAt(0).toUpperCase() + username.slice(1);
    resp.send( `this is a ${username}'s profile`)
})

app.listen(8000);