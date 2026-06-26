

const User = require('../models/User');

exports.showLogin = (req, res) => {
  res.render('login', { title: 'Iniciar sesion', error: null });
};

exports.doLogin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findByUsername(username);

    if (!user || user.password !== password) {
      return res.render('login', {
        title: 'Iniciar sesion',
        error: 'Usuario o contrasena incorrectos'
      });
    }


    req.session.user = { id: user.id, username: user.username };
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.render('login', {
      title: 'Iniciar sesion',
      error: 'Error de servidor. Revisa la conexion a la BD.'
    });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/'));
};

exports.requireAuth = (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');
  next();
};
