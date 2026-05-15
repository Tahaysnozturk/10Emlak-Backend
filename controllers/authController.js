const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, rol: user.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

const register = async (req, res) => {
  try {
    const { email, password, passwordConfirm, telefon, ad, soyad } = req.body;

    // Validation
    if (!email || !password || !passwordConfirm || !telefon || !ad || !soyad) {
      return res.status(400).json({
        success: false,
        message: 'Lütfen tüm gerekli alanları doldurun'
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: 'Şifreler eşleşmiyor'
      });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'Bu email adres zaten kullanılıyor'
      });
    }

    // Create user
    const user = await User.create({
      email,
      password,
      telefon,
      ad,
      soyad
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'Kullanıcı başarıyla oluşturuldu',
      token,
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Kayıt sırasında bir hata oluştu: ' + error.message
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Lütfen email ve şifre girin'
      });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email veya şifre yanlış'
      });
    }

    // Check password
    const isPasswordMatched = await user.matchPassword(password);

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: 'Email veya şifre yanlış'
      });
    }

    // Check if user is active
    if (!user.aktif) {
      return res.status(401).json({
        success: false,
        message: 'Bu kullanıcı hesabı deaktif edilmiştir'
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'Başarıyla giriş yaptınız',
      token,
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Giriş sırasında bir hata oluştu: ' + error.message
    });
  }
};

const logout = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Başarıyla çıkış yaptınız'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Çıkış sırasında bir hata oluştu: ' + error.message
    });
  }
};

const refreshToken = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email gereklidir'
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Kullanıcı bulunamadı'
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'Token başarıyla yenilendi',
      token
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Token yenileme sırasında bir hata oluştu: ' + error.message
    });
  }
};

module.exports = {
  register,
  login,
  logout,
  refreshToken
};
