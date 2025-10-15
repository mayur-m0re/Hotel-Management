const users = [
    { id: 1, username: 'admin', password: 'password123' }
];

let nextId = 2;

exports.login_get = (req, res) => {
    res.render('login', { error: null });
};

exports.login_post = (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        req.session.user = user;
        res.redirect('/rooms');
    } else {
        res.render('login', { error: 'Invalid username or password' });
    }
};

exports.signup_get = (req, res) => {
    res.render('signup', { error: null });
};

exports.signup_post = (req, res) => {
    const { username, password } = req.body;
    if (users.find(u => u.username === username)) {
        res.render('signup', { error: 'Username already exists' });
    } else {
        const newUser = { id: nextId++, username, password };
        users.push(newUser);
        req.session.user = newUser;
        res.redirect('/rooms');
    }
};

exports.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/rooms');
        }
        res.redirect('/auth/login');
    });
};