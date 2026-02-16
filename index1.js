var express = require('express')

var app = express();

app.get('/',function(req,resp){
    resp.send('hello from api');
});

app.get('/time',function(req,resp){
    var time = new Date().toLocaleTimeString();
    resp.send(`time is :${time}`);

});

app.get('/date',function(req,resp){
    var date = new Date().toLocaleDateString();
    resp.send(`date is :${date}`);
})
app.listen(9000,()=>console.log('api started listening...'));
