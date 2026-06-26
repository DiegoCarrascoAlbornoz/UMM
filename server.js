const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');


const publicRoutes = require('./routes/publicRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.static(path.join(__dirname, 'public'))); 
app.use(bodyParser.urlencoded({ extended: true }));      
app.use(bodyParser.json());                              


app.use(session({
  secret: 'mario-super-secreto-cambia-esto-en-produccion',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 } 
}));


app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});


app.use('/', publicRoutes);   
app.use('/', authRoutes);     
app.use('/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).render('404', { title: 'Pagina no encontrada' });
});

app.listen(PORT, () => {
  console.log(`\n🍄 Mario World corriendo en: http://localhost:${PORT}\n`);
});
