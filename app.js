var express = require ('express')
const path = require('path')
const app = express()
app.use(express.static(path.join(__dirname+'/public')))
console.log(__dirname)

app.get('/', (req, res) => {
    res.send('Hello, this is a code by Ramanpreet to test pipeline and this is the second version');
  });
  const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});