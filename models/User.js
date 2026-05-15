const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Lütfen email adresinizi girin'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.\-]?\w+)*@\w+([\.\-]?\w+)*(\.\w{2,3})+$/,
        'Lütfen geçerli bir email adresi girin'
      ]
    },
    password: {
      type: String,
      required: [true, 'Lütfen şifrenizi girin'],
      minlength: 6,
      select: false
    },
    telefon: {
      type: String,
      required: [true, 'Lütfen telefon numaranızı girin']
    },
    ad: {
      type: String,
      required: [true, 'Lütfen adınızı girin']
    },
    soyad: {
      type: String,
      required: [true, 'Lütfen soyadınızı girin']
    },
    adres: String,
    şehir: String,
    ofis_adi: String,
    rol: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user'
    },
    aktif: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Remove password from JSON response
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model('User', userSchema);
